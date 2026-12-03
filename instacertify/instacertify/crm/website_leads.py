# Copyright (c) Instacertify
"""Pull read-only enquiries from the Instacertify website CMS into Lead."""

from __future__ import annotations

import frappe
from frappe import _
from frappe.utils import cint, flt, get_datetime

DEFAULT_URL = "https://cms.instacertify.com/api/v1/integrations/leads"
MAX_PAGES = 30

_STATUS = {
	"new": "Lead",
	"open": "Open",
	"contacted": "Replied",
	"in_progress": "Open",
	"qualified": "Opportunity",
	"won": "Converted",
	"converted": "Converted",
	"lost": "Do Not Contact",
	"spam": "Do Not Contact",
}
_LOCKED = {"Converted", "Do Not Contact"}


def _service_bits(row: dict) -> tuple[str, str]:
	service = row.get("service")
	if isinstance(service, dict):
		return (service.get("title") or "").strip(), (service.get("path") or "").strip()
	return (str(service or "")).strip(), ""


def request_category(row: dict) -> str:
	title, path = _service_bits(row)
	blob = " ".join([str(row.get("type") or ""), title, path]).lower()
	if "test" in blob:
		return "Testing Request"
	if any(word in blob for word in ("cert", "bis", "registration", "epr", "msds")):
		return "Certification Request"
	return "Service Request"


def lead_status(website_status: str | None) -> str:
	return _STATUS.get((website_status or "").strip().lower(), "Lead")


def enquiry_text(row: dict) -> str:
	title, path = _service_bits(row)
	utm = row.get("utm") if isinstance(row.get("utm"), dict) else {}
	lines = [
		f"Website enquiry ({row.get('type') or 'lead'}, {row.get('status') or 'new'})",
	]
	if title:
		lines.append(f"Service: {title}")
	if path:
		lines.append(f"Service path: {path}")
	if row.get("product"):
		lines.append(f"Product: {row.get('product')}")
	if row.get("requirement"):
		lines.append(f"Requirement: {row.get('requirement')}")
	if row.get("message"):
		lines.append(f"Message: {row.get('message')}")
	if row.get("timeline"):
		lines.append(f"Timeline: {row.get('timeline')}")
	if row.get("source_page"):
		lines.append(f"Page: {row.get('source_page')}")
	if row.get("referrer"):
		lines.append(f"Referrer: {row.get('referrer')}")
	utm_bits = [utm.get(key) for key in ("source", "medium", "campaign", "term") if utm.get(key)]
	if utm_bits:
		lines.append("UTM: " + " / ".join(utm_bits))
	return "\n".join(lines)


def _api_key() -> str:
	key = ""
	try:
		if frappe.get_meta("IC Settings").has_field("website_lead_api_key"):
			key = frappe.utils.password.get_decrypted_password(
				"IC Settings", "IC Settings", "website_lead_api_key", raise_exception=False
			)
	except Exception:
		key = ""
	if not key:
		key = frappe.conf.get("ic_website_lead_api_key") or ""
	return str(key).strip()


def _api_url() -> str:
	url = ""
	try:
		if frappe.get_meta("IC Settings").has_field("website_lead_api_url"):
			url = frappe.db.get_single_value("IC Settings", "website_lead_api_url") or ""
	except Exception:
		url = ""
	return (url or DEFAULT_URL).strip().rstrip("/")


def _sync_enabled() -> bool:
	try:
		if frappe.get_meta("IC Settings").has_field("website_lead_sync_enabled"):
			return cint(frappe.db.get_single_value("IC Settings", "website_lead_sync_enabled")) != 0
	except Exception:
		return True
	return True


def _fetch_page(key: str, page: int, updated_after: str | None) -> dict:
	import requests

	params = {"per_page": 100, "page": page}
	if updated_after:
		params["updated_after"] = updated_after
	response = requests.get(
		_api_url(),
		headers={"Authorization": f"Bearer {key}", "Accept": "application/json"},
		params=params,
		timeout=45,
	)
	if response.status_code in (401, 403):
		frappe.throw(_("Website lead API rejected the key. Check the key on IC Settings."))
	response.raise_for_status()
	payload = response.json()
	if not isinstance(payload, dict):
		frappe.throw(_("Website lead API returned an unexpected response."))
	return payload


def _person_name(row: dict) -> str:
	name = (row.get("name") or "").strip()
	company = (row.get("company") or "").strip() if isinstance(row.get("company"), str) else ""
	return name or company or (row.get("email") or "Website enquiry")


