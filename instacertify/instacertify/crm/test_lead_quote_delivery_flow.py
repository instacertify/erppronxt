# Copyright (c) Instacertify
"""Tests for guided Lead -> Quote -> Document Collection -> Project Delivery workflow."""

from __future__ import annotations

import pathlib
import sys
import types
import unittest


REPO_APP_ROOT = pathlib.Path(__file__).resolve().parents[1]


class _AttrDict(dict):
	def __getattr__(self, key):
		try:
			return self[key]
		except KeyError as exc:
			raise AttributeError(key) from exc

	def __setattr__(self, key, value):
		self[key] = value


class _StubMeta:
	def __init__(self, fields):
		self._fields = set(fields)

	def has_field(self, name):
		return name in self._fields


class _MemDoc(_AttrDict):
	def __init__(self, doctype, name, data=None, fields=None):
		super().__init__(data or {})
		self["doctype"] = doctype
		self["name"] = name
		self.meta = _StubMeta(fields or set(self.keys()))
		self._comments = []
		self._saved = False
		self._inserted = False

	def append(self, field, row):
		self.setdefault(field, []).append(_AttrDict(row))

	def insert(self, ignore_permissions=False):
		self._inserted = True
		return self

	def save(self, ignore_permissions=False):
		self._saved = True
		return self

	def add_comment(self, comment_type, text=""):
		self._comments.append((comment_type, text))


def _install_frappe_stub():
	frappe_mod = sys.modules.get("frappe")
	if frappe_mod is None:
		frappe_mod = types.ModuleType("frappe")
		sys.modules["frappe"] = frappe_mod

	frappe_utils = sys.modules.get("frappe.utils")
	if frappe_utils is None:
		frappe_utils = types.ModuleType("frappe.utils")
		sys.modules["frappe.utils"] = frappe_utils

	frappe_mod.whitelist = lambda *a, **kw: (a[0] if a and callable(a[0]) else (lambda fn: fn))
	frappe_mod._ = lambda s: s
	frappe_mod.throw = lambda msg, exc=None: (_ for _ in ()).throw((exc or ValueError)(msg))
	frappe_mod.log_error = lambda *a, **kw: None
	frappe_mod.session = types.SimpleNamespace(user="sales@instacertify.com")
	frappe_mod.defaults = types.SimpleNamespace(get_user_default=lambda k: "Instacertify Labs")
	frappe_utils.cint = lambda v: int(v or 0)
	frappe_utils.today = lambda: "2026-12-03"
	frappe_utils.strip_html = lambda s: str(s or "")
	frappe_utils.now_datetime = lambda: "2026-12-03 15:00:00"
	frappe_utils.get_url = lambda path="": f"https://erp.instacertify.test{path}"
	frappe_mod.utils = frappe_utils
	return frappe_mod


