# Copyright (c) Instacertify
"""Tests for CRM/Project Kanban APIs, batched list counts, and Desk performance guards."""

from __future__ import annotations

import pathlib
import sys
import types
import unittest
from datetime import date


def _install_frappe_stub():
	"""Install or augment a lightweight Frappe stub when running outside frappe-bench."""
	frappe_mod = sys.modules.get("frappe")
	if frappe_mod is None:
		frappe_mod = types.ModuleType("frappe")
		sys.modules["frappe"] = frappe_mod

	frappe_utils = sys.modules.get("frappe.utils")
	if frappe_utils is None:
		frappe_utils = types.ModuleType("frappe.utils")
		sys.modules["frappe.utils"] = frappe_utils

	if not hasattr(frappe_mod, "PermissionError"):
		class PermissionError(Exception):
			pass
		frappe_mod.PermissionError = PermissionError

	if not hasattr(frappe_mod, "whitelist"):
		frappe_mod.whitelist = lambda *a, **kw: (a[0] if a and callable(a[0]) else (lambda fn: fn))
	if not hasattr(frappe_mod, "_"):
		frappe_mod._ = lambda s: s
	if not hasattr(frappe_mod, "throw"):
		def _throw(msg, exc=None):
			raise (exc or ValueError)(msg)
		frappe_mod.throw = _throw
	frappe_mod.session = types.SimpleNamespace(user="sales@instacertify.com")

	def _getdate(val):
		if isinstance(val, date):
			return val
		return date.fromisoformat(str(val)[:10])

	frappe_utils.getdate = _getdate
	frappe_utils.today = lambda: "2026-12-02"
	frappe_mod.utils = frappe_utils
	return frappe_mod


class _StubMeta:
	def __init__(self, fields):
		self._fields = set(fields)

	def has_field(self, name):
		return name in self._fields


