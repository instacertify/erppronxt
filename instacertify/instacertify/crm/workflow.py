# Copyright (c) Instacertify
"""Guided Lead -> Quotation -> Document Collection -> Project Delivery workflow APIs.

Designed so staff follow clear library-driven choices with zero manual plumbing:
- Lead (from any source) -> Share Quote from Quote Library / Start Project / Collect Docs / Align Team
- Quotation -> Customer Accepted Kickoff (Start Project + Align Team + Ask Customer Docs + Optional Invoice)
- Universal Ask Customer for Documents & Align Teammates across Lead, Quotation, Customer, and Project
"""

from __future__ import annotations

import json
import re

import frappe
from frappe import _
from frappe.utils import cint, today


def _parse_user_list(raw) -> list[str]:
	if not raw:
		return []
	if isinstance(raw, str):
		text = raw.strip()
		if not text:
			return []
		if text.startswith("["):
			try:
				raw = json.loads(text)
			except Exception:
				raw = [p.strip() for p in text.split(",")]
		else:
			raw = [p.strip() for p in text.split(",")]
	out: list[str] = []
	for item in raw:
		val = item.get("user") if isinstance(item, dict) else str(item or "").strip()
		if val and val not in out and frappe.db.exists("User", val):
			out.append(val)
	return out


def _tokens(text: str | None) -> set[str]:
	if not text:
		return set()
	words = re.findall(r"[a-z0-9]+", str(text).lower())
	stop = {"the", "for", "and", "with", "from", "sheet", "pack", "template", "registration", "certification", "approval"}
	return {w for w in words if len(w) >= 2 and w not in stop}


def _suggest_best_template(candidates: list[dict], hint_text: str | None, fields: tuple[str, ...]) -> str:
	"""Pick the closest matching library template name for a service/inquiry hint."""
	hint_tokens = _tokens(hint_text)
	if not hint_tokens or not candidates:
		return ""
	best_name = ""
	best_score = 0
	for row in candidates:
		hay = " ".join(str(row.get(f) or "") for f in fields)
		cand_tokens = _tokens(hay)
		overlap = len(hint_tokens & cand_tokens)
		# Give strong boost to exact scheme keywords (bis, crs, isi, tec, wpc, epr, lmpc, bee, testing, renewal)
		for key in ("bis", "crs", "isi", "fmcs", "tec", "mtcte", "wpc", "eta", "epr", "lmpc", "bee", "testing", "renewal", "saber", "ce"):
			if key in hint_tokens and key in cand_tokens:
				overlap += 4
		if overlap > best_score:
			best_score = overlap
			best_name = row.get("name") or ""
	return best_name if best_score >= 2 else ""


def _default_company() -> str:
	return (
		frappe.defaults.get_user_default("Company")
		or frappe.db.get_single_value("Global Defaults", "default_company")
		or frappe.db.get_value("Company", {}, "name")
		or ""
	)


def _create_handoff_todo(doctype: str, name: str, users: list[str], note: str | None = None, action_label: str = "Aligned on"):
	if not users:
		return
	desc = (note or "").strip() or f"{action_label} {doctype} {name}"
	for user in users:
		if not user or user in ("Guest", "Administrator") or not frappe.db.exists("User", user):
			continue
		try:
			exists = frappe.db.exists(
				"ToDo",
				{
					"allocated_to": user,
					"reference_type": doctype,
					"reference_name": name,
					"status": "Open",
					"description": desc,
				},
			)
			if exists:
				continue
			frappe.get_doc(
				{
					"doctype": "ToDo",
					"allocated_to": user,
					"reference_type": doctype,
					"reference_name": name,
					"description": desc[:500],
					"priority": "Medium",
					"status": "Open",
				}
			).insert(ignore_permissions=True)
		except Exception:
			frappe.log_error(frappe.get_traceback(), "Workflow handoff ToDo")