class TestLeadQuoteDeliveryFlow(unittest.TestCase):
	def setUp(self):
		self.frappe = _install_frappe_stub()
		pkg_root = str(REPO_APP_ROOT.parent)
		if pkg_root not in sys.path:
			sys.path.insert(0, pkg_root)

	def test_smart_template_suggestion_matches_certification_schemes(self):
		from instacertify.crm.workflow import _suggest_best_template

		packs = [
			{"name": "BIS CRS Registration — Electronics & IT", "category": "BIS / CRS", "service_name": "BIS CRS"},
			{"name": "WPC ETA Wireless Approval", "category": "WPC", "service_name": "WPC ETA"},
			{"name": "TEC MTCTE Telecom Certification", "category": "TEC", "service_name": "TEC MTCTE"},
			{"name": "EPR Registration — E-Waste / Plastic / Battery", "category": "EPR", "service_name": "EPR"},
		]
		self.assertEqual(
			_suggest_best_template(packs, "BIS CRS for 65W Adapter", ("name", "category", "service_name")),
			"BIS CRS Registration — Electronics & IT",
		)
		self.assertEqual(
			_suggest_best_template(packs, "WPC ETA Bluetooth module", ("name", "category", "service_name")),
			"WPC ETA Wireless Approval",
		)
		self.assertEqual(
			_suggest_best_template(packs, "TEC MTCTE Router", ("name", "category", "service_name")),
			"TEC MTCTE Telecom Certification",
		)

	def test_ensure_customer_for_lead_creates_once_and_reuses(self):
		from instacertify.crm import workflow as wf

		lead = _MemDoc(
			"Lead",
			"CRM-LEAD-0001",
			{
				"company_name": "Apex Power Pvt Ltd",
				"ic_party_name": "Rohan Sharma",
				"country": "India",
				"mobile_no": "9811011223",
				"email_id": "rohan@apex.in",
				"customer": None,
			},
			fields={"company_name", "ic_party_name", "country", "mobile_no", "email_id", "customer", "status"},
		)
		customers = {}
		updates = []

		def fake_exists(dt, name=None):
			if dt == "Lead":
				return name == lead.name
			if dt == "Customer":
				return name in customers
			return False

		def fake_get_value(dt, filters, field=None):
			if dt == "Customer":
				if isinstance(filters, dict):
					for cname, cdoc in customers.items():
						if all(cdoc.get(k) == v for k, v in filters.items()):
							return cname
				return None
			if dt == "Customer Group":
				return "Commercial"
			if dt == "Territory":
				return "India"
			return None

		def fake_get_doc(arg1, arg2=None):
			if isinstance(arg1, dict):
				cname = arg1.get("customer_name") or "CUST-001"
				doc = _MemDoc(arg1["doctype"], cname, arg1)
				if arg1["doctype"] == "Customer":
					customers[cname] = doc
				return doc
			if arg1 == "Lead" and arg2 == lead.name:
				return lead
			raise KeyError((arg1, arg2))

		def fake_set_value(dt, name, field, value=None, **kw):
			if dt == "Lead" and isinstance(field, dict):
				lead.update(field)
				updates.append(field)
			elif dt == "Lead":
				lead[field] = value
				updates.append({field: value})

		self.frappe.db = types.SimpleNamespace(
			exists=fake_exists,
			get_value=fake_get_value,
			get_single_value=lambda dt, f: None,
			set_value=fake_set_value,
		)
		self.frappe.get_doc = fake_get_doc
		self.frappe.get_meta = lambda dt: _StubMeta({"ic_country", "ic_primary_currency", "mobile_no", "email_id"})

		c1 = wf.ensure_customer_for_lead("CRM-LEAD-0001")
		self.assertEqual(c1, "Apex Power Pvt Ltd")
		self.assertEqual(customers[c1]["default_currency"], "INR")
		self.assertEqual(lead["customer"], "Apex Power Pvt Ltd")

		# Second call reuses existing customer cleanly without inserting again
		c2 = wf.ensure_customer_for_lead("CRM-LEAD-0001")
		self.assertEqual(c2, c1)
		self.assertEqual(len(customers), 1)

	def test_accept_quotation_and_kickoff_orchestrates_project_docs_and_team(self):
		from instacertify.crm import workflow as wf
		from instacertify.documents import api as doc_api
		from instacertify.quotation import events as qt_events

		qt = _MemDoc(
			"Quotation",
			"QTN-IC-0099",
			{
				"quotation_to": "Lead",
				"party_name": "CRM-LEAD-0009",
				"customer_name": "Nova Wireless",
				"ic_service_name": "WPC ETA Wireless Approval",
				"ic_workflow_status": "Shared with Customer",
			},
			fields={"quotation_to", "party_name", "customer_name", "ic_service_name", "ic_workflow_status", "ic_customer_remarks"},
		)
		db_sets = []
		todos = []
		notifs = []

		def fake_exists(dt, name=None):
			if dt == "Quotation":
				return name == qt.name
			if dt == "User":
				return name in ("ops@instacertify.com", "sales@instacertify.com")
			if dt == "ToDo":
				return False
			return False

		def fake_get_doc(arg1, arg2=None):
			if isinstance(arg1, dict):
				d = _MemDoc(arg1["doctype"], f"{arg1['doctype']}-1", arg1)
				if arg1["doctype"] == "ToDo":
					todos.append(d)
				elif arg1["doctype"] == "Notification Log":
					notifs.append(d)
				return d
			if arg1 == "Quotation" and arg2 == qt.name:
				return qt
			if arg1 == "Project":
				return _MemDoc("Project", arg2, {})
			raise KeyError((arg1, arg2))

		self.frappe.db = types.SimpleNamespace(
			exists=fake_exists,
			get_value=lambda dt, n, f=None: "Nova Wireless" if dt == "Customer" else None,
			set_value=lambda dt, n, vals, *a, **kw: db_sets.append((dt, n, vals)),
		)
		self.frappe.get_doc = fake_get_doc

		orig_ensure = wf.ensure_customer_for_lead
		orig_set_wf = qt_events._set_workflow_state
		orig_start_proj = qt_events.start_project_from_quotation
		orig_create_dr = doc_api.create_document_request_for_customer
		orig_create_inv = qt_events.create_invoice_from_quotation
		try:
			wf.ensure_customer_for_lead = lambda lead_id: "Nova Wireless"
			qt_events._set_workflow_state = lambda name, state: db_sets.append(("Workflow", name, state))
			qt_events.start_project_from_quotation = lambda q, **kw: {
				"project": "PROJ-0099",
				"testing_requests": ["TR-0099"],
			}
			doc_api.create_document_request_for_customer = lambda **kw: {
				"document_request": "DOC-REQ-0099",
				"url": "https://erp.instacertify.test/ic-documents/tok99",
			}
			qt_events.create_invoice_from_quotation = lambda q, submit=0: {"invoice": "SINV-0099"}

			res = wf.accept_quotation_and_kickoff(
				quotation="QTN-IC-0099",
				acceptance_note="Confirmed via WhatsApp",
				start_project=1,
				primary_assignee="ops@instacertify.com",
				team_users='["ops@instacertify.com", "sales@instacertify.com"]',
				doc_template="WPC ETA Wireless Approval",
				share_docs=1,
				create_invoice=1,
			)
		finally:
			wf.ensure_customer_for_lead = orig_ensure
			qt_events._set_workflow_state = orig_set_wf
			qt_events.start_project_from_quotation = orig_start_proj
			doc_api.create_document_request_for_customer = orig_create_dr
			qt_events.create_invoice_from_quotation = orig_create_inv

		self.assertEqual(res["customer"], "Nova Wireless")
		self.assertEqual(res["project"], "PROJ-0099")
		self.assertEqual(res["document_request"], "DOC-REQ-0099")
		self.assertEqual(res["doc_share_url"], "https://erp.instacertify.test/ic-documents/tok99")
		self.assertEqual(res["invoice"], "SINV-0099")
		self.assertEqual(res["testing_requests"], ["TR-0099"])
		self.assertTrue(any(x[0] == "Quotation" and isinstance(x[2], dict) and x[2].get("ic_workflow_status") == "Accepted" for x in db_sets))
		self.assertGreaterEqual(len(todos), 1)
		self.assertGreaterEqual(len(notifs), 1)

	def test_ui_hooks_and_styles_for_guided_flow_present(self):
		desk_js = (REPO_APP_ROOT / "public" / "js" / "instacertify.js").read_text(encoding="utf-8")
		for symbol in (
			"open_lead_quote_from_library",
			"open_start_project_from_lead",
			"open_quote_accepted_kickoff_dialog",
			"open_record_document_request_dialog",
			"open_align_team_dialog",
			"render_lead_flow_bar",
			"render_project_flow_bar",
			"ic-qcmd-kickoff",
		):
			self.assertIn(symbol, desk_js, f"Missing {symbol} in instacertify.js")

		kanban_js = (
			REPO_APP_ROOT / "instacertify" / "page" / "crm_kanban" / "crm_kanban.js"
		).read_text(encoding="utf-8")
		for btn_id in ("ic-kb-drawer-quote", "ic-kb-drawer-project", "ic-kb-drawer-docs", "ic-kb-drawer-align"):
			self.assertIn(btn_id, kanban_js, f"Missing {btn_id} in crm_kanban.js")

		ds_css = (REPO_APP_ROOT / "public" / "css" / "ic_design_system.css").read_text(encoding="utf-8")
		for sel in (".ic-flow-bar", ".ic-flow-stepper", ".ic-flow-pill.is-source", ".ic-qcmd-kickoff.is-accept"):
			self.assertIn(sel, ds_css, f"Missing {sel} in ic_design_system.css")


if __name__ == "__main__":
	unittest.main()
