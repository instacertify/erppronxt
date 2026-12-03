# Copyright (c) Instacertify
"""Website enquiry updates refresh the lead without adding the same note twice."""

from __future__ import annotations

import sys
import types
import unittest


def _ensure_frappe_stub():
	frappe_mod = sys.modules.get("frappe")
	if frappe_mod is None:
		frappe_mod = types.ModuleType("frappe")
		sys.modules["frappe"] = frappe_mod
	utils = getattr(frappe_mod, "utils", None)
	if utils is None:
		utils = types.ModuleType("frappe.utils")
		frappe_mod.utils = utils
		sys.modules["frappe.utils"] = utils
	utils.cint = lambda value: int(value or 0)
	utils.flt = lambda value: float(value or 0)
	utils.get_datetime = lambda value: value
	utils.now = lambda: "2026-12-03 12:00:00"
	if not hasattr(frappe_mod, "whitelist"):
		frappe_mod.whitelist = lambda *args, **kwargs: (lambda fn: fn)
	frappe_mod._ = lambda text: text
	sys.modules.setdefault("frappe", frappe_mod)


_ensure_frappe_stub()

from instacertify.crm.website_leads import _write_enquiry  # noqa: E402


class _Meta:
	def get_field(self, name):
		return None


class _Doc:
	def __init__(self, remarks="", notes=""):
		self.meta = _Meta()
		self.ic_remarks = remarks
		self.notes = notes

	def get(self, key, default=None):
		return getattr(self, key, default)


class TestWebsiteLeadUpdates(unittest.TestCase):
	def test_changed_website_message_refreshes_remarks(self):
		doc = _Doc(remarks="Website enquiry (lead, new)\nMessage: first")
		changed = _write_enquiry(
			doc,
			"Website enquiry (lead, open)\nMessage: updated requirement",
			creating=False,
		)
		self.assertTrue(changed)
		self.assertIn("updated requirement", doc.ic_remarks)

	def test_same_website_message_is_not_written_again(self):
		text = "Website enquiry (lead, new)\nMessage: same"
		doc = _Doc(remarks=text)
		self.assertFalse(_write_enquiry(doc, text, creating=False))
		self.assertEqual(doc.ic_remarks, text)


if __name__ == "__main__":
	unittest.main()
