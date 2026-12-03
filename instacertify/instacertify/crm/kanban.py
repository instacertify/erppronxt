# Copyright (c) Instacertify
"""Fast single-RPC backend for CRM Lead Kanban, Project Kanban, and batched list counts."""

from __future__ import annotations

import frappe
from frappe import _
from frappe.utils import getdate, today

LEAD_KANBAN_STAGES = [
	{"id": "Lead", "label": "Lead", "color": "#315CF5", "core": True},
	{"id": "Requirement Analysis", "label": "Requirement Analysis", "color": "#0073EA", "core": True},
	{"id": "Technical Review", "label": "Technical Review", "color": "#8B5CF6", "core": True},
	{"id": "Quote", "label": "Quote", "color": "#F59E0B", "core": True},
	{"id": "Negotiation", "label": "Negotiation", "color": "#EA580C", "core": True},
	{"id": "Order", "label": "Order", "color": "#10B981", "core": True},
	{"id": "Project / Case", "label": "Project / Case", "color": "#059669", "core": False},
	{"id": "Certification", "label": "Certification", "color": "#0284C7", "core": False},
	{"id": "Renewal", "label": "Renewal", "color": "#65A30D", "core": False},
]

LEAD_STAGE_IDS = {s["id"] for s in LEAD_KANBAN_STAGES}

PROJECT_KANBAN_STAGES = [
	{"id": "Project Initiated", "label": "Initiated", "color": "#315CF5"},
	{"id": "Customer Documents Pending", "label": "Docs Pending", "color": "#F59E0B"},
	{"id": "Documents Under Review", "label": "Docs Review", "color": "#0284C7"},
	{"id": "Application Submitted", "label": "Submitted", "color": "#6366F1"},
	{"id": "Sample Awaited", "label": "Sample Awaited", "color": "#D97706"},
	{"id": "Sample Received", "label": "Sample Received", "color": "#0891B2"},
	{"id": "Sample Dispatched to Laboratory", "label": "At Lab Dispatch", "color": "#7C3AED"},
	{"id": "Testing in Progress", "label": "Testing", "color": "#EA580C"},
	{"id": "Report Awaited", "label": "Report Awaited", "color": "#CA8A04"},
	{"id": "Report Available", "label": "Report Ready", "color": "#0D9488"},
	{"id": "Certification in Progress", "label": "Certifying", "color": "#2563EB"},
	{"id": "Certificate Available", "label": "Cert Ready", "color": "#16A34A"},
	{"id": "Delivered to Customer", "label": "Delivered", "color": "#059669"},
	{"id": "Project Completed", "label": "Completed", "color": "#15803D"},
]

PROJECT_STAGE_IDS = {s["id"] for s in PROJECT_KANBAN_STAGES}

# Optional Lead status nudge when dragging across CRM pipeline columns
_STAGE_TO_LEAD_STATUS = {
	"Requirement Analysis": "Open",
	"Technical Review": "Interested",
	"Quote": "Quotation",
	"Negotiation": "Opportunity",
	"Order": "Converted",
	"Project / Case": "Converted",
	"Certification": "Converted",
	"Renewal": "Converted",
}


def _safe_fields(doctype: str, candidates: list[str]) -> list[str]:
	meta = frappe.get_meta(doctype)
	return [f for f in candidates if f in ("name", "modified", "creation", "owner") or meta.has_field(f)]


def _user_names_map(user_ids: set[str]) -> dict[str, str]:
	clean = [u for u in user_ids if u]
	if not clean:
		return {}
	rows = frappe.get_all(
		"User",
		filters={"name": ["in", clean]},
		fields=["name", "full_name"],
		limit_page_length=len(clean),
	)
	return {r["name"]: (r.get("full_name") or r["name"]) for r in rows}


