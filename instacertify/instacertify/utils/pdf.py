# Copyright (c) Instacertify
"""Reliable PDF generation for Instacertify print formats.

Desk PDF fails on this environment because wkhtmltopdf resolves
`instacertify.localhost` (HostNotFoundError). Prefer Chrome; fall back to
wkhtmltopdf after inlining local /assets and /files as data URIs.
"""

from __future__ import annotations

import base64
import mimetypes
import os
import re
import signal
import subprocess
import tempfile
import time
from pathlib import Path

import frappe
from frappe import _


def inline_local_assets(html: str) -> str:
	"""Embed local site assets so PDF engines need no network DNS."""
	if not html:
		return html or ""

	assets_root = Path(frappe.utils.get_bench_path()) / "sites" / "assets"
	public_files = Path(frappe.get_site_path("public", "files"))
	private_files = Path(frappe.get_site_path("private", "files"))

	def file_for(url: str) -> Path | None:
		url = (url or "").split("?", 1)[0]
		if not url or url.startswith("data:"):
			return None
		# scrub_urls may have expanded to http://host/...
		for marker, root in (
			("/assets/", assets_root),
			("/private/files/", private_files),
			("/files/", public_files),
		):
			if marker in url:
				rel = url.split(marker, 1)[1]
				path = root / rel
				if path.exists() and path.is_file():
					return path
		return None

	def to_data_uri(path: Path) -> str:
		mime = mimetypes.guess_type(str(path))[0] or "application/octet-stream"
		b64 = base64.b64encode(path.read_bytes()).decode()
		return f"data:{mime};base64,{b64}"

	def repl_src(match: re.Match) -> str:
		url = match.group(1)
		path = file_for(url)
		if path:
			return f'src="{to_data_uri(path)}"'
		# Drop remote JS bundles that only cause HostNotFound during PDF
		if url.endswith(".js") or "/print.bundle" in url:
			return 'src=""'
		return match.group(0)

	def repl_css_url(match: re.Match) -> str:
		prefix, url, suffix = match.group(1), match.group(2), match.group(3)
		path = file_for(url)
		if path:
			return f"{prefix}{to_data_uri(path)}{suffix}"
		return match.group(0)

	html = re.sub(r"<script\b[^>]*>[\s\S]*?</script>", "", html, flags=re.I)
	html = re.sub(r'src=["\']([^"\']+)["\']', repl_src, html)
	html = re.sub(r"""(url\(["']?)([^"')]+)(["']?\))""", repl_css_url, html)
	return html


def quotation_print_format(doc) -> str | None:
	"""Pick the Instacertify print format for a quotation."""
	qtype = (getattr(doc, "ic_quotation_type", None) or "").strip()
	if qtype == "Testing" and frappe.db.exists("Print Format", "Instacertify Testing Quotation"):
		return "Instacertify Testing Quotation"
	if qtype in ("Consulting", "Renewal", "Service", "Other") and frappe.db.exists(
		"Print Format", "Instacertify Consulting Quotation"
	):
		return "Instacertify Consulting Quotation"
	if frappe.db.exists("Print Format", "Instacertify Quotation"):
		return "Instacertify Quotation"
	return None


def even_print_margins(for_quote: bool = False) -> dict:
	"""A4 print margins for PDF engines.

	Quotes use zero outer margins so header/footer brand rules can bleed to the
	sheet edge; logo/text/body keep inset padding inside the HTML chrome.
	"""
	if for_quote:
		return {
			"page-size": "A4",
			"margin-top": "0mm",
			"margin-right": "0mm",
			"margin-bottom": "0mm",
			"margin-left": "0mm",
		}
	return {
		"page-size": "A4",
		"margin-top": "14mm",
		"margin-right": "12mm",
		"margin-bottom": "14mm",
		"margin-left": "12mm",
	}


def inline_local_stylesheets(html: str) -> str:
	"""Swap local <link rel=stylesheet> tags for inline <style> so a file:// page keeps them."""
	assets_root = Path(frappe.utils.get_bench_path()) / "sites" / "assets"

	def repl(match: re.Match) -> str:
		tag = match.group(0)
		if "stylesheet" not in tag.lower():
			return tag
		href = re.search(r'href=["\']([^"\']+)["\']', tag)
		url = (href.group(1) if href else "").split("?", 1)[0]
		if "/assets/" not in url:
			return tag
		path = assets_root / url.split("/assets/", 1)[1]
		if not path.is_file():
			return tag
		return "<style>" + path.read_text(encoding="utf-8", errors="ignore") + "</style>"

	return re.sub(r"<link\b[^>]*>", repl, html, flags=re.I)