def _notify_aligned_users(doctype: str, name: str, users: list[str], subject: str, note: str | None = None):
	recipients = [u for u in users if u and u != frappe.session.user and u not in ("Guest", "Administrator")]
	if not recipients:
		return
	for user in recipients:
		try:
			frappe.get_doc(
				{
					"doctype": "Notification Log",
					"subject": subject[:140],
					"email_content": (note or subject)[:500],
					"for_user": user,
					"document_type": doctype,
					"document_name": name,
					"type": "Alert",
				}
			).insert(ignore_permissions=True)
		except Exception:
			pass


@frappe.whitelist()
def ensure_customer_for_lead(lead: str) -> str:
	"""Return the linked Customer for a Lead, creating one cleanly if not yet converted."""
	if not lead or not frappe.db.exists("Lead", lead):
		frappe.throw(_("Lead {0} not found").format(lead))

	lead_doc = frappe.get_doc("Lead", lead)
	existing = lead_doc.get("customer") or frappe.db.get_value("Customer", {"lead_name": lead_doc.name}, "name")
	if existing and frappe.db.exists("Customer", existing):
		if not lead_doc.get("customer") and lead_doc.meta.has_field("customer"):
			frappe.db.set_value("Lead", lead_doc.name, "customer", existing, update_modified=False)
		return existing

	cust_label = (
		lead_doc.get("company_name")
		or lead_doc.get("ic_party_name")
		or lead_doc.get("lead_name")
		or lead_doc.name
	).strip()

	by_name = frappe.db.get_value("Customer", {"customer_name": cust_label}, "name")
	if by_name:
		if lead_doc.meta.has_field("customer"):
			frappe.db.set_value("Lead", lead_doc.name, "customer", by_name, update_modified=False)
		return by_name

	customer_group = (
		frappe.db.get_single_value("Selling Settings", "customer_group")
		or frappe.db.get_value("Customer Group", {"is_group": 0}, "name")
		or "All Customer Groups"
	)
	territory = (
		lead_doc.get("territory")
		or frappe.db.get_single_value("Selling Settings", "territory")
		or frappe.db.get_value("Territory", {"is_group": 0}, "name")
		or "All Territories"
	)
	country = (lead_doc.get("country") or lead_doc.get("ic_country") or "India").strip() or "India"
	is_india = country.lower() in ("india", "in")

	cust_payload = {
		"doctype": "Customer",
		"customer_name": cust_label[:140],
		"customer_type": "Company" if lead_doc.get("company_name") else "Individual",
		"customer_group": customer_group,
		"territory": territory,
		"lead_name": lead_doc.name,
		"default_currency": "INR" if is_india else "USD",
	}
	cust_meta = frappe.get_meta("Customer")
	if cust_meta.has_field("ic_country"):
		cust_payload["ic_country"] = country
	if cust_meta.has_field("ic_primary_currency"):
		cust_payload["ic_primary_currency"] = "INR" if is_india else "USD"
	if cust_meta.has_field("mobile_no") and (lead_doc.get("mobile_no") or lead_doc.get("phone")):
		cust_payload["mobile_no"] = lead_doc.get("mobile_no") or lead_doc.get("phone")
	if cust_meta.has_field("email_id") and lead_doc.get("email_id"):
		cust_payload["email_id"] = lead_doc.get("email_id")

	cust = frappe.get_doc(cust_payload)
	cust.insert(ignore_permissions=True)

	lead_updates = {"status": "Converted"}
	if lead_doc.meta.has_field("customer"):
		lead_updates["customer"] = cust.name
	frappe.db.set_value("Lead", lead_doc.name, lead_updates, update_modified=False)
	return cust.name


def _active_team_users() -> list[dict]:
	users = frappe.get_all(
		"User",
		filters={"enabled": 1, "user_type": "System User", "name": ["not in", ["Administrator", "Guest"]]},
		fields=["name", "full_name"],
		order_by="full_name asc",
		limit_page_length=200,
	)
	return [{"value": u.name, "label": u.full_name or u.name} for u in users]