@frappe.whitelist()
def get_lead_kanban(limit: int = 250) -> dict:
	"""Return all CRM Lead Kanban stages + compact cards in a single fast request."""
	limit = max(20, min(int(limit or 250), 500))
	fields = _safe_fields(
		"Lead",
		[
			"name",
			"lead_name",
			"ic_party_name",
			"company_name",
			"status",
			"ic_pipeline_stage",
			"ic_project_type",
			"ic_lead_source_detail",
			"ic_assigned_salesperson",
			"ic_next_contact_date",
			"ic_call_count",
			"ic_email_sent",
			"ic_quote_sent",
			"mobile_no",
			"phone",
			"email_id",
			"ic_country",
			"modified",
			"owner",
		],
	)
	rows = frappe.get_list(
		"Lead",
		filters={"status": ["!=", "Do Not Contact"]},
		fields=fields,
		order_by="modified desc",
		limit_page_length=limit,
	)

	user_ids = set()
	for r in rows:
		sp = r.get("ic_assigned_salesperson") or r.get("owner")
		if sp:
			user_ids.add(sp)
	user_map = _user_names_map(user_ids)

	today_str = today()
	today_d = getdate(today_str)
	cards = []
	owners_seen: dict[str, str] = {}
	sources_seen: set[str] = set()
	services_seen: set[str] = set()

	for r in rows:
		stage = r.get("ic_pipeline_stage") or "Lead"
		if stage not in LEAD_STAGE_IDS:
			stage = "Lead"
		owner_id = r.get("ic_assigned_salesperson") or r.get("owner") or ""
		owner_name = user_map.get(owner_id, owner_id)
		if owner_id:
			owners_seen[owner_id] = owner_name
		source = (r.get("ic_lead_source_detail") or "").strip()
		service = (r.get("ic_project_type") or "").strip()
		if source:
			sources_seen.add(source)
		if service:
			services_seen.add(service)

		next_dt = str(r.get("ic_next_contact_date") or "")[:10]
		due_state = ""
		if next_dt and r.get("status") not in ("Converted", "Do Not Contact"):
			try:
				nd = getdate(next_dt)
				if nd < today_d:
					due_state = "overdue"
				elif nd == today_d:
					due_state = "today"
				else:
					due_state = "upcoming"
			except Exception:
				due_state = ""

		title = (r.get("ic_party_name") or r.get("lead_name") or r.get("company_name") or r["name"]).strip()
		company = (r.get("company_name") or "").strip()
		if company.lower() == title.lower():
			company = ""

		cards.append(
			{
				"name": r["name"],
				"title": title,
				"company": company,
				"stage": stage,
				"status": r.get("status") or "Lead",
				"service": service,
				"source": source,
				"owner": owner_id,
				"owner_name": owner_name,
				"next_contact": next_dt,
				"due_state": due_state,
				"calls": int(r.get("ic_call_count") or 0),
				"email_sent": int(r.get("ic_email_sent") or 0),
				"quote_sent": int(r.get("ic_quote_sent") or 0),
				"phone": (r.get("mobile_no") or r.get("phone") or "").strip(),
				"email": (r.get("email_id") or "").strip(),
				"country": (r.get("ic_country") or "").strip(),
				"modified": str(r.get("modified") or ""),
			}
		)

	return {
		"stages": LEAD_KANBAN_STAGES,
		"cards": cards,
		"owners": [{"id": k, "name": v} for k, v in sorted(owners_seen.items(), key=lambda kv: kv[1].lower())],
		"sources": sorted(sources_seen),
		"services": sorted(services_seen),
		"me": frappe.session.user,
		"today": today_str,
	}


@frappe.whitelist()
def move_lead_stage(lead: str, stage: str) -> dict:
	"""Persist a Kanban drag-and-drop stage move with minimal latency."""
	if not lead or not stage or stage not in LEAD_STAGE_IDS:
		frappe.throw(_("Invalid Lead or Pipeline Stage."))
	if not frappe.has_permission("Lead", "write", lead):
		frappe.throw(_("Not permitted to update Lead {0}.").format(lead), frappe.PermissionError)

	updates: dict = {"ic_pipeline_stage": stage}
	cur_status = frappe.db.get_value("Lead", lead, "status") or "Lead"
	suggested = _STAGE_TO_LEAD_STATUS.get(stage)
	if suggested and cur_status in ("Lead", "Open", "Replied", "Interested", "Opportunity", "Quotation"):
		updates["status"] = suggested

	frappe.db.set_value("Lead", lead, updates, update_modified=True)
	return {"ok": True, "lead": lead, "stage": stage, "status": updates.get("status", cur_status)}