def direct_chrome_pdf(html: str, timeout: int = 60) -> bytes | None:
	"""Print the page with Chromium exactly as a browser would.

	Frappe's Chrome pipeline replaces the CSS @page margins and, when it adds a
	page-number footer, renders the body on a shorter page and shifts it. That
	drops the quotation's tagline and page numbers, cuts off the repeating
	letterhead, and breaks the keep-section-on-one-page layout.
	"""
	from frappe.utils.print_utils import find_or_download_chromium_executable

	chromium = find_or_download_chromium_executable()
	if not chromium:
		return None

	html = inline_local_stylesheets(html)
	with tempfile.TemporaryDirectory(prefix="ic-quote-pdf-", ignore_cleanup_errors=True) as tmp:
		src = Path(tmp) / "quote.html"
		out = Path(tmp) / "quote.pdf"
		src.write_text(html, encoding="utf-8")
		proc = subprocess.Popen(
			[
				str(chromium),
				"--headless",
				"--disable-gpu",
				"--no-sandbox",
				"--disable-dev-shm-usage",
				"--no-first-run",
				"--no-pdf-header-footer",
				f"--user-data-dir={Path(tmp) / 'profile'}",
				f"--print-to-pdf={out}",
				src.as_uri(),
			],
			stdout=subprocess.DEVNULL,
			stderr=subprocess.DEVNULL,
			start_new_session=True,
		)
		# Some Chromium builds keep running after the PDF is written, so stop
		# once the file is complete instead of waiting for the process to exit.
		deadline = time.monotonic() + timeout
		last_size = -1
		try:
			while time.monotonic() < deadline:
				exited = proc.poll() is not None
				size = out.stat().st_size if out.exists() else 0
				if size and size == last_size and out.read_bytes()[-1024:].rstrip().endswith(b"%%EOF"):
					break
				if exited and not size:
					return None
				last_size = size
				time.sleep(0.3)
		finally:
			if proc.poll() is None:
				try:
					os.killpg(proc.pid, signal.SIGKILL)
				except OSError:
					proc.kill()
				try:
					proc.wait(timeout=10)
				except subprocess.TimeoutExpired:
					pass
		data = out.read_bytes() if out.exists() else b""
	return data if data[:4] == b"%PDF" and data.rstrip().endswith(b"%%EOF") else None


def make_pdf(html: str, options: dict | None = None, for_quote: bool = False) -> bytes:
	"""Generate PDF bytes: try Chrome on the HTML, then inlined wkhtmltopdf."""
	options = dict(options or {})
	options.update(even_print_margins(for_quote=for_quote))
	options.setdefault("disable-javascript", "")
	options.setdefault("load-error-handling", "ignore")
	options.setdefault("load-media-error-handling", "ignore")

	safe_html = inline_local_assets(html)
	# Ensure CSS page box matches engine margins.
	if "@page" not in safe_html:
		page_margin = "0" if for_quote else "14mm 12mm 14mm 12mm"
		safe_html = (
			f"<style>@page{{size:A4;margin:{page_margin}}}.print-format{{padding:0!important;margin:0!important}}</style>"
			+ safe_html
		)

	if for_quote:
		try:
			pdf = direct_chrome_pdf(safe_html)
			if pdf:
				return pdf
		except Exception:
			frappe.log_error(frappe.get_traceback(), "Instacertify direct Chrome PDF")

	try:
		from frappe.utils.pdf import get_chrome_pdf

		frappe.local.form_dict.pdf_generator = "chrome"
		# Pass a real print format name so Browser can resolve print_designer flag
		fmt_name = (
			"Instacertify Quotation"
			if frappe.db.exists("Print Format", "Instacertify Quotation")
			else None
		)
		pdf = get_chrome_pdf(
			print_format=fmt_name,
			html=safe_html,
			options=options,
			output=None,
			pdf_generator="chrome",
		)
		if pdf:
			return pdf
	except Exception:
		frappe.log_error(frappe.get_traceback(), "Instacertify Chrome PDF")

	from frappe.utils.pdf import get_pdf

	return get_pdf(safe_html, options=options)