@frappe.whitelist()
def get_workflow_context(doctype: str, name: str) -> dict:
	"""Return unified journey context + quote/doc library choices + smart defaults."""
	if doctype not in ("Lead", "Quotation", "Project", "Customer"):
		frappe.throw(_("Unsupported workflow context doctype: {0}").format(doctype))
	if not frappe.db.exists(doctype, name):
		frappe.throw(_("{0} {1} not found").format(doctype, name))

	doc = frappe.get_doc(doctype, name)
	from instacertify.documents.api import get_document_collection_library
	from instacertify.quotation.events import list_quote_formats_for_type

	doc_templates = get_document_collection_library(active_only=1) or []
	quote_templates = list_quote_formats_for_type(None) or []
	team_users = _active_team_users()

	lead_name = None
	customer_name = None
	quotation_name = None
	project_name = None
	source = ""
	inquiry = ""
	aligned_primary = ""
	aligned_team: list[str] = []
	quotations: list[dict] = []
	projects: list[dict] = []
	doc_sheets: list[dict] = []

	if doctype == "Lead":
		lead_name = doc.name
		customer_name = doc.get("customer") or frappe.db.get_value("Customer", {"lead_name": doc.name}, "name")
		source = (doc.get("ic_lead_source_detail") or doc.get("source") or "").strip()
		inquiry = (doc.get("ic_project_type") or "").strip()
		aligned_primary = doc.get("ic_assigned_salesperson") or doc.owner
		if aligned_primary:
			aligned_team = [aligned_primary]
		quotations = frappe.get_all(
			"Quotation",
			filters={"quotation_to": "Lead", "party_name": doc.name, "docstatus": ["<", 2]},
			fields=["name", "ic_workflow_status", "ic_quotation_type", "ic_service_name", "grand_total", "currency"],
			order_by="modified desc",
			limit_page_length=10,
		)
		if customer_name:
			cust_quotes = frappe.get_all(
				"Quotation",
				filters={"quotation_to": "Customer", "party_name": customer_name, "docstatus": ["<", 2]},
				fields=["name", "ic_workflow_status", "ic_quotation_type", "ic_service_name", "grand_total", "currency"],
				order_by="modified desc",
				limit_page_length=10,
			)
			seen_q = {q.name for q in quotations}
			quotations.extend([q for q in cust_quotes if q.name not in seen_q])
			projects = frappe.get_all(
				"Project",
				filters={"customer": customer_name},
				fields=["name", "project_name", "ic_project_stage", "status"],
				order_by="modified desc",
				limit_page_length=10,
			)
			doc_sheets = frappe.get_all(
				"IC Document Request",
				filters={"customer": customer_name},
				fields=["name", "title", "status", "checklist_template", "share_url"],
				order_by="modified desc",
				limit_page_length=10,
			)

	elif doctype == "Quotation":
		quotation_name = doc.name
		if doc.quotation_to == "Customer":
			customer_name = doc.party_name
		elif doc.quotation_to == "Lead":
			lead_name = doc.party_name
			customer_name = frappe.db.get_value("Lead", lead_name, "customer") or frappe.db.get_value(
				"Customer", {"lead_name": lead_name}, "name"
			)
			source = (frappe.db.get_value("Lead", lead_name, "ic_lead_source_detail") or "").strip()
		inquiry = " ".join(
			filter(
				None,
				[
					doc.get("ic_service_name"),
					doc.get("ic_service_family"),
					doc.get("ic_quotation_template"),
					doc.get("ic_quotation_type"),
				],
			)
		)
		from instacertify.team.assignees import get_assignee_users

		aligned_team = get_assignee_users(doc, primary_field="ic_primary_assignee")
		aligned_primary = doc.get("ic_primary_assignee") or (aligned_team[0] if aligned_team else doc.owner)
		projects = frappe.get_all(
			"Project",
			filters={"ic_quotation": doc.name},
			fields=["name", "project_name", "ic_project_stage", "status"],
			order_by="modified desc",
			limit_page_length=5,
		)
		if customer_name:
			doc_sheets = frappe.get_all(
				"IC Document Request",
				filters={"customer": customer_name},
				fields=["name", "title", "status", "checklist_template", "share_url"],
				order_by="modified desc",
				limit_page_length=10,
			)

	elif doctype == "Project":
		project_name = doc.name
		customer_name = doc.get("customer")
		quotation_name = doc.get("ic_quotation")
		inquiry = " ".join(filter(None, [doc.get("project_name"), doc.get("ic_products_services")]))
		from instacertify.team.assignees import get_assignee_users

		aligned_team = get_assignee_users(doc, table_field="ic_team_members", primary_field="ic_assigned_employee")
		aligned_primary = doc.get("ic_assigned_employee") or (aligned_team[0] if aligned_team else doc.owner)
		doc_sheets = frappe.get_all(
			"IC Document Request",
			filters={"project": doc.name},
			fields=["name", "title", "status", "checklist_template", "share_url"],
			order_by="modified desc",
			limit_page_length=10,
		)

	elif doctype == "Customer":
		customer_name = doc.name
		lead_name = doc.get("lead_name")
		if lead_name and frappe.db.exists("Lead", lead_name):
			source = (frappe.db.get_value("Lead", lead_name, "ic_lead_source_detail") or "").strip()
			inquiry = (frappe.db.get_value("Lead", lead_name, "ic_project_type") or "").strip()

	suggested_quote_template = _suggest_best_template(
		quote_templates, inquiry, ("display_name", "template_name", "service_name", "service_family", "quotation_type")
	)
	suggested_doc_template = _suggest_best_template(
		doc_templates, inquiry, ("display_name", "template_name", "service_name", "category", "notes")
	)

	user_names = {}
	for u in team_users:
		user_names[u["value"]] = u["label"]

	return {
		"doctype": doctype,
		"name": name,
		"lead": lead_name,
		"customer": customer_name,
		"quotation": quotation_name,
		"project": project_name or (projects[0]["name"] if projects else None),
		"source": source,
		"inquiry": inquiry,
		"aligned_primary": aligned_primary,
		"aligned_primary_name": user_names.get(aligned_primary, aligned_primary),
		"aligned_team": [{"user": u, "full_name": user_names.get(u, u)} for u in aligned_team],
		"quotations": quotations,
		"projects": projects,
		"doc_sheets": doc_sheets,
		"quote_templates": quote_templates,
		"doc_templates": doc_templates,
		"team_users": team_users,
		"suggested_quote_template": suggested_quote_template,
		"suggested_doc_template": suggested_doc_template,
	}