@frappe.whitelist()
def quick_log_call(lead: str) -> dict:
	"""Increment a Lead's call count directly from the Kanban board."""
	if not lead:
		frappe.throw(_("Lead is required."))
	if not frappe.has_permission("Lead", "write", lead):
		frappe.throw(_("Not permitted to update Lead {0}.").format(lead), frappe.PermissionError)

	cur = int(frappe.db.get_value("Lead", lead, "ic_call_count") or 0)
	nxt = cur + 1
	updates: dict = {"ic_call_count": nxt}
	if frappe.get_meta("Lead").has_field("ic_last_contacted"):
		updates["ic_last_contacted"] = today()
	frappe.db.set_value("Lead", lead, updates, update_modified=True)
	return {"ok": True, "lead": lead, "calls": nxt}


@frappe.whitelist()
def get_project_kanban(limit: int = 150) -> dict:
	"""Single-RPC Project Kanban data grouped by ic_project_stage."""
	from instacertify.project.events import _enrich_project_tile

	limit = max(20, min(int(limit or 150), 300))
	fields = _safe_fields(
		"Project",
		[
			"name",
			"project_name",
			"customer",
			"status",
			"percent_complete",
			"ic_project_stage",
			"ic_priority",
			"ic_pending_action",
			"ic_progress_percentage",
			"ic_assigned_employee",
			"ic_deadline",
			"expected_end_date",
			"modified",
		],
	)
	rows = frappe.get_list(
		"Project",
		filters={"status": ["not in", ["Cancelled"]]},
		fields=fields,
		order_by="modified desc",
		limit_page_length=limit,
	)
	today_d = getdate(today())
	for p in rows:
		_enrich_project_tile(p, today_d)
		st = p.get("ic_project_stage") or "Project Initiated"
		p["stage"] = st if st in PROJECT_STAGE_IDS else "Project Initiated"

	return {
		"stages": PROJECT_KANBAN_STAGES,
		"projects": rows,
	}


@frappe.whitelist()
def move_project_stage(project: str, stage: str) -> dict:
	"""Persist a Project Kanban drag-and-drop move and sync stage progress."""
	from instacertify.project.events import STAGE_PROGRESS

	if not project or not stage or stage not in PROJECT_STAGE_IDS:
		frappe.throw(_("Invalid Project or Stage."))
	if not frappe.has_permission("Project", "write", project):
		frappe.throw(_("Not permitted to update Project {0}.").format(project), frappe.PermissionError)

	updates: dict = {"ic_project_stage": stage}
	if stage in STAGE_PROGRESS:
		updates["ic_progress_percentage"] = STAGE_PROGRESS[stage]
	if stage == "Project Completed":
		updates["status"] = "Completed"
	frappe.db.set_value("Project", project, updates, update_modified=True)
	return {
		"ok": True,
		"project": project,
		"stage": stage,
		"progress": updates.get("ic_progress_percentage"),
	}


