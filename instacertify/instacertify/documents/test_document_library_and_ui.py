# Copyright (c) Instacertify
"""Tests for pre-formatted certification Document Collection Library, Customer 360 Hub, Testing UI & Portals."""

from __future__ import annotations

import json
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


def _install_frappe_stub():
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

	if not hasattr(frappe_mod, "DuplicateEntryError"):
		class DuplicateEntryError(Exception):
			pass
		frappe_mod.DuplicateEntryError = DuplicateEntryError

	frappe_mod.whitelist = lambda *a, **kw: (a[0] if a and callable(a[0]) else (lambda fn: fn))
	frappe_mod._ = lambda s: s
	frappe_mod.throw = lambda msg, exc=None: (_ for _ in ()).throw((exc or ValueError)(msg))
	frappe_mod.session = types.SimpleNamespace(user="coordinator@instacertify.com")
	frappe_utils.cint = lambda v: int(v or 0)
	frappe_utils.get_url = lambda path="": f"https://erp.instacertify.test{path}"
	frappe_utils.now_datetime = lambda: "2026-12-03 10:00:00"
	frappe_utils.today = lambda: "2026-12-03"
	frappe_mod.utils = frappe_utils
	return frappe_mod


class _FakeDoc:
	def __init__(self, data):
		self.data = dict(data)
		self.name = data.get("template_name") or data.get("name") or ""
		self.inserted = False
		self.items = []

	def append(self, field, row):
		if field == "items":
			self.items.append(row)

	def insert(self, ignore_permissions=False):
		self.inserted = True
		return self