@frappe.whitelist()
def create_quotation_from_lead_library(
	lead: str,
	template: str | None = None,
	quotation_type: str | None = None,
	primary_assignee: str | None = None,
	team_users=None,
	share_now: int | bool = 0,
	handoff_note: str | None = None,
) -> dict:
	"""Create a ready-to-share Quotation directly from a Lead using a Quote Library template."""
	if not lead or not frappe.db.exists("Lead", lead):
		frappe.throw(_("Lead {0} not found").format(lead))

	lead_doc = frappe.get_doc("Lead", lead)
	tmpl_doc = None
	if template:
		if not frappe.db.exists("IC Quotation Template", template):
			frappe.throw(_("Quotation Template {0} not found").format(template))
		tmpl_doc = frappe.get_doc("IC Quotation Template", template)

	qtype = (
		quotation_type
		or (tmpl_doc.get("quotation_type") if tmpl_doc else None)
		or "Consulting"
	)

	country = (lead_doc.get("country") or lead_doc.get("ic_country") or "India").strip() or "India"
	currency = "INR" if country.lower() in ("india", "in") else "USD"
	party_to = "Customer" if lead_doc.get("customer") and frappe.db.exists("Customer", lead_doc.get("customer")) else "Lead"
	party_name = lead_doc.get("customer") if party_to == "Customer" else lead_doc.name

	from instacertify.quotation.events import (
		_default_service_item,
		_template_cost_rows,
		_template_field_map,
		_template_test_rows,
	)

	company = _default_company()
	payload = {
		"doctype": "Quotation",
		"quotation_to": party_to,
		"party_name": party_name,
		"customer_name": lead_doc.get("company_name") or lead_doc.get("ic_party_name") or lead_doc.get("lead_name") or party_name,
		"company": company,
		"transaction_date": today(),
		"currency": currency,
		"ic_quotation_type": qtype,
		"ic_workflow_status": "Draft",
	}

	if tmpl_doc:
		payload.update(_template_field_map(tmpl_doc))
		payload["ic_quotation_template"] = tmpl_doc.name
		if not payload.get("ic_quotation_type"):
			payload["ic_quotation_type"] = qtype
	elif lead_doc.get("ic_project_type"):
		payload["ic_service_name"] = lead_doc.get("ic_project_type")

	qt = frappe.get_doc(payload)

	# Populate template commercial / testing lines
	if tmpl_doc:
		for row in _template_cost_rows(tmpl_doc):
			if not row.get("currency"):
				row["currency"] = currency
			qt.append("ic_cost_items", row)
		for row in _template_test_rows(tmpl_doc):
			if not row.get("currency"):
				row["currency"] = currency
			qt.append("ic_test_items", row)

	# Ensure at least one core ERPNext item row so save succeeds cleanly
	if not (qt.get("items") or []):
		item_code = _default_service_item(company)
		if item_code:
			qt.append(
				"items",
				{
					"item_code": item_code,
					"item_name": qt.get("ic_service_name") or (tmpl_doc.get("service_name") if tmpl_doc else None) or "Certification Service",
					"qty": 1,
					"rate": 0,
				},
			)

	# Assign primary owner + aligned teammates
	users = _parse_user_list(team_users)
	owner_user = (primary_assignee or lead_doc.get("ic_assigned_salesperson") or frappe.session.user or "").strip()
	if owner_user and owner_user not in users and frappe.db.exists("User", owner_user):
		users.insert(0, owner_user)
	if users:
		from instacertify.team.assignees import append_assignees_from_users

		append_assignees_from_users(qt, users)
		if qt.meta.has_field("ic_primary_assignee"):
			qt.ic_primary_assignee = users[0]

	qt.insert(ignore_permissions=True)

	if handoff_note:
		qt.add_comment("Comment", text=handoff_note)
	if users:
		_create_handoff_todo("Quotation", qt.name, users, note=handoff_note, action_label="Prepare / follow up Quotation")
		_notify_aligned_users(
			"Quotation",
			qt.name,
			users,
			subject=_("Aligned on Quotation {0} for {1}").format(qt.name, qt.customer_name or party_name),
			note=handoff_note,
		)

	# Advance Lead pipeline stage cleanly
	lead_updates = {}
	if lead_doc.meta.has_field("ic_pipeline_stage"):
		lead_updates["ic_pipeline_stage"] = "Quotation"
	if owner_user and lead_doc.meta.has_field("ic_assigned_salesperson") and not lead_doc.get("ic_assigned_salesperson"):
		lead_updates["ic_assigned_salesperson"] = owner_user

	share_url = ""
	if cint(share_now):
		from instacertify.quotation.events import share_with_customer

		shared = share_with_customer(qt.name) or {}
		share_url = shared.get("url") or ""
		if lead_doc.meta.has_field("ic_quote_sent"):
			lead_updates["ic_quote_sent"] = 1

	if lead_updates:
		frappe.db.set_value("Lead", lead_doc.name, lead_updates, update_modified=True)

	return {
		"quotation": qt.name,
		"template": tmpl_doc.name if tmpl_doc else "",
		"url": share_url,
		"customer_name": qt.customer_name or party_name,
		"aligned_users": users,
	}