@frappe.whitelist()
def get_list_status_counts(doctype: str) -> dict:
	"""Batched single-RPC status bar counts for Lead, Quotation, Sales Invoice, and Task.

	Replaces 4-5 parallel frappe.client.get_list requests per list page load with
	one permission-checked request.
	"""
	if not doctype or doctype not in ("Lead", "Quotation", "Sales Invoice", "Task"):
		return {"counts": {}}
	if not frappe.has_permission(doctype, "read"):
		return {"counts": {}}

	today_str = today()
	out: dict[str, dict] = {}

	if doctype == "Lead":
		has_next = frappe.get_meta("Lead").has_field("ic_next_contact_date")
		fields = ["status"] + (["ic_next_contact_date"] if has_next else [])
		rows = frappe.get_list("Lead", fields=fields, limit_page_length=5000)
		due = new = talking = quoted = won = 0
		for r in rows:
			st = r.get("status") or "Lead"
			if st == "Lead":
				new += 1
			elif st in ("Open", "Replied", "Interested"):
				talking += 1
			elif st in ("Opportunity", "Quotation"):
				quoted += 1
			elif st == "Converted":
				won += 1
			if has_next and st not in ("Converted", "Do Not Contact"):
				nd = str(r.get("ic_next_contact_date") or "")[:10]
				if nd and "2000-01-01" <= nd <= today_str:
					due += 1
		out = {
			"due": {"n": due},
			"new": {"n": new},
			"talking": {"n": talking},
			"quoted": {"n": quoted},
			"won": {"n": won},
		}
	elif doctype == "Quotation":
		rows = frappe.get_list(
			"Quotation",
			fields=["docstatus", "status", "base_grand_total"],
			limit_page_length=5000,
		)
		buckets = {k: [0, 0.0] for k in ("draft", "open", "won", "lost")}
		for r in rows:
			ds = int(r.get("docstatus") or 0)
			st = r.get("status") or ""
			amt = float(r.get("base_grand_total") or 0)
			key = None
			if ds == 0:
				key = "draft"
			elif ds == 1 and st in ("Open", "Replied"):
				key = "open"
			elif ds == 1 and st in ("Ordered", "Partially Ordered"):
				key = "won"
			elif ds == 1 and st in ("Lost", "Expired"):
				key = "lost"
			if key:
				buckets[key][0] += 1
				buckets[key][1] += amt
		out = {k: {"n": v[0], "total": v[1]} for k, v in buckets.items()}
	elif doctype == "Sales Invoice":
		rows = frappe.get_list(
			"Sales Invoice",
			fields=["docstatus", "status", "base_grand_total"],
			limit_page_length=5000,
		)
		buckets = {k: [0, 0.0] for k in ("draft", "unpaid", "overdue", "paid")}
		for r in rows:
			ds = int(r.get("docstatus") or 0)
			st = r.get("status") or ""
			amt = float(r.get("base_grand_total") or 0)
			key = None
			if ds == 0:
				key = "draft"
			elif ds == 1 and st in ("Unpaid", "Partly Paid", "Unpaid and Discounted", "Partly Paid and Discounted"):
				key = "unpaid"
			elif ds == 1 and st in ("Overdue", "Overdue and Discounted"):
				key = "overdue"
			elif ds == 1 and st == "Paid":
				key = "paid"
			if key:
				buckets[key][0] += 1
				buckets[key][1] += amt
		out = {k: {"n": v[0], "total": v[1]} for k, v in buckets.items()}
	elif doctype == "Task":
		rows = frappe.get_list("Task", fields=["status"], limit_page_length=5000)
		buckets = {"open": 0, "working": 0, "overdue": 0, "done": 0}
		for r in rows:
			st = r.get("status") or ""
			if st == "Open":
				buckets["open"] += 1
			elif st in ("Working", "Pending Review"):
				buckets["working"] += 1
			elif st == "Overdue":
				buckets["overdue"] += 1
			elif st == "Completed":
				buckets["done"] += 1
		out = {k: {"n": v} for k, v in buckets.items()}

	return {"counts": out}


def ensure_kanban_boards():
	"""Seed native Frappe Kanban Board definitions for Lead and Project."""
	if not frappe.db.exists("DocType", "Kanban Board"):
		return
	boards = [
		(
			"Lead Pipeline",
			"Lead",
			"ic_pipeline_stage",
			[s["id"] for s in LEAD_KANBAN_STAGES],
		),
		(
			"Project Pipeline",
			"Project",
			"ic_project_stage",
			[s["id"] for s in PROJECT_KANBAN_STAGES],
		),
	]
	for board_name, ref_dt, field_name, cols in boards:
		if not frappe.db.exists("DocType", ref_dt):
			continue
		if not frappe.get_meta(ref_dt).has_field(field_name):
			continue
		if frappe.db.exists("Kanban Board", board_name):
			continue
		try:
			doc = frappe.get_doc(
				{
					"doctype": "Kanban Board",
					"kanban_board_name": board_name,
					"reference_doctype": ref_dt,
					"field_name": field_name,
					"private": 0,
					"show_labels": 0,
					"columns": [{"column_name": c, "status": "Active"} for c in cols],
				}
			)
			doc.insert(ignore_permissions=True)
		except Exception:
			frappe.db.rollback()