def get_quotation_pdf_bytes(name: str, print_format: str | None = None, no_letterhead: int = 1) -> bytes:
	"""Build quotation PDF with resilient generators and even print margins.

	When called from the guest token portal, temporarily elevate for print
	rendering only (token already validated by the caller).
	"""
	from instacertify.quotation.events import _resolve_quotation_name

	name = _resolve_quotation_name(name)
	doc = frappe.get_doc("Quotation", name)
	fmt = print_format or quotation_print_format(doc)
	# The quotation format already draws the letterhead. A second letterhead
	# from the Letter Head record only adds a blank wait and a duplicate header.
	no_letterhead = 1
	from instacertify import __version__ as _ic_ver

	cache_key = f"ic-quote-pdf::{_ic_ver}::{name}::{doc.modified}::{fmt}"
	try:
		cached = frappe.cache.get_value(cache_key)
	except Exception:
		cached = None
	if isinstance(cached, (bytes, bytearray)) and cached[:4] == b"%PDF":
		return bytes(cached)
	original_user = frappe.session.user
	elevated = False
	if original_user == "Guest":
		frappe.set_user("Administrator")
		elevated = True

	try:
		# Prefer HTML → make_pdf so even margins are applied consistently.
		try:
			html = frappe.get_print("Quotation", name, print_format=fmt, no_letterhead=no_letterhead)
			pdf = make_pdf(html, for_quote=True)
			if pdf:
				try:
					frappe.cache.set_value(cache_key, pdf, expires_in_sec=180)
				except Exception:
					pass
				return pdf
		except Exception:
			frappe.log_error(frappe.get_traceback(), "Quotation make_pdf")

		# Last resort: Frappe chrome get_print pipeline
		try:
			pdf = frappe.get_print(
				"Quotation",
				name,
				print_format=fmt,
				as_pdf=True,
				no_letterhead=no_letterhead,
				pdf_generator="chrome",
			)
			if pdf:
				return pdf
		except Exception:
			frappe.log_error(frappe.get_traceback(), "Quotation Chrome get_print")
			raise
	finally:
		if elevated:
			frappe.set_user(original_user)

@frappe.whitelist()
def download_quotation_pdf(name: str, print_format: str | None = None):
	"""Desk-safe Quotation PDF download that avoids raw server errors."""
	if not name:
		frappe.throw(_("Quotation name is required"))
	from instacertify.quotation.events import _resolve_quotation_name

	try:
		name = _resolve_quotation_name(name)
	except frappe.DoesNotExistError:
		frappe.throw(
			_(
				"Quotation {0} was not found. Open the quote from the Quotation list and try Download PDF again."
			).format(name),
			frappe.DoesNotExistError,
		)
	doc = frappe.get_doc("Quotation", name)
	doc.check_permission("read")

	try:
		pdf = get_quotation_pdf_bytes(name, print_format=print_format or None, no_letterhead=1)
	except Exception:
		frappe.log_error(frappe.get_traceback(), "Quotation PDF download")
		frappe.throw(
			_("PDF could not be generated right now. Please try again in a moment."),
			title=_("PDF generation failed"),
		)

	frappe.local.response.filename = f"{name.replace(' ', '-')}.pdf"
	frappe.local.response.filecontent = pdf
	frappe.local.response.type = "pdf"


@frappe.whitelist()
@frappe.concurrent_limit()
def download_pdf(
	doctype: str,
	name: str,
	format: str | None = None,
	doc=None,
	no_letterhead: bool | int = 0,
	language: str | None = None,
	letterhead: str | None = None,
	pdf_generator: str | None = None,
):
	"""Override Frappe download_pdf for Instacertify Quotation reliability.

	Guests must use token-gated download_quotation_pdf — this endpoint requires login.
	"""
	if frappe.session.user == "Guest":
		frappe.throw(_("Login required to download this PDF"), frappe.PermissionError)

	from instacertify.utils.print_page import clean_param

	format = clean_param(format)
	letterhead = clean_param(letterhead)
	language = clean_param(language)
	pdf_generator = clean_param(pdf_generator)
	if str(no_letterhead).strip().lower() in {"", "none", "null", "undefined"}:
		no_letterhead = 0

	# Non-quotation: keep core behaviour
	if doctype != "Quotation":
		from frappe.utils.print_format import download_pdf as core_download_pdf

		return core_download_pdf(
			doctype=doctype,
			name=name,
			format=format,
			doc=doc,
			no_letterhead=no_letterhead,
			language=language,
			letterhead=letterhead,
			pdf_generator=pdf_generator or "chrome",
		)

	from frappe.translate import print_language
	from frappe.www.printview import validate_print_permission
	from instacertify.quotation.events import _resolve_quotation_name

	try:
		name = _resolve_quotation_name(name)
	except frappe.DoesNotExistError:
		frappe.throw(_("Quotation {0} not found").format(name), frappe.DoesNotExistError)

	doc = doc or frappe.get_doc(doctype, name)
	validate_print_permission(doc)

	fmt = format or quotation_print_format(doc)

	try:
		with print_language(language):
			# One render. A second Chrome pass made Get PDF wait twice.
			pdf_file = get_quotation_pdf_bytes(name, print_format=fmt, no_letterhead=1)
	except Exception:
		frappe.log_error(frappe.get_traceback(), "Quotation desk PDF")
		frappe.throw(
			_("PDF could not be generated right now. Please try again in a moment."),
			title=_("PDF generation failed"),
		)

	frappe.local.response.filename = "{name}.pdf".format(name=name.replace(" ", "-").replace("/", "-"))
	frappe.local.response.filecontent = pdf_file
	frappe.local.response.type = "pdf"