@frappe.whitelist()
def start_project_from_lead(
	lead: str,
	project_name: str | None = None,
	primary_assignee: str | None = None,
	team_users=None,
	doc_template: str | None = None,
	share_docs: int | bool = 1,
	handoff_note: str | None = None,
) -> dict:
	"""Start a delivery Project directly from a Lead, align teammates, and optionally request customer documents."""
	if not lead or not frappe.db.exists("Lead", lead):
		frappe.throw(_("Lead {0} not found").format(lead))

	lead_doc = frappe.get_doc("Lead", lead)
	customer = ensure_customer_for_lead(lead_doc.name)
	cust_display = frappe.db.get_value("Customer", customer, "customer_name") or customer

	service_label = (lead_doc.get("ic_project_type") or "Certification Project").strip()
	final_project_name = (project_name or f"{service_label} – {cust_display}").strip()[:140]

	users = _parse_user_list(team_users)
	owner_user = (primary_assignee or lead_doc.get("ic_assigned_salesperson") or frappe.session.user or "").strip()
	if owner_user and owner_user not in users and frappe.db.exists("User", owner_user):
		users.insert(0, owner_user)

	proj_payload = {
		"doctype": "Project",
		"project_name": final_project_name,
		"customer": customer,
		"company": _default_company(),
		"expected_start_date": today(),
		"priority": "Medium",
		"ic_project_stage": "Project Initiated",
		"ic_progress_percentage": 5,
		"ic_pending_action": "Collect customer documents" if doc_template else "Review scope & align kickoff",
		"ic_products_services": service_label,
		"ic_assigned_employee": users[0] if users else frappe.session.user,
	}
	project = frappe.get_doc(proj_payload)
	for i, user in enumerate(users):
		project.append(
			"ic_team_members",
			{
				"user": user,
				"full_name": frappe.db.get_value("User", user, "full_name") or user,
				"role_on_project": "Primary" if i == 0 else "Member",
			},
		)
	project.insert(ignore_permissions=True)

	from instacertify.team.assignees import append_assignees_from_users

	for subject in (
		"Collect customer documents",
		"Review technical documents",
		"Prepare application package",
	):
		task = frappe.get_doc(
			{
				"doctype": "Task",
				"subject": subject,
				"project": project.name,
				"status": "Open",
				"priority": "Medium",
				"ic_customer": customer,
			}
		)
		append_assignees_from_users(task, users)
		task.insert(ignore_permissions=True)

	if handoff_note:
		project.add_comment("Comment", text=handoff_note)
	if users:
		_create_handoff_todo("Project", project.name, users, note=handoff_note, action_label="Kick off Project")
		_notify_aligned_users(
			"Project",
			project.name,
			users,
			subject=_("New Project assigned: {0}").format(project.project_name),
			note=handoff_note,
		)

	lead_updates = {"status": "Converted"}
	if lead_doc.meta.has_field("ic_pipeline_stage"):
		lead_updates["ic_pipeline_stage"] = "Project / Case"
	if lead_doc.meta.has_field("customer"):
		lead_updates["customer"] = customer
	frappe.db.set_value("Lead", lead_doc.name, lead_updates, update_modified=True)

	doc_req_name = None
	doc_share_url = ""
	if doc_template:
		from instacertify.documents.api import create_document_request_for_customer

		dr = create_document_request_for_customer(
			customer=customer,
			title=f"{service_label} — {cust_display}",
			template=doc_template,
			project=project.name,
			share=1 if cint(share_docs) else 0,
		) or {}
		doc_req_name = dr.get("document_request")
		doc_share_url = dr.get("url") or dr.get("share_url") or ""
		if doc_req_name and users:
			frappe.db.set_value("IC Document Request", doc_req_name, "assigned_to", users[0], update_modified=False)

	return {
		"project": project.name,
		"project_name": project.project_name,
		"customer": customer,
		"document_request": doc_req_name,
		"doc_share_url": doc_share_url,
		"aligned_users": users,
	}