class TestDocumentLibraryAndUI(unittest.TestCase):
	def setUp(self):
		self.frappe = _install_frappe_stub()
		pkg_root = str(REPO_APP_ROOT.parent)
		if pkg_root not in sys.path:
			sys.path.insert(0, pkg_root)

	def test_standard_certification_templates_schema_and_categories(self):
		from instacertify.setup.document_collection import STANDARD_CERTIFICATION_TEMPLATES

		dt_json_path = (
			REPO_APP_ROOT
			/ "instacertify"
			/ "doctype"
			/ "ic_document_checklist_template"
			/ "ic_document_checklist_template.json"
		)
		dt_schema = json.loads(dt_json_path.read_text(encoding="utf-8"))
		cat_field = next(f for f in dt_schema["fields"] if f.get("fieldname") == "category")
		allowed_categories = set(cat_field["options"].splitlines())

		self.assertGreaterEqual(len(STANDARD_CERTIFICATION_TEMPLATES), 11)
		seen_names = set()
		for tpl in STANDARD_CERTIFICATION_TEMPLATES:
			name = tpl["template_name"]
			self.assertNotIn(name, seen_names, f"Duplicate template name: {name}")
			seen_names.add(name)
			self.assertIn(tpl["category"], allowed_categories, f"Invalid category on {name}")
			self.assertTrue(tpl.get("notes"), f"Missing notes on {name}")
			items = tpl.get("items") or []
			self.assertGreaterEqual(len(items), 3, f"Too few checklist items on {name}")
			has_upload = any(it[3] == "Upload File" for it in items)
			self.assertTrue(has_upload, f"Expected Upload File rows on {name}")

		for expected_cat in ("BIS / CRS", "TEC", "WPC", "EPR", "LMPC", "BEE", "Testing", "International", "Renewal"):
			self.assertIn(expected_cat, allowed_categories)

	def test_seed_standard_certification_templates_is_idempotent(self):
		from instacertify.setup import document_collection as dc

		stored = {}

		def fake_exists(doctype, name=None):
			if doctype == "DocType":
				return True
			if doctype == "IC Document Checklist Template":
				return name in stored
			return False

		def fake_get_doc(payload):
			doc = _FakeDoc(payload)
			stored[payload["template_name"]] = doc
			return doc

		self.frappe.db = types.SimpleNamespace(exists=fake_exists, commit=lambda: None)
		self.frappe.get_doc = fake_get_doc
		self.frappe.get_meta = lambda dt: _StubMeta(
			{"category", "notes", "display_name", "service_name", "include_sample_dispatch", "entry_type", "remark"}
		)

		first = dc.seed_standard_certification_templates()
		self.assertEqual(len(first["created"]), len(dc.STANDARD_CERTIFICATION_TEMPLATES))
		self.assertEqual(first["existing"], 0)

		second = dc.seed_standard_certification_templates()
		self.assertEqual(len(second["created"]), 0)
		self.assertEqual(second["existing"], len(dc.STANDARD_CERTIFICATION_TEMPLATES))

	def test_get_document_collection_library_batches_child_items(self):
		from instacertify.documents import api as doc_api

		templates = [
			_AttrDict(
				name="BIS CRS Registration — Electronics & IT",
				template_name="BIS CRS Registration — Electronics & IT",
				display_name="BIS CRS Registration — Electronics & IT",
				service_name="BIS CRS",
				category="BIS / CRS",
				notes="Pre-formatted BIS CRS pack",
				is_active=1,
				modified="2026-12-03 10:00:00",
			),
			_AttrDict(
				name="WPC ETA Wireless Approval",
				template_name="WPC ETA Wireless Approval",
				display_name="WPC ETA Wireless Approval",
				service_name="WPC ETA",
				category="WPC",
				notes="Pre-formatted WPC ETA pack",
				is_active=1,
				modified="2026-12-03 10:00:00",
			),
		]
		child_rows = [
			_AttrDict(parent=templates[0]["name"], document_name="Business Licence", category="Customer Documents", entry_type="Upload File", is_mandatory=1, remark="", description=""),
			_AttrDict(parent=templates[0]["name"], document_name="IS Standard", category="Technical Documents", entry_type="Fill Field", is_mandatory=1, remark="", description=""),
			_AttrDict(parent=templates[1]["name"], document_name="RF Test Report", category="Testing", entry_type="Upload File", is_mandatory=1, remark="", description=""),
		]

		calls = []

		def fake_get_all(doctype, **kwargs):
			calls.append(doctype)
			if doctype == "IC Document Checklist Template":
				cat = (kwargs.get("filters") or {}).get("category")
				return [t for t in templates if not cat or t.category == cat]
			if doctype == "IC Document Checklist Item":
				parents = set(((kwargs.get("filters") or {}).get("parent") or [None, []])[1])
				return [r for r in child_rows if r.parent in parents]
			return []

		self.frappe.get_all = fake_get_all
		self.frappe.get_meta = lambda dt: _StubMeta(
			{"category", "notes", "display_name", "entry_type", "remark"}
		)

		rows = doc_api.get_document_collection_library()
		self.assertEqual(len(rows), 2)
		self.assertEqual(calls.count("IC Document Checklist Item"), 1)
		self.assertEqual(rows[0]["item_count"], 2)
		self.assertEqual(rows[0]["upload_count"], 1)
		self.assertEqual(rows[0]["fill_count"], 1)
		self.assertEqual(rows[1]["item_count"], 1)

		filtered = doc_api.get_document_collection_library(category="WPC")
		self.assertEqual(len(filtered), 1)
		self.assertEqual(filtered[0]["category"], "WPC")

	def test_document_library_customer_hub_testing_ui_and_portals_cleanliness(self):
		doclib_js = (
			REPO_APP_ROOT
			/ "instacertify"
			/ "page"
			/ "document_collection_library"
			/ "document_collection_library.js"
		).read_text(encoding="utf-8")
		self.assertIn("Use for Customer", doclib_js)
		self.assertIn("Load Standard Packs", doclib_js)
		self.assertIn("ic-doclib-cat-count", doclib_js)
		self.assertIn("ic-doclib-menu", doclib_js)
		self.assertNotIn('__("Cut")', doclib_js)

		desk_js = (REPO_APP_ROOT / "public" / "js" / "instacertify.js").read_text(encoding="utf-8")
		self.assertIn("open_collect_documents_dialog", desk_js)
		self.assertIn("render_doc_request_command_bar", desk_js)
		self.assertIn("ic-cust-kpi-strip", desk_js)
		self.assertIn("ic-cust-tabs", desk_js)
		self.assertIn("ic-drive-search", desk_js)

		testing_js = (
			REPO_APP_ROOT
			/ "instacertify"
			/ "page"
			/ "testing_samples"
			/ "testing_samples.js"
		).read_text(encoding="utf-8")
		self.assertIn("ic-ts-search", testing_js)
		self.assertIn("https://wa.me/?text=", testing_js)
		self.assertNotIn("ic-ts-loc-apply", testing_js)
		self.assertNotIn('${__("Edit Price")}</button>', testing_js)

		for portal_name in ("ic_documents.html", "ic_trf.html", "ic_dispatch.html", "ic_report.html"):
			html = (REPO_APP_ROOT / "www" / portal_name).read_text(encoding="utf-8")
			self.assertIn("ic-portal-shell", html, f"{portal_name} missing .ic-portal-shell")
			self.assertIn("#315CF5", html, f"{portal_name} missing #315CF5 brand token")
			self.assertNotIn("#065175", html, f"{portal_name} still contains legacy #065175 teal")
			self.assertNotIn("#0D47A1", html, f"{portal_name} still contains legacy #0D47A1 blue")

		ds_css = (REPO_APP_ROOT / "public" / "css" / "ic_design_system.css").read_text(encoding="utf-8")
		for selector in (
			".ic-doclib",
			".ic-doclib-cat-count",
			".ic-doclib-menu",
			".ic-docreq-cmd",
			".ic-cust-kpi-strip",
			".ic-cust-tabs",
			".ic-drive-search",
			".ic-ts-filter-search",
		):
			self.assertIn(selector, ds_css)


if __name__ == "__main__":
	unittest.main()
