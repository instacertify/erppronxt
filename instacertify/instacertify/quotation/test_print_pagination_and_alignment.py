# Copyright (c) Instacertify
"""Unit tests for quotation print pagination, table alignment, and Chrome/Edge print CSS."""

from __future__ import annotations

import re
import sys
import types
import unittest
from pathlib import Path


def _ensure_frappe_stub():
	"""Allow running tests standalone without a Frappe bench installed."""
	if "frappe" in sys.modules:
		return
	frappe_mod = types.ModuleType("frappe")
	utils_mod = types.ModuleType("frappe.utils")
	utils_mod.fmt_money = lambda amount, currency="INR": f"{currency} {float(amount or 0):,.2f}"
	utils_mod.formatdate = lambda d, fmt=None: str(d or "")
	utils_mod.get_url = lambda p="": "https://erp.instacertify.com" + (p or "")
	frappe_mod.utils = utils_mod
	frappe_mod.whitelist = lambda *a, **kw: (lambda fn: fn)
	sys.modules["frappe"] = frappe_mod
	sys.modules["frappe.utils"] = utils_mod


_ensure_frappe_stub()

from instacertify.setup import print_formats as pf  # noqa: E402


REPO_ROOT = Path(__file__).resolve().parents[2]


class TestQuotationPrintPaginationAndAlignment(unittest.TestCase):
	FORMATS = (
		("Instacertify Quotation", pf.QUOTATION_HTML),
		("Instacertify Testing Quotation", pf.TESTING_QUOTATION_HTML),
		("Instacertify Consulting Quotation", pf.CONSULTING_QUOTATION_HTML),
	)

	def test_all_quotation_formats_have_page_chrome_and_exact_colors(self):
		for name, html in self.FORMATS:
			with self.subTest(print_format=name):
				self.assertIn("@page", html)
				self.assertIn("12mm", html)
				self.assertIn("padding:0", html.replace(" ", ""))
				self.assertIn("-webkit-print-color-adjust: exact", html)
				self.assertIn("print-color-adjust: exact", html)
				self.assertIn("break-inside: avoid", html)
				self.assertIn("page-break-inside: avoid", html)
				self.assertIn("padding: 0 0 2mm 0 !important", html)
				self.assertNotIn("margin-top:-1px", html)
		self.assertNotIn("{{ phone }}", pf.LETTERHEAD_BLOCK_HTML)
		self.assertNotIn("{{ website }}", pf.LETTERHEAD_BLOCK_HTML)
		self.assertIn("{{ email }}", pf.LETTERHEAD_BLOCK_HTML)
		self.assertIn("text-align: right !important", pf.QUOTE_PREMIUM_CSS)
		self.assertIn("text-align:right", pf.LETTERHEAD_BLOCK_HTML)
		self.assertIn("padding:1.5mm 12mm 2.5mm", pf.LETTERHEAD_BLOCK_HTML)
		self.assertNotIn(">Revision<", pf.QUOTATION_HTML)
		self.assertNotIn(">Type<", pf.QUOTATION_HTML)
		self.assertNotIn(">Status<", pf.QUOTATION_HTML)
		self.assertNotIn("Rev {{ doc.ic_revision_number", pf.QUOTATION_HTML)

	def test_all_table_colgroups_sum_to_100_percent(self):
		for name, html in self.FORMATS:
			with self.subTest(print_format=name):
				colgroups = re.findall(r"<colgroup>(.*?)</colgroup>", html, flags=re.S)
				self.assertTrue(colgroups, f"{name} must declare explicit <colgroup> widths")
				for cg in colgroups:
					widths = [float(w) for w in re.findall(r"width:\s*([0-9.]+)%", cg)]
					self.assertTrue(widths, f"{name}: empty <colgroup>")
					self.assertAlmostEqual(
						sum(widths),
						100.0,
						places=4,
						msg=f"{name}: <colgroup> widths {widths} sum to {sum(widths)}",
					)

	def test_print_only_fixed_footer_scoped_to_media_print(self):
		self.assertIn("@media print", pf.QUOTE_PAGE_CHROME_CSS)
		self.assertIn("display: table-header-group", pf.QUOTE_PAGE_CHROME_CSS)
		self.assertIn("box-decoration-break: clone", pf.QUOTE_EVEN_TYPE_CSS)
		# Repeating header td must remain a real table-cell for Edge/Chrome alignment
		self.assertIn("display: table-cell !important", pf.QUOTE_PAGE_CHROME_CSS)
		# Frappe print.bundle.css min-height must be reset in @media print (prevents blank trailing page)
		self.assertIn("min-height: 0 !important", pf.QUOTE_PAGE_CHROME_CSS)
		# Footer rule sits flush at bottom of printable band (no giant double-margin moat)
		self.assertIn("margin: 0 0 18mm 0;", pf.QUOTE_PAGE_CHROME_CSS)
		self.assertIn("width: 210mm;", pf.QUOTE_PAGE_CHROME_CSS)
		self.assertIn("border-bottom: 2.5px solid #065175;", pf.QUOTE_PAGE_CHROME_CSS)
		self.assertIn('content: "Page " counter(page) " of " counter(pages);', pf.QUOTE_PAGE_CHROME_CSS)
		self.assertIn('class="ic-page-qr"', pf.QUOTE_RUNNING_HEADER_HTML)
		self.assertIn("width: 12mm !important;", pf.QUOTE_PAGE_CHROME_CSS)
		self.assertNotIn('content: url("{{ _qr }}")', pf.QUOTE_RUNNING_HEADER_HTML)
		self.assertIn("quote_about_text(doc)", pf.QUOTATION_HTML)
		self.assertIn("quote_about_text(doc)", pf.TESTING_QUOTATION_HTML)
		self.assertIn("quote_about_text(doc)", pf.CONSULTING_QUOTATION_HTML)
		self.assertIn("th.amt { text-align: right !important; color: #FFFFFF !important; }", pf.QUOTE_PREMIUM_CSS)
		# .ic-box must not clip/break pagination with overflow:hidden
		self.assertIn("overflow: visible !important", pf.QUOTE_EVEN_TYPE_CSS)
		# Long commercial tables (> 8 rows) opt into clean multi-page row flow with repeating thead
		self.assertIn("ic-sec-allow-split", pf.QUOTE_PAGE_CHROME_CSS)
		for name, html in self.FORMATS:
			with self.subTest(print_format=name):
				self.assertIn("ic-sec-allow-split", html)
		# Customer portal quotation view also supports clean direct browser printing
		portal_html = (REPO_ROOT / "instacertify" / "www" / "ic_quotation.html").read_text(encoding="utf-8")
		self.assertIn("@media print", portal_html)
		self.assertIn(".ic-portal-actions, #remarks-box, #msg, .ic-copy-chip { display:none !important; }", portal_html)
		self.assertNotIn("+91 9999118039", portal_html)
		self.assertNotIn("www.instacertify.com", portal_html)
		self.assertNotIn("portal-status-slot", portal_html)
		self.assertNotIn("Currency &amp; Rev", portal_html)
		self.assertIn("contact@instacertify.com", portal_html)
		self.assertIn("text-align:right", portal_html)
		self.assertIn(".ic-portal-mast-meta", portal_html)

	def test_about_text_keeps_every_edited_box(self):
		from instacertify.quotation.print_sections import quote_about_text

		class Doc(dict):
			def get(self, key, default=None):
				return super().get(key, default)

		text = quote_about_text(
			Doc(
				ic_about_testing="<p><br></p>",
				ic_about_service="<p>Library about the service.</p>",
				ic_scope_of_work="<p>The scope the user typed.</p>",
			)
		)
		self.assertIn("Library about the service.", text)
		self.assertIn("The scope the user typed.", text)
		self.assertNotIn("<p>", text)
		same = quote_about_text(
			Doc(
				ic_about_service="<p>Same words</p>",
				ic_scope_of_work="Same words",
			)
		)
		self.assertEqual(same, "Same words")

	def test_testing_format_guards_empty_test_items(self):
		self.assertIn("{% if doc.ic_test_items %}", pf.TESTING_QUOTATION_HTML)

	def test_generic_format_has_force_majeure_fallback(self):
		self.assertIn("circumstances beyond its reasonable control", pf.QUOTATION_HTML)

	def test_crm_button_bugs_fixed_in_sources(self):
		js = (REPO_ROOT / "instacertify" / "public" / "js" / "instacertify.js").read_text(encoding="utf-8")
		css = (REPO_ROOT / "instacertify" / "public" / "css" / "ic_design_system.css").read_text(encoding="utf-8")
		lr_js = (
			REPO_ROOT / "instacertify" / "instacertify" / "page" / "lead_reminders" / "lead_reminders.js"
		).read_text(encoding="utf-8")

		# Customer custom buttons must not be gated by stale frm.__ic_*_btn flags
		self.assertNotIn("__ic_login_btn", js)
		self.assertNotIn("__ic_drive_btn", js)
		self.assertNotIn("__ic_country_btn", js)
		# Lead Reminders button on Lead form routes to lead-reminders, not home
		self.assertIn('frappe.set_route("lead-reminders")', js)
		# Duplicate buttons removed
		self.assertNotIn('Choose Sections on Print', js)
		self.assertNotIn('New (type & format)', js)
		# Lead Reminders page uses quick-lead / desk route and reload on show
		self.assertNotIn('href="/app/lead/new"', lr_js)
		self.assertIn('href="/desk/lead"', lr_js)
		self.assertIn("_ic_lr_reload", lr_js)
		# Unified button alignment CSS rules exist in ic_design_system.css
		self.assertIn(".ic-choice-adder", css)
		self.assertIn(".ic-lr-hero-actions .ic-lr-btn", css)
		self.assertIn(".page-head .page-actions .btn", css)
		# Primary button white SVG/<use> icon guarantee (fixes black '+' on Add Quotation/Customer/Project)
		self.assertIn("html body .page-container .btn-primary svg.icon:not(.es-icon) use", css)
		self.assertIn("html body .page-container .btn-primary svg.es-icon use", css)
		self.assertIn("html body .page-container .btn-primary svg.icon:not(.es-icon) use", js)
		self.assertIn("html body .page-container .btn-primary svg.es-icon use", js)
		# Frappe CRM-style zero-jitter desk layer (no slide-up/hover bounce jitter)
		self.assertIn("scrollbar-gutter: stable", css)
		self.assertIn("transform: none !important", css)
		self.assertNotIn("Type & Stage", js)
		self.assertNotIn("ic-quote-wf-pill", js)


if __name__ == "__main__":
	unittest.main()