class TestKanbanAndPerformance(unittest.TestCase):
	def setUp(self):
		self.frappe = _install_frappe_stub()
		self.calls = {"get_all": [], "set_value": [], "insert": []}

		self.frappe.get_meta = lambda dt: _StubMeta(
			{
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
				"ic_last_contacted",
				"mobile_no",
				"phone",
				"email_id",
				"ic_country",
				"project_name",
				"customer",
				"percent_complete",
				"ic_project_stage",
				"ic_priority",
				"ic_pending_action",
				"ic_progress_percentage",
				"ic_assigned_employee",
				"ic_deadline",
				"expected_end_date",
			}
		)
		self.frappe.has_permission = lambda *a, **kw: True

		def _get_all(dt, **kw):
			self.calls["get_all"].append((dt, kw))
			if dt == "User":
				return [
					{"name": "sales@instacertify.com", "full_name": "Aarav Sharma"},
					{"name": "ops@instacertify.com", "full_name": "Meera Nair"},
				]
			return []

		self.frappe.get_all = _get_all

		db = types.SimpleNamespace()
		db.values = {
			("Lead", "CRM-LEAD-001", "status"): "Lead",
			("Lead", "CRM-LEAD-001", "ic_call_count"): 2,
		}
		db.get_value = lambda dt, name, field: db.values.get((dt, name, field))

		def _set_value(dt, name, vals, **kw):
			self.calls["set_value"].append((dt, name, dict(vals)))

		db.set_value = _set_value
		db.exists = lambda dt, name: dt == "DocType"
		db.rollback = lambda: None
		self.frappe.db = db

		def _get_doc(payload):
			doc = types.SimpleNamespace(payload=payload)
			doc.insert = lambda **kw: self.calls["insert"].append(payload)
			return doc

		self.frappe.get_doc = _get_doc

		from instacertify.crm import kanban

		self.kanban = kanban

	def test_get_lead_kanban_single_user_batch_and_compact_cards(self):
		self.frappe.get_list = lambda dt, **kw: [
			{
				"name": "CRM-LEAD-001",
				"ic_party_name": "Acme Medical Pvt Ltd",
				"company_name": "Acme Medical Pvt Ltd",
				"status": "Open",
				"ic_pipeline_stage": "Quote",
				"ic_project_type": "BIS Certification",
				"ic_lead_source_detail": "Website",
				"ic_assigned_salesperson": "sales@instacertify.com",
				"ic_next_contact_date": "2026-12-01",
				"ic_call_count": 3,
				"ic_email_sent": 1,
				"ic_quote_sent": 1,
				"mobile_no": "+91 98111 22233",
				"email_id": "qa@acme.in",
				"modified": "2026-12-02 09:00:00",
			},
			{
				"name": "CRM-LEAD-002",
				"lead_name": "Rohan Verma",
				"company_name": "Nova Electronics",
				"status": "Lead",
				"ic_pipeline_stage": "UnknownStage",
				"ic_assigned_salesperson": "ops@instacertify.com",
				"ic_next_contact_date": "2026-12-02",
				"ic_call_count": 0,
				"modified": "2026-12-02 08:00:00",
			},
		]

		res = self.kanban.get_lead_kanban()
		self.assertEqual(len(res["stages"]), 9)
		self.assertEqual(len(res["cards"]), 2)
		# Only ONE batched User lookup regardless of card count (no N+1)
		self.assertEqual(len(self.calls["get_all"]), 1)
		self.assertEqual(self.calls["get_all"][0][0], "User")

		c1, c2 = res["cards"]
		self.assertEqual(c1["company"], "")  # avoids duplicating title
		self.assertEqual(c1["due_state"], "overdue")
		self.assertEqual(c1["owner_name"], "Aarav Sharma")
		self.assertEqual(c2["stage"], "Lead")  # invalid stage normalized
		self.assertEqual(c2["due_state"], "today")
		self.assertEqual(c2["company"], "Nova Electronics")

	def test_move_lead_stage_and_quick_log_call(self):
		res = self.kanban.move_lead_stage("CRM-LEAD-001", "Quote")
		self.assertTrue(res["ok"])
		self.assertEqual(res["stage"], "Quote")
		self.assertEqual(res["status"], "Quotation")
		self.assertEqual(
			self.calls["set_value"][-1],
			("Lead", "CRM-LEAD-001", {"ic_pipeline_stage": "Quote", "status": "Quotation"}),
		)

		with self.assertRaises(ValueError):
			self.kanban.move_lead_stage("CRM-LEAD-001", "NotAStage")

		call_res = self.kanban.quick_log_call("CRM-LEAD-001")
		self.assertEqual(call_res["calls"], 3)
		self.assertEqual(
			self.calls["set_value"][-1],
			("Lead", "CRM-LEAD-001", {"ic_call_count": 3, "ic_last_contacted": "2026-12-02"}),
		)

	def test_move_project_stage_syncs_progress_and_completion(self):
		res = self.kanban.move_project_stage("PROJ-001", "Project Completed")
		self.assertTrue(res["ok"])
		self.assertEqual(res["progress"], 100)
		self.assertEqual(
			self.calls["set_value"][-1],
			(
				"Project",
				"PROJ-001",
				{"ic_project_stage": "Project Completed", "ic_progress_percentage": 100, "status": "Completed"},
			),
		)

	def test_get_list_status_counts_batches_buckets(self):
		self.frappe.get_list = lambda dt, **kw: [
			{"status": "Lead", "ic_next_contact_date": "2026-12-01"},
			{"status": "Open", "ic_next_contact_date": "2026-12-02"},
			{"status": "Quotation", "ic_next_contact_date": "2026-12-10"},
			{"status": "Converted", "ic_next_contact_date": "2026-12-01"},
		]
		res = self.kanban.get_list_status_counts("Lead")["counts"]
		self.assertEqual(res["due"]["n"], 2)
		self.assertEqual(res["new"]["n"], 1)
		self.assertEqual(res["talking"]["n"], 1)
		self.assertEqual(res["quoted"]["n"], 1)
		self.assertEqual(res["won"]["n"], 1)

		self.frappe.get_list = lambda dt, **kw: [
			{"docstatus": 0, "status": "Draft", "base_grand_total": 1000},
			{"docstatus": 1, "status": "Open", "base_grand_total": 2500},
			{"docstatus": 1, "status": "Ordered", "base_grand_total": 5000},
			{"docstatus": 1, "status": "Lost", "base_grand_total": 800},
		]
		qres = self.kanban.get_list_status_counts("Quotation")["counts"]
		self.assertEqual(qres["draft"], {"n": 1, "total": 1000.0})
		self.assertEqual(qres["open"], {"n": 1, "total": 2500.0})
		self.assertEqual(qres["won"], {"n": 1, "total": 5000.0})
		self.assertEqual(qres["lost"], {"n": 1, "total": 800.0})

	def test_ensure_kanban_boards_seeds_lead_and_project_boards(self):
		self.kanban.ensure_kanban_boards()
		names = [p["kanban_board_name"] for p in self.calls["insert"]]
		self.assertEqual(names, ["Lead Pipeline", "Project Pipeline"])

	def test_frontend_performance_and_clutter_invariants(self):
		root = pathlib.Path(__file__).resolve().parents[1]
		ic_js = (root / "public/js/instacertify.js").read_text(encoding="utf-8")
		exp_js = (root / "public/js/ic_experience.js").read_text(encoding="utf-8")
		ws_py = (root / "setup/workspace_setup.py").read_text(encoding="utf-8")

		# No global document.body MutationObservers slowing down Desk
		self.assertNotIn("observer.observe(document.body", exp_js)
		self.assertNotIn("mo.observe(observeRoot", ic_js)

		# Batched status counts instead of N parallel frappe.client.get_list calls
		self.assertIn("instacertify.crm.kanban.get_list_status_counts", exp_js)
		self.assertNotIn('method: "frappe.client.get_list"', exp_js)

		# Unnecessary Home cards removed & Kanban wired into sidebar
		self.assertNotIn("nc_smp_transit_office", ws_py)
		self.assertNotIn("nc_smp_discarded", ws_py)
		self.assertNotIn('id="ic-explore-panel"', ws_py)
		self.assertIn('link_to="crm-kanban"', ws_py)
		self.assertIn('link_to="project-board"', ws_py)

	def test_quotation_experience_bugs_fixed_and_optimized(self):
		root = pathlib.Path(__file__).resolve().parents[1]
		ic_js = (root / "public/js/instacertify.js").read_text(encoding="utf-8")
		portal_py = (root / "www/ic_quotation.py").read_text(encoding="utf-8")
		portal_html = (root / "www/ic_quotation.html").read_text(encoding="utf-8")
		gst_py = (root / "setup/gst.py").read_text(encoding="utf-8")
		svc_py = (root / "setup/service_quote.py").read_text(encoding="utf-8")
		cb_py = (root / "setup/contact_billing.py").read_text(encoding="utf-8")

		# Per-site caching prevents ~150+ wasted schema/property-setter queries on every Quotation save
		self.assertIn("_ENSURED_SITES", gst_py)
		self.assertIn("_ENSURED_SITES", svc_py)
		self.assertIn("_ENSURED_SITES", cb_py)

		# Frontend party field helper short-circuits once ready
		self.assertIn("if (instacertify._party_fields_ready || instacertify._party_fields_ensuring) return;", ic_js)

		# New Quotation modal no longer throws away selected library templates
		self.assertIn('label: __("Start blank without a library format")', ic_js)
		self.assertIn('d.set_value("skip_format", 0);', ic_js)
		self.assertIn("instacertify._quote_formats_cache", ic_js)

		# Print format resolves Testing/Consulting before default_print_format & auto-saves dirty quotes
		self.assertIn("instacertify.resolve_quotation_print_format", ic_js)
		self.assertIn("instacertify.ensure_quotation_saved", ic_js)
		self.assertIn("ic-quote-cmd-bar", ic_js)
		self.assertIn("Share via WhatsApp", ic_js)

		# Customer portal handles multi-currency, charges_display, exclude_from_total, bank/UPI & double-submit
		self.assertIn('"charges_display": charges_display', portal_py)
		self.assertIn('"exclude_from_total": exclude', portal_py)
		self.assertIn("function paymentBankBlock(pay)", portal_html)
		self.assertIn("function formatByCurrency(totalsMap)", portal_html)
		self.assertIn("btn.disabled = true;", portal_html)


if __name__ == "__main__":
	unittest.main()