@frappe.whitelist()
def accept_quotation_and_kickoff(
	quotation: str,
	acceptance_note: str | None = None,
	start_project: int | bool = 1,
	primary_assignee: str | None = None,
	team_users=None,
	doc_template: str | None = None,
	share_docs: int | bool = 1,
	create_invoice: int | bool = 0,
) -> dict:
	"""Staff-side 1-click kickoff when customer accepts a Quotation (verbally, WhatsApp, email, or portal).

	Marks quote Accepted, ensures Customer exists, starts Project + aligns team,
	optionally creates a pre-formatted Document Collection Sheet + portal share link,
	and optionally creates a draft Sales Invoice.
	"""
	if not quotation or not frappe.db.exists("Quotation", quotation):
		frappe.throw(_("Quotation {0} not found").format(quotation))

	qt = frappe.get_doc("Quotation", quotation)

	# 1. Mark Quotation Accepted cleanly
	qt_updates = {"ic_workflow_status": "Accepted"}
	if acceptance_note:
		existing_rem = (qt.get("ic_customer_remarks") or "").strip()
		qt_updates["ic_customer_remarks"] = f"{existing_rem}\n{acceptance_note}".strip() if existing_rem else acceptance_note
	frappe.db.set_value("Quotation", qt.name, qt_updates, update_modified=True)

	from instacertify.quotation.events import (
		_advance_linked_lead,
		_set_workflow_state,
		create_invoice_from_quotation,
		start_project_from_quotation,
	)

	_set_workflow_state(qt.name, "IC Accepted")

	# 2. Ensure a real Customer exists (critical when Quotation was made against a Lead!)
	customer = None
	if qt.quotation_to == "Customer":
		customer = qt.party_name
	elif qt.quotation_to == "Lead" and qt.party_name:
		customer = ensure_customer_for_lead(qt.party_name)

	users = _parse_user_list(team_users)
	if primary_assignee and primary_assignee not in users and frappe.db.exists("User", primary_assignee):
		users.insert(0, primary_assignee)

	# 3. Start delivery Project + align chosen team
	project_name = None
	testing_requests: list[str] = []
	if cint(start_project):
		proj_res = start_project_from_quotation(
			qt.name,
			primary_assignee=users[0] if users else primary_assignee,
			team_users=users or None,
			customer_override=customer,
		) or {}
		project_name = proj_res.get("project")
		testing_requests = proj_res.get("testing_requests") or []
		if project_name and acceptance_note:
			try:
				frappe.get_doc("Project", project_name).add_comment("Comment", text=acceptance_note)
			except Exception:
				pass
		if project_name and users:
			_create_handoff_todo("Project", project_name, users, note=acceptance_note, action_label="Kick off Project")
			_notify_aligned_users(
				"Project",
				project_name,
				users,
				subject=_("Project kicked off from Quotation {0}").format(qt.name),
				note=acceptance_note,
			)
	else:
		_advance_linked_lead(qt, "Order")

	# 4. Create pre-formatted Document Collection Sheet & customer share link
	doc_req_name = None
	doc_share_url = ""
	if doc_template and customer:
		from instacertify.documents.api import create_document_request_for_customer

		title_prefix = (qt.get("ic_service_name") or qt.get("ic_quotation_template") or "Documents").strip()
		cust_display = frappe.db.get_value("Customer", customer, "customer_name") or customer
		dr = create_document_request_for_customer(
			customer=customer,
			title=f"{title_prefix} — {cust_display}",
			template=doc_template,
			project=project_name,
			share=1 if cint(share_docs) else 0,
		) or {}
		doc_req_name = dr.get("document_request")
		doc_share_url = dr.get("url") or dr.get("share_url") or ""
		if doc_req_name and users:
			frappe.db.set_value("IC Document Request", doc_req_name, "assigned_to", users[0], update_modified=False)

	# 5. Optional draft Sales Invoice
	invoice_name = None
	if cint(create_invoice):
		inv = create_invoice_from_quotation(qt.name, submit=0) or {}
		invoice_name = inv.get("invoice")

	return {
		"quotation": qt.name,
		"customer": customer,
		"project": project_name,
		"testing_requests": testing_requests,
		"document_request": doc_req_name,
		"doc_share_url": doc_share_url,
		"invoice": invoice_name,
		"aligned_users": users,
	}