def _company_name(row: dict) -> str:
	company = row.get("company")
	if not isinstance(company, str):
		return ""
	return company.strip()


def _apply_row(doc, row: dict, *, creating: bool) -> bool:
	"""Fill a Lead from a website row. Returns True when something changed."""
	changed = creating
	person = _person_name(row)[:140]
	company = _company_name(row)[:140]
	if creating or not (doc.get("ic_party_name") or "").strip():
		doc.ic_party_name = person
		changed = True
	if creating or not (doc.get("lead_name") or "").strip():
		doc.lead_name = person
		changed = True
	# A website enquiry usually has the person and no company. Do not copy the person into Company.
	if company and (creating or not (doc.company_name or "").strip() or (doc.company_name or "").strip() == person):
		if (doc.company_name or "") != company:
			doc.company_name = company
			changed = True
	elif not company and (doc.company_name or "").strip() == person:
		doc.company_name = ""
		changed = True
	if creating or not (doc.first_name or doc.last_name):
		parts = person.split()
		doc.first_name = (parts[0] if parts else person)[:140]
		if len(parts) > 1:
			doc.last_name = " ".join(parts[1:])[:140]
		changed = True
	if row.get("email") and (creating or not doc.email_id):
		doc.email_id = str(row.get("email")).strip()[:140]
		changed = True
	if row.get("phone") and (creating or not doc.mobile_no):
		doc.mobile_no = str(row.get("phone")).strip()[:20]
		changed = True
	country = row.get("country")
	if (
		isinstance(country, str)
		and country
		and _named_doc_exists("Country", country)
		and (creating or not doc.country)
	):
		doc.country = country
		changed = True

	text = enquiry_text(row)
	if _write_enquiry(doc, text, creating=creating):
		changed = True

	category = request_category(row)
	if creating or not doc.get("ic_request_category"):
		doc.ic_request_category = category
		changed = True
	# Timeline and value come from the website enquiry. Refresh them when the
	# site sends a new figure, and leave a blank website value untouched.
	if row.get("timeline"):
		timeline = str(row.get("timeline"))[:140]
		if (doc.get("ic_expected_timeline") or "") != timeline:
			doc.ic_expected_timeline = timeline
			changed = True
	if row.get("value") not in (None, ""):
		value = flt(row.get("value"))
		if flt(doc.get("ic_estimated_value")) != value:
			doc.ic_estimated_value = value
			changed = True
	follow = row.get("follow_up_at")
	if follow and (creating or not doc.get("ic_next_contact_date")):
		try:
			doc.ic_next_contact_date = get_datetime(follow).date()
			changed = True
		except Exception:
			pass

	if (
		doc.meta.has_field("source")
		and _named_doc_exists("Lead Source", "Website")
		and (creating or not doc.source)
	):
		doc.source = "Website"
		changed = True
	if _ensure_website_lead_source() and (creating or not doc.get("ic_lead_source_detail")):
		doc.ic_lead_source_detail = "Website"
		changed = True

	status = lead_status(row.get("status"))
	if creating:
		doc.status = status
	elif doc.status not in _LOCKED and doc.status != status:
		doc.status = status
		changed = True

	doc.ic_website_lead_id = str(row.get("id") or "")[:140]
	return changed


def _write_enquiry(doc, text: str, *, creating: bool) -> bool:
	"""Store the enquiry on remarks and, when Notes is a child table, as one CRM note.

	Lead.notes is a Table in ERPNext 16. Assigning a string makes insert iterate
	characters and crash with ``'str' object has no attribute 'modified'``.
	"""
	changed = False
	incoming = (text or "").strip()
	if (doc.get("ic_remarks") or "").strip() != incoming:
		doc.ic_remarks = incoming
		changed = True

	notes_df = doc.meta.get_field("notes")
	if notes_df and notes_df.fieldtype == "Table":
		notes = list(doc.get("notes") or [])
		last = ""
		if notes:
			row = notes[-1]
			last = (row.get("note") if isinstance(row, dict) else getattr(row, "note", "")) or ""
		# A changed website message is stored once. The same text is not added again.
		if incoming and (creating or changed) and last.strip() != incoming:
			child = {"note": incoming}
			child_meta = frappe.get_meta(notes_df.options) if notes_df.options else None
			if child_meta and child_meta.has_field("added_by"):
				child["added_by"] = frappe.session.user
			if child_meta and child_meta.has_field("added_on"):
				child["added_on"] = frappe.utils.now()
			doc.append("notes", child)
			changed = True
		return changed

	current = doc.get("notes")
	if isinstance(current, str) and incoming and (creating or changed) and current.strip() != incoming:
		doc.notes = incoming
		changed = True
	return changed