@frappe.whitelist()
def request_documents_from_record(
	doctype: str,
	name: str,
	template: str,
	title: str | None = None,
	project: str | None = None,
	align_user: str | None = None,
	share: int | bool = 1,
) -> dict:
	"""Ask a customer for pre-formatted documents from Lead, Quotation, Project, or Customer."""
	if doctype not in ("Lead", "Quotation", "Project", "Customer"):
		frappe.throw(_("Unsupported doctype: {0}").format(doctype))
	if not frappe.db.exists(doctype, name):
		frappe.throw(_("{0} {1} not found").format(doctype, name))

	doc = frappe.get_doc(doctype, name)
	customer = None
	linked_project = project

	if doctype == "Customer":
		customer = doc.name
	elif doctype == "Lead":
		customer = ensure_customer_for_lead(doc.name)
	elif doctype == "Quotation":
		if doc.quotation_to == "Customer":
			customer = doc.party_name
		elif doc.quotation_to == "Lead" and doc.party_name:
			customer = ensure_customer_for_lead(doc.party_name)
		if not linked_project:
			linked_project = frappe.db.get_value("Project", {"ic_quotation": doc.name}, "name")
	elif doctype == "Project":
		customer = doc.get("customer")
		linked_project = doc.name

	if not customer:
		frappe.throw(_("Could not resolve a Customer for {0} {1}.").format(doctype, name))

	from instacertify.documents.api import create_document_request_for_customer

	res = create_document_request_for_customer(
		customer=customer,
		title=title,
		template=template,
		project=linked_project,
		share=1 if cint(share) else 0,
	) or {}

	doc_req = res.get("document_request")
	if doc_req and align_user and frappe.db.exists("User", align_user):
		frappe.db.set_value("IC Document Request", doc_req, "assigned_to", align_user, update_modified=False)
		_create_handoff_todo("IC Document Request", doc_req, [align_user], action_label="Follow up Customer Documents")
		_notify_aligned_users(
			"IC Document Request",
			doc_req,
			[align_user],
			subject=_("Document collection assigned: {0}").format(title or doc_req),
		)

	res["customer"] = customer
	res["project"] = linked_project
	return res


@frappe.whitelist()
def align_teammates(
	doctype: str,
	name: str,
	primary_user: str | None = None,
	team_users=None,
	note: str | None = None,
) -> dict:
	"""Align one or more teammates onto a Lead, Quotation, Project, or IC Document Request."""
	if doctype not in ("Lead", "Quotation", "Project", "IC Document Request"):
		frappe.throw(_("Unsupported doctype for alignment: {0}").format(doctype))
	if not frappe.db.exists(doctype, name):
		frappe.throw(_("{0} {1} not found").format(doctype, name))

	users = _parse_user_list(team_users)
	if primary_user and primary_user not in users and frappe.db.exists("User", primary_user):
		users.insert(0, primary_user)
	if not users:
		frappe.throw(_("Select at least one team member to align."))

	doc = frappe.get_doc(doctype, name)
	lead_user = users[0]

	if doctype == "Lead":
		if doc.meta.has_field("ic_assigned_salesperson"):
			frappe.db.set_value("Lead", doc.name, "ic_assigned_salesperson", lead_user, update_modified=True)
	elif doctype == "Quotation":
		from instacertify.team.assignees import append_assignees_from_users

		append_assignees_from_users(doc, users)
		if doc.meta.has_field("ic_primary_assignee"):
			doc.ic_primary_assignee = lead_user
		doc.save(ignore_permissions=True)
	elif doctype == "Project":
		existing = {r.user for r in (doc.get("ic_team_members") or []) if r.user}
		for idx, u in enumerate(users):
			if u not in existing:
				doc.append(
					"ic_team_members",
					{
						"user": u,
						"full_name": frappe.db.get_value("User", u, "full_name") or u,
						"role_on_project": "Primary" if (idx == 0 and not existing) else "Member",
					},
				)
				existing.add(u)
		if doc.meta.has_field("ic_assigned_employee"):
			doc.ic_assigned_employee = lead_user
		doc.save(ignore_permissions=True)
	elif doctype == "IC Document Request":
		frappe.db.set_value("IC Document Request", doc.name, "assigned_to", lead_user, update_modified=True)

	if note:
		try:
			doc.add_comment("Comment", text=f"Aligned team: {note}")
		except Exception:
			pass

	_create_handoff_todo(doctype, doc.name, users, note=note, action_label="Aligned on")
	_notify_aligned_users(
		doctype,
		doc.name,
		users,
		subject=_("You were aligned on {0} {1}").format(doctype, doc.name),
		note=note,
	)

	return {
		"ok": True,
		"doctype": doctype,
		"name": doc.name,
		"primary_user": lead_user,
		"aligned_users": users,
	}