def _named_doc_exists(doctype: str, name: str) -> bool:
	if not name or not frappe.db.exists("DocType", doctype):
		return False
	try:
		return bool(frappe.db.get_value(doctype, name, "name", ignore=True))
	except Exception:
		return False


def _ensure_website_lead_source() -> bool:
	if not frappe.db.exists("DocType", "IC Lead Source"):
		return False
	if _named_doc_exists("IC Lead Source", "Website"):
		return True
	try:
		frappe.get_doc(
			{
				"doctype": "IC Lead Source",
				"source_name": "Website",
				"is_active": 1,
				"sort_order": 5,
			}
		).insert(ignore_permissions=True)
		return True
	except Exception:
		frappe.log_error(frappe.get_traceback(), "Website lead source")
		return _named_doc_exists("IC Lead Source", "Website")


def _upsert(row: dict) -> str:
	website_id = str(row.get("id") or "").strip()
	if not website_id:
		return "skipped"
	if row.get("anonymised"):
		return "skipped"
	existing = None
	if frappe.get_meta("Lead").has_field("ic_website_lead_id"):
		existing = frappe.db.get_value("Lead", {"ic_website_lead_id": website_id}, "name")
	if existing:
		doc = frappe.get_doc("Lead", existing)
		if _apply_row(doc, row, creating=False):
			doc.flags.ignore_permissions = True
			doc.save(ignore_permissions=True)
			return "updated"
		return "unchanged"
	doc = frappe.new_doc("Lead")
	_apply_row(doc, row, creating=True)
	doc.flags.ignore_permissions = True
	doc.flags.ignore_mandatory = False
	doc.insert(ignore_permissions=True)
	return "created"


@frappe.whitelist()
def sync_website_leads(full: int | str = 0):
	"""Import website enquiries. Incremental after the first successful sync unless full=1."""
	if frappe.session.user not in ("Administrator", "Guest") and not frappe.has_permission("Lead", "create"):
		frappe.throw(_("Not permitted to import leads."), frappe.PermissionError)
	if not _sync_enabled() and not cint(full):
		return {"ok": True, "skipped": 1, "reason": "sync disabled"}
	key = _api_key()
	if not key:
		return {
			"ok": False,
			"error": "Website lead API key is not set. Open IC Settings and paste the key.",
		}
	if not frappe.get_meta("Lead").has_field("ic_website_lead_id"):
		return {"ok": False, "error": "Run Migrate so the Website Lead ID field exists, then sync again."}

	updated_after = None
	if not cint(full):
		try:
			updated_after = frappe.db.get_single_value("IC Settings", "website_lead_last_sync")
		except Exception:
			updated_after = None
		if updated_after:
			updated_after = str(updated_after)[:10]

	created = updated = unchanged = skipped = 0
	pages = 0
	page = 1
	last_page = 1
	while page <= last_page and pages < MAX_PAGES:
		payload = _fetch_page(key, page, updated_after)
		rows = payload.get("data") or []
		meta = payload.get("meta") or {}
		last_page = cint(meta.get("last_page")) or 1
		for row in rows:
			if not isinstance(row, dict):
				skipped += 1
				continue
			frappe.db.savepoint("website_lead_row")
			try:
				result = _upsert(row)
			except Exception:
				frappe.db.rollback(save_point="website_lead_row")
				skipped += 1
				frappe.log_error(frappe.get_traceback(), "Website lead import row")
				continue
			if result == "created":
				created += 1
			elif result == "updated":
				updated += 1
			elif result == "unchanged":
				unchanged += 1
			else:
				skipped += 1
		pages += 1
		page += 1

	now = frappe.utils.now_datetime()
	if frappe.get_meta("IC Settings").has_field("website_lead_last_sync"):
		frappe.db.set_single_value("IC Settings", "website_lead_last_sync", now, update_modified=False)
	frappe.db.commit()
	return {
		"ok": True,
		"created": created,
		"updated": updated,
		"unchanged": unchanged,
		"skipped": skipped,
		"pages": pages,
	}


def sync_website_leads_scheduled():
	"""Scheduler entry. Skips quietly when the key is not configured yet."""
	if not _api_key() or not _sync_enabled():
		return
	try:
		sync_website_leads()
	except Exception:
		frappe.log_error(frappe.get_traceback(), "Website lead sync")
