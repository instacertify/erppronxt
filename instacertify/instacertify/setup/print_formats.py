# Copyright (c) Instacertify
"""Print format HTML for Instacertify documents."""

from __future__ import annotations

import frappe

# Shared bank details block.
# Expects `bank` dict (from LETTERHEAD_CONTEXT_JINJA via selected IC Bank Account).
# UPI row is omitted when the account has no UPI ID.
BANK_UPI_PAYMENT_HTML = """
{%- set upi_id = (bank.upi_id if bank else '') or '' -%}
<table class="ic-bank-tbl" style="width:100%;border-collapse:collapse;table-layout:fixed;margin-top:4px;">
  <colgroup><col style="width:32%"><col style="width:68%"></colgroup>
  <tr><td class="k">Particulars</td><td><b>Details</b></td></tr>
  <tr><td class="k">Beneficiary Name</td><td>{{ bank.beneficiary_name or 'Instacertify Labs Private Limited' }}</td></tr>
  <tr><td class="k">Bank Name</td><td>{{ bank.bank_name or '' }}</td></tr>
  <tr><td class="k">Account Number</td><td>{{ bank.account_number or '' }}</td></tr>
  <tr><td class="k">IFSC Code</td><td>{{ bank.ifsc_code or '' }}</td></tr>
  {% if upi_id %}
  <tr><td class="k">UPI ID</td><td><b>{{ upi_id }}</b></td></tr>
  {% endif %}
  {% if bank.swift_code %}
  <tr><td class="k">SWIFT Code</td><td>{{ bank.swift_code }}</td></tr>
  {% endif %}
  <tr><td class="k">GSTIN</td><td>{{ bank.gstin or gstin or '09AAGCI8396C1Z7' }}</td></tr>
  {% if bank.branch_address %}
  <tr><td class="k">Branch Address</td><td>{{ bank.branch_address }}</td></tr>
  {% endif %}
</table>
<div style="margin-top:8px;"><b>Kindly share the payment transaction details/remittance advice after making the payment for our records and further processing.</b></div>
"""

# GST note shown under Payment Terms (not under commercials).
GST_PAYMENT_TERMS_NOTE_HTML = """
{%- set _pay_body = quote_section_text(doc.ic_payment_terms, 'Payment Terms') -%}
{%- if 'gst' not in (_pay_body|lower) -%}
{%- set _curr = doc.currency or 'INR' -%}
{%- set _gst_pay = doc.ic_gst_note or 'GST @ 18% shall be charged additionally on the quoted charges, as applicable under Indian GST (CGST+SGST / IGST).' -%}
{%- if _curr != 'INR' and not doc.ic_gst_note -%}
{%- set _gst_pay = 'Amounts are in ' ~ _curr ~ '. GST @ 18% shall be charged additionally on the quoted charges, as applicable under Indian GST (CGST+SGST / IGST).' -%}
{%- endif -%}
<div style="margin-top:8px;"><b>{{ _gst_pay }}</b></div>
{%- endif -%}
"""

# Monday.com's default typeface is Figtree. Arial remains the fallback.
IC_PRINT_FONT = "'Figtree', Arial, Helvetica, sans-serif"
IC_PRINT_TYPOGRAPHY_CSS = """
  @font-face {
    font-family: 'Figtree';
    font-style: normal;
    font-weight: 400;
    src: url('/assets/instacertify/fonts/Figtree-Regular.ttf') format('truetype');
  }
  @font-face {
    font-family: 'Figtree';
    font-style: normal;
    font-weight: 500;
    src: url('/assets/instacertify/fonts/Figtree-Medium.ttf') format('truetype');
  }
  @font-face {
    font-family: 'Figtree';
    font-style: normal;
    font-weight: 600;
    src: url('/assets/instacertify/fonts/Figtree-SemiBold.ttf') format('truetype');
  }
  @font-face {
    font-family: 'Figtree';
    font-style: normal;
    font-weight: 700;
    src: url('/assets/instacertify/fonts/Figtree-Bold.ttf') format('truetype');
  }
  :root {
    --ic-navy: #065175;
    --ic-navy-deep: #043A54;
    --ic-orange: #EC691F;
    --ic-ink: #111111;
    --ic-value: #6A727C;
    --ic-muted: #6A727C;
    --ic-half: #F1F2F4;
    --ic-soft: #F1F2F4;
    --ic-line: #B7BCC4;
    --ic-line-soft: #D7DBE0;
    --ic-white: #FFFFFF;
  }
  html, body, .print-format, .ic-font-body, .ic-quote, .ic-inv, .tq, .cq, .ic, .ic-sheet {
    font-family: 'Figtree', Arial, Helvetica, sans-serif;
    color: var(--ic-ink);
    font-size: 10px;
    line-height: 1.65;
    letter-spacing: 0.02em;
    font-weight: 400;
    word-spacing: 0.06em;
  }
  .ic-doc-title, .tq-title, .cq-title {
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    font-weight: 700 !important;
    font-size: 18pt !important;
    color: #111111 !important;
    letter-spacing: 0.14em;
    text-transform: uppercase !important;
    text-align: left;
    margin: 14px 0 10px !important;
    line-height: 1.3;
  }
  .ic-doc-subtitle, .cq-service {
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    font-weight: 600 !important;
    font-size: 11pt !important;
    color: #111111 !important;
    letter-spacing: 0.03em;
    text-transform: none !important;
    text-align: left;
    margin: 0 0 12px !important;
    line-height: 1.45;
  }
  .ic-section-heading, .tq-label, .cq-bar, .ic-box > h3, .tq-h, .cq-h {
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    font-weight: 700 !important;
    font-size: 9pt !important;
    color: #111111 !important;
    letter-spacing: 0.05em;
    text-transform: uppercase !important;
  }
  .tq-label, .cq-bar {
    font-size: 8.5pt !important;
    background: var(--ic-half) !important;
    color: #111111 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.05em !important;
    border-left: 1px solid var(--ic-line) !important;
  }
  .ic-subheading {
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    font-weight: 600 !important;
    font-size: 10pt !important;
    color: #111111 !important;
  }
  .ic-quote-no, .tq-meta, .cq-meta {
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    font-weight: 600 !important;
    font-size: 9pt !important;
    color: #111111 !important;
    letter-spacing: 0.02em;
  }
  .ic-mast-brand .name, .ic-lh-co .name, .tq-co .name, .cq-co .name {
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    font-weight: 700 !important;
    font-size: 11px !important;
    color: #111111 !important;
    text-transform: none !important;
  }
  .ic-masthead, .ic-lh, .tq-head, .cq-head {
    border-bottom: none !important;
    background: transparent;
  }
  .ic-mast-row {
    display: flex !important;
    justify-content: space-between !important;
    align-items: flex-start !important;
    gap: 24px !important;
  }
  .ic-mast-logo { flex: 0 0 auto; min-width: 0; }
  .ic-mast-details, .ic-mast-details * {
    color: #111111 !important;
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    text-align: right !important;
  }
  .ic-mast-details {
    flex: 1 1 auto;
    max-width: 58%;
    margin-left: auto;
  }
  .ic-mast-details .ic-mast-legal,
  .ic-mast-details .ic-mast-legal b {
    color: #111111 !important;
    font-size: 11.5px !important;
    font-weight: 700 !important;
    line-height: 1.35 !important;
    letter-spacing: 0.01em !important;
    padding: 1px 0 2px !important;
    margin-bottom: 6px !important;
  }
  .ic-mast-details .ic-mast-plain {
    font-weight: 400 !important;
  }
  #header-html { width: 100%; box-sizing: border-box; }
  table.ic-table th, table.tq-comm th, table.cq-comm th, .ic-inv th {
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    font-weight: 700 !important;
    font-size: 8.5pt !important;
    background: var(--ic-half) !important;
    color: #111111 !important;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    border-top: 1px solid var(--ic-line) !important;
    border-bottom: 1px solid var(--ic-line) !important;
  }
  /* Narrative / words / amounts in quote = black */
  .tq-value, .cq-body, .ic-box, .tq-value p, .cq-body p, .tq-value b, .cq-body b,
  .tq-value strong, .cq-body strong, .ic-terms, .tq-note, .cq-body .ic-terms {
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    color: #111111 !important;
    line-height: 1.45 !important;
    letter-spacing: 0;
    word-spacing: 0;
  }
  table.ic-table td, table.tq-comm td, table.cq-comm td, .ic-inv td {
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    font-weight: 400 !important;
    color: #111111 !important;
    line-height: 1.4;
    letter-spacing: 0;
  }
  table.tq-comm td.amt, table.cq-comm td.amt, .ic-grand-total {
    color: #111111 !important;
    font-variant-numeric: tabular-nums;
    font-weight: 700 !important;
  }
  .cq-body ol li, .cq-body ul li, .tq-value ol li, .tq-value ul li,
  .ic-box ol li, .ic-box ul li {
    color: #111111 !important;
    margin-bottom: 6px !important;
    line-height: 1.6;
  }
  .cq-body ol > li, .tq-value ol > li, .ic-process-steps ol > li {
    background: transparent;
    border-left: 1px solid var(--ic-line);
    padding: 5px 10px;
    margin-bottom: 6px !important;
    list-style-position: inside;
  }
  /* Quote box / table outlines — uniform grey */
  table.tq-grid > tbody > tr > td,
  .cq-box, .cq-sec,
  table.tq-comm th, table.tq-comm td,
  table.cq-comm th, table.cq-comm td,
  table.tq-bank td, table.cq-bank td,
  table.ic-table th, table.ic-table td {
    border-color: var(--ic-line) !important;
  }
  .ic-footer-bar, .tq-footer-bar, .cq-footer-bar {
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    font-weight: 600 !important;
    font-size: 9pt !important;
    background: transparent !important;
    color: #111111 !important;
    border-top: 1px solid var(--ic-navy) !important;
    border-bottom: 1px solid var(--ic-orange) !important;
    letter-spacing: 0.08em !important;
    text-transform: none !important;
    padding: 8px 0 !important;
  }
  .ic-accent-text { color: var(--ic-orange) !important; }
  .ic-soft-block { background: var(--ic-half) !important; }
  .ic-party-strip {
    display:flex; justify-content:space-between; gap:16px; align-items:center;
    margin:0 0 16px; padding:12px 0;
    border-top: 1px solid var(--ic-line);
    border-bottom: 1px solid var(--ic-line);
    background: transparent;
    font-family: 'Figtree', Arial, Helvetica, sans-serif;
    font-size:9.5px; color:#111111;
    line-height: 1.6; letter-spacing: 0.02em; word-spacing: 0.06em;
  }
  .ic-party-strip, .ic-party-strip * { color: #111111 !important; }
  .tq-sign, .cq-sign, .tq-close, .cq-close, .ic-sign {
    color: #111111 !important;
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
  }
  .ic-rule-navy { height:1px; background:var(--ic-navy); width:100%; border:0; }
  .ic-rule-orange { height:1px; background:var(--ic-orange); width:56px; border:0; margin:0; }
  .ic-rule-double { border:0; border-top:1px solid var(--ic-navy); border-bottom:1px solid var(--ic-line); height:3px; background:transparent; }
  /* A section stays on one A4 page. If it does not fit what is left, the whole
     section moves to the next page. Nothing is pulled upward over the line above. */
  .cq-sec, table.tq-grid, .ic-box, .ic-keep, .cq-close, .tq-close, .ic-sign, .ic-footer,
  .ic-inv .ic-keep, .ic-sheet .ic-box {
    page-break-inside: avoid;
    break-inside: avoid-page;
  }
  .tq-label, .cq-bar, .tq-title, .cq-title, .cq-service, .ic-box > h3, .ic-doc-title {
    page-break-after: avoid;
    break-after: avoid-page;
  }
  table.tq-comm tr, table.cq-comm tr, table.ic-table tr, table.ic-bank-tbl tr,
  table.cq-bank tr, table.tq-bank tr, .ic-inv tr, .ic-sheet tr {
    page-break-inside: avoid;
    break-inside: avoid-page;
  }
  p, li { orphans: 3; widows: 3; }
"""

# Masthead: logo left; company details right. Content inset; brand rules full-bleed.
# Expects Jinja vars: logo, legal, address, phone, email, website, cin, gstin.
LETTERHEAD_BLOCK_HTML = """
<div class="ic-masthead ic-lh" style="width:100%;box-sizing:border-box;margin:0;padding:0;">
  <div class="ic-mast-pad" style="padding:6mm 12mm 5px;">
    <div class="ic-mast-row" style="display:flex;justify-content:space-between;align-items:center;gap:18px;">
      <div class="ic-mast-logo" style="flex:0 0 auto;min-width:0;">
        <img src="{{ logo }}" alt="Instacertify" style="max-height:46px;max-width:230px;display:block;"/>
      </div>
      <div class="ic-mast-details" style="flex:0 1 116mm;max-width:116mm;margin-left:auto;text-align:right;font-family:'Figtree', Arial, Helvetica, sans-serif;font-size:8pt;line-height:1.35;letter-spacing:0;color:#111111;">
        <div class="ic-mast-legal" style="color:#065175;font-size:11pt;font-weight:700;line-height:1.2;padding:0;margin:0 0 3px;white-space:nowrap;"><b>{{ legal }}</b></div>
        {%- set _addr_raw = (address or '')|replace('<br>', ', ')|replace('<br/>', ', ')|striptags -%}
        {%- set _addr_bits = _addr_raw.split(', ') -%}
        <div class="ic-mast-plain ic-mast-addr" style="font-weight:400;">
          {%- if _addr_bits|length > 2 -%}
            {{ _addr_bits[:-2]|join(', ') }}<br>{{ _addr_bits[-2]|trim }}, {{ _addr_bits[-1]|trim }}
          {%- else -%}
            {{ address }}
          {%- endif -%}
        </div>
        {% if cin or gstin %}<div class="ic-mast-plain" style="font-weight:500;white-space:nowrap;margin-top:2px;">{% if cin %}CIN {{ cin }}{% endif %}{% if cin and gstin %} · {% endif %}{% if gstin %}GSTIN {{ gstin }}{% endif %}</div>{% endif %}
        <div class="ic-mast-plain" style="font-weight:400;white-space:nowrap;">{{ phone }}{% if email %} · {{ email }}{% endif %}{% if website %} · {{ website }}{% endif %}</div>
      </div>
    </div>
  </div>
  <div class="ic-bleed-rule ic-bleed-navy" style="height:3px;background:#065175;width:100%;margin:0;padding:0;border:0;"></div>
  <div class="ic-bleed-rule ic-bleed-orange" style="height:2.5px;background:#EC691F;width:100%;margin:0;padding:0;border:0;"></div>
</div>
"""

# Running page chrome: letterhead and footer stay inside the quotation.
# They are NOT marked header-html / footer-html. Chrome PDF lifts those ids
# into a separate page and the letterhead comes out blank. A table header
# and footer repeat on every page while staying in the document.
QUOTE_PAGE_CHROME_CSS = """
  @page {
    size: A4 portrait;
    margin: 0 0 14mm 0;
    @bottom-left {
      content: "{{ ((quote_no if quote_no is defined else '') or doc.name or '') | replace('"', '') }}";
      font-family: Figtree, Arial, Helvetica, sans-serif;
      font-size: 8pt;
      font-weight: 500;
      letter-spacing: 0.03em;
      color: #64748B;
      margin-left: 24mm;
      vertical-align: middle;
    }
    @bottom-center {
      content: "Certification Made Simple";
      font-family: Figtree, Arial, Helvetica, sans-serif;
      font-size: 8.5pt;
      font-weight: 600;
      letter-spacing: 0.06em;
      color: #334155;
      vertical-align: middle;
    }
    @bottom-right {
      content: "Page " counter(page) " of " counter(pages);
      font-family: Figtree, Arial, Helvetica, sans-serif;
      font-size: 8.5pt;
      font-weight: 700;
      color: #065175;
      margin-right: 12mm;
      vertical-align: middle;
    }
  }
  html, body, .print-format, table.ic-page-frame, table.ic-page-frame *,
  .ic-page-rule, .ic-page-rule *, .ic-footer-qr, .ic-footer-qr * {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  html, body {
    margin: 0 !important;
    padding: 0 !important;
    background: #fff !important;
    width: 100%;
    box-sizing: border-box;
  }
  .print-format-gutter {
    padding: 0 !important;
    margin: 0 !important;
    background: #fff !important;
  }
  .print-format {
    padding: 0 !important;
    margin: 0 auto !important;
    max-width: none !important;
    width: 100% !important;
    min-height: 0 !important;
    height: auto !important;
    position: relative;
    box-sizing: border-box !important;
    background: #fff !important;
  }
  @media screen {
    .print-format-gutter {
      background: #f1f5f9 !important;
      padding: 14px 0 !important;
    }
    .print-format {
      max-width: 210mm !important;
      margin: 0 auto !important;
      box-shadow: 0 2px 14px rgba(15, 23, 42, 0.08);
    }
  }
  table.ic-page-frame {
    width: 100%;
    border-collapse: collapse;
    border-spacing: 0;
    table-layout: fixed;
    page-break-inside: auto !important;
    break-inside: auto !important;
  }
  table.ic-page-frame > thead { display: table-header-group; }
  table.ic-page-frame > thead > tr,
  .ic-print-header, .ic-masthead, .ic-mast-details, .ic-mast-logo {
    overflow: visible !important;
    height: auto !important;
    max-height: none !important;
  }
  .ic-mast-logo img { max-height: 46px !important; max-width: 230px !important; }
  .ic-print-header { position: relative; z-index: 2; background: #fff; }
  table.ic-page-frame > thead > tr > td.ic-print-header {
    display: table-cell !important;
    width: 100%;
    border: 0 !important;
    padding: 0 0 5mm 0 !important;
    background: #fff;
    vertical-align: top;
  }
  table.ic-page-frame > tfoot { display: table-footer-group; }
  /* Compact repeating clearance above the fixed bottom rule & QR so content
     never overlaps the footer while avoiding a giant blank gap at page bottom. */
  table.ic-page-frame > tfoot > tr > td.ic-foot-space {
    height: 10.5mm !important;
    padding: 0 !important;
    border: 0 !important;
    background: transparent !important;
  }
  /* Each quotation section is its own table row so Chrome and Microsoft Edge
     keep normal sections intact on one page without splitting mid-section. */
  table.ic-page-frame > tbody > tr.ic-sec-row,
  table.ic-page-frame > tbody > tr.ic-sec-row > td {
    page-break-inside: avoid !important;
    break-inside: avoid !important;
  }
  /* Oversized commercial tables (> 8 rows) flow cleanly across pages with
     repeating table column headers and intact individual rows instead of
     creating a massive blank gap on the preceding page. */
  table.ic-page-frame > tbody > tr.ic-sec-row.ic-sec-allow-split,
  table.ic-page-frame > tbody > tr.ic-sec-row.ic-sec-allow-split > td,
  table.ic-page-frame > tbody > tr.ic-sec-row.ic-sec-allow-split .cq-sec,
  table.ic-page-frame > tbody > tr.ic-sec-row.ic-sec-allow-split .ic-box,
  table.ic-page-frame > tbody > tr.ic-sec-row.ic-sec-allow-split .ic-keep,
  table.ic-page-frame > tbody > tr.ic-sec-row.ic-sec-allow-split table.tq-grid,
  table.ic-page-frame > tbody > tr.ic-sec-row.ic-sec-allow-split table.tq-grid > tbody > tr {
    page-break-inside: auto !important;
    break-inside: auto !important;
  }
  /* Prevent inner break-after rules from cancelling Chrome/Edge row keep-together. */
  table.ic-page-frame tr.ic-sec-row * {
    page-break-after: auto !important;
    break-after: auto !important;
    page-break-before: auto !important;
    break-before: auto !important;
  }
  table.ic-page-frame tr.ic-sec-row.ic-sec-allow-split .cq-bar,
  table.ic-page-frame tr.ic-sec-row.ic-sec-allow-split .ic-box > h3,
  table.ic-page-frame tr.ic-sec-row.ic-sec-allow-split .tq-label {
    page-break-after: avoid !important;
    break-after: avoid !important;
  }
  table.ic-page-frame > tfoot > tr > td,
  table.ic-page-frame > tbody > tr > td.ic-print-main {
    border: 0 !important;
    padding: 0 !important;
    background: #fff;
    vertical-align: top;
  }
  .ic-print-footer {
    display: block !important;
    position: static !important;
    width: 100%;
    background: #fff;
    padding: 0;
    margin: 0;
  }
  .ic-bleed-rule {
    display: block;
    width: 100% !important;
    max-width: none !important;
    margin: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    box-sizing: border-box;
  }
  .ic-bleed-navy { height: 3px !important; background: #065175 !important; }
  .ic-bleed-orange { height: 2.5px !important; background: #EC691F !important; }
  /* One straight footer line: left half navy, right half orange */
  .ic-footer-rules {
    display: flex;
    flex-direction: row;
    width: 100%;
    max-width: none;
    height: 2.5px;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  .ic-footer-half {
    display: block;
    width: 50%;
    height: 2.5px;
    margin: 0;
    padding: 0;
    border: 0;
  }
  .ic-footer-half.navy { background: #065175; }
  .ic-footer-half.orange { background: #EC691F; }
  .ic-print-body,
  table.ic-page-frame > tbody > tr > td.ic-print-main {
    /* A4 content band with consistent 12mm side margins and tight uniform gap between sections */
    padding: 0 12mm 2.2mm 12mm !important;
    min-height: 0;
    box-sizing: border-box;
  }
  table.ic-page-frame > tbody > tr.ic-sec-row:first-child > td.ic-print-main {
    padding-top: 0 !important;
  }
  table.ic-page-frame > tbody > tr.ic-sec-row:last-child > td.ic-print-main {
    padding-bottom: 1mm !important;
  }
  .ic-sec-row .ic-footer { overflow: visible !important; }
  table.tq-grid, table.tq-comm, table.cq-comm, table.ic-table, table.tq-bank, table.cq-bank, table.ic-bank-tbl {
    width: 100% !important;
    max-width: 100% !important;
    table-layout: fixed;
    border-collapse: collapse;
    box-sizing: border-box;
  }
  table.tq-comm thead, table.cq-comm thead, table.ic-table thead {
    display: table-header-group;
  }
  table.tq-comm th, table.tq-comm td,
  table.cq-comm th, table.cq-comm td,
  table.ic-table th, table.ic-table td,
  table.ic-bank-tbl td, table.tq-bank td, table.cq-bank td {
    box-sizing: border-box;
    overflow-wrap: break-word;
    word-wrap: break-word;
  }
  table.ic-bank-tbl td {
    border: 1px solid var(--ic-line) !important;
    padding: 4.5px 7px !important;
    vertical-align: top;
  }
  table.ic-bank-tbl td.k {
    background: var(--ic-half) !important;
    font-weight: 600 !important;
    color: #111111 !important;
  }
  .ic-print-footer-inner {
    display: flex;
    justify-content: flex-end;
    align-items: flex-end;
    gap: 12px;
    width: 100%;
    box-sizing: border-box;
    padding: 6px 12mm 8px 12mm;
  }
  .ic-print-footer-spacer { width: 56px; flex: 0 0 56px; }
  .ic-print-footer-below {
    box-sizing: border-box;
    min-height: 0;
    padding: 4px 12mm 8px 12mm;
    text-align: center;
  }
  .ic-doc-foot { margin-top: 8px; break-inside: avoid; page-break-inside: avoid; }
  .ic-page-rule {
    display: none;
  }
  .ic-footer-qr {
    display: none;
  }
  @media print {
    .print-format-gutter, .print-format {
      padding: 0 !important;
      margin: 0 !important;
      min-height: 0 !important;
      height: auto !important;
      box-shadow: none !important;
      background: #fff !important;
    }
    .ic-page-rule {
      display: flex !important;
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2.5px;
      z-index: 3;
      margin: 0;
      padding: 0;
    }
    .ic-footer-qr {
      display: block !important;
      position: fixed;
      left: 11mm;
      right: auto;
      bottom: 3.6mm;
      z-index: 4;
      width: 28px;
      text-align: center;
      background: #fff;
    }
  }
  @media screen {
    table.ic-page-frame > tfoot > tr > td.ic-foot-space {
      height: 6mm !important;
    }
  }
  .ic-footer-qr img {
    width: 28px !important;
    height: 28px !important;
    max-width: 28px !important;
    max-height: 28px !important;
    display: block;
    margin: 0 auto;
    opacity: 1;
    filter: none;
  }
  .ic-footer-qr .cap {
    font-size: 6.5px;
    color: #64748b;
    line-height: 1.05;
    text-align: center;
    margin-top: 1px;
    font-family: Figtree, Arial, Helvetica, sans-serif;
  }
  .ic-page-rule .navy,
  .ic-page-rule .orange {
    display: block;
    width: 50%;
    height: 2.5px;
    margin: 0;
    padding: 0;
  }
  .ic-page-rule .navy { background: #065175 !important; }
  .ic-page-rule .orange { background: #EC691F !important; }
  .ic-print-header { background: #fff; }
  .ic-print-footer-tag {
    display: block;
    width: 100%;
    text-align: center;
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    font-weight: 600 !important;
    font-size: 9pt !important;
    color: #111111 !important;
    letter-spacing: 0.08em !important;
    padding: 0 !important;
    border: none !important;
    background: transparent !important;
    line-height: 1.3;
  }
  .ic-print-footer-qr {
    width: 56px; flex: 0 0 56px;
    text-align: right;
  }
  .ic-print-footer-qr img {
    width: 52px; height: 52px;
    display: block;
    margin-left: auto;
    opacity: 0.62;
    filter: grayscale(1);
  }
  .ic-print-footer-qr .cap {
    font-size: 7px; color: #6A727C; text-align: center; margin-top: 2px;
    font-family: 'Figtree', Arial, Helvetica, sans-serif;
  }
"""

QUOTE_RUNNING_HEADER_HTML = """
<div class="ic-page-rule" aria-hidden="true"><span class="navy"></span><span class="orange"></span></div>
<div class="ic-footer-qr">
  {% if doc.ic_qr_code %}
    <img src="{{ quote_image_data_uri(doc.ic_qr_code) }}" alt="QR"/>
  {% else %}
    <img src="{{ get_qr_code_data_uri(frappe.utils.get_url() + '/ic-verify/Quotation/' + (doc.name or 'DRAFT'), 3, 1, '#6A727C') }}" alt="QR"/>
  {% endif %}
  <div class="cap">Verify</div>
</div>
<table class="ic-page-frame">
<thead><tr><td class="ic-print-header">
""" + LETTERHEAD_BLOCK_HTML + """
</td></tr></thead>
"""

QUOTE_RUNNING_FOOTER_HTML = """
<tfoot><tr><td class="ic-foot-space" aria-hidden="true"></td></tr></tfoot>
<tbody>
"""

# Footer sits under the last line of the quote. It is not a repeating
# table footer, which pinned it to the bottom of the page and left a blank band.
# Each section above is its own <tr class="ic-sec-row"> so a page break
# falls between sections.
QUOTE_DOCUMENT_END_HTML = """
</tbody>
</table>
"""

# Shared Jinja to load IC Settings + absolute logo URL (PDF engines need full URLs).
# Also resolves `bank` from the document's selected IC Bank Account (or default).
LETTERHEAD_CONTEXT_JINJA = """
{%- set s = frappe.get_cached_doc('IC Settings') -%}
{%- set legal = s.legal_name or 'Instacertify Labs Private Limited' -%}
{%- set phone = s.phone or '+91 9999118039' -%}
{%- set email = s.email or 'contact@instacertify.com' -%}
{%- set website = s.website or 'www.instacertify.com' -%}
{%- set cin = s.cin or 'U74999UP2022PTC170291' -%}
{%- set gstin = s.gstin or '09AAGCI8396C1Z7' -%}
{%- set address = (s.address_line or 'PK 01 SECTOR 63A NOIDA, GAUTAM BUDDHA NAGAR, UTTAR PRADESH-201301, INDIA').replace('\\n', '<br>') -%}
{%- set logo_raw = s.header_image or s.logo or '/assets/instacertify/images/instacertify_logo_tagline_print.png' -%}
{%- set logo = quote_image_data_uri(logo_raw) -%}
{%- set bank = bank_for_document(doc) -%}
"""

# Kept for callers that still compose with the old name — now running page header.
QUOTE_LETTERHEAD_HTML = QUOTE_RUNNING_HEADER_HTML

# Balanced typography on every quotation: clean readable narrative + properly
# proportioned commercial tables that never clip or overlap amounts on A4.
QUOTE_EVEN_TYPE_CSS = """
  .ic-quote, .ic-quote *,
  .tq, .tq *,
  .cq, .cq *,
  .ic-quote h1, .ic-quote h2, .ic-quote h3, .ic-quote h4,
  .tq h1, .tq h2, .tq h3, .cq h1, .cq h2, .cq h3,
  .ic-box > h3, .tq-label, .cq-bar, .tq-h, .cq-h, .cq-service,
  .tq-meta, .cq-meta, .ic-meta, .ic-party-strip, .ic-party-strip *,
  .tq-note, .tq-value, .cq-body, .ic-grand-total, .ic-sign, .tq-close, .cq-close,
  table.tq-bank td, table.tq-bank td.k,
  table.cq-bank td, table.cq-bank td.k,
  table.ic-bank-tbl td, .ic-bank-tbl td {
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    font-size: 9.2pt !important;
    letter-spacing: 0.005em !important;
  }
  .ic-doc-title, .tq-title, .cq-title {
    font-size: 13.5pt !important;
    font-weight: 700 !important;
    letter-spacing: 0.06em !important;
    line-height: 1.2 !important;
    margin: 0 0 4px !important;
    color: #065175 !important;
  }
  .cq-service {
    font-size: 10pt !important;
    font-weight: 600 !important;
    margin: 0 0 6px !important;
    line-height: 1.32 !important;
  }
  .tq-meta, .cq-meta {
    margin: 0 0 6px !important;
    font-size: 8.8pt !important;
    line-height: 1.3 !important;
  }
  .ic-meta {
    padding: 6px 0 !important;
    margin: 0 0 6px !important;
  }
  .ic-party-strip {
    margin: 0 0 7px !important;
    padding: 6px 0 !important;
    line-height: 1.35 !important;
  }
  .cq-bar, .tq-label, .ic-box > h3 {
    font-size: 8.4pt !important;
    font-weight: 700 !important;
    letter-spacing: 0.04em !important;
    padding: 4.5px 9px !important;
    line-height: 1.28 !important;
  }
  .cq-bar, .ic-box > h3 {
    border-left: 3px solid var(--ic-navy) !important;
  }
  .tq-label {
    border-left: 0 !important;
  }
  .ic-box {
    border: 1px solid var(--ic-line) !important;
    border-radius: 3px !important;
    padding: 0 !important;
    margin-bottom: 0 !important;
    overflow: visible !important;
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
  }
  .ic-box > h3 {
    background: var(--ic-half) !important;
    color: #111111 !important;
    margin: 0 !important;
    border-bottom: 1px solid var(--ic-line) !important;
  }
  .ic-box-body {
    padding: 5.5px 9px !important;
    line-height: 1.38 !important;
  }
  .ic-box-body > :first-child { margin-top: 0 !important; }
  .ic-box-body > :last-child { margin-bottom: 0 !important; }
  .cq-sec {
    border: 1px solid var(--ic-line) !important;
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
  }
  .cq-body, .tq-value {
    padding: 5.5px 9px !important;
    line-height: 1.38 !important;
  }
  .cq-body > :first-child, .tq-value > :first-child { margin-top: 0 !important; }
  .cq-body > :last-child, .tq-value > :last-child { margin-bottom: 0 !important; }
  .cq-body p, .tq-value p, .ic-box-body p { margin: 0 0 4px !important; line-height: 1.38 !important; }
  .cq-body p:empty, .tq-value p:empty, .ic-box-body p:empty { display: none !important; margin: 0 !important; }
  .cq-body ul, .cq-body ol, .tq-value ul, .tq-value ol, .ic-box-body ul, .ic-box-body ol {
    margin: 3px 0 3px 16px !important;
    padding: 0 !important;
  }
  .cq-body li, .tq-value li, .ic-box-body li {
    margin-bottom: 3px !important;
    line-height: 1.38 !important;
  }
  .cq-body li:last-child, .tq-value li:last-child, .ic-box-body li:last-child {
    margin-bottom: 0 !important;
  }
  .cq-body ol > li, .tq-value ol > li, .ic-process-steps ol > li {
    border-left: 1.5px solid var(--ic-line) !important;
    padding: 2px 8px !important;
    margin-bottom: 3px !important;
  }
  .cq-h, .tq-h {
    font-size: 8.4pt !important;
    font-weight: 700 !important;
    letter-spacing: 0.03em !important;
    margin: 0 0 4px !important;
  }
  /* Commercial tables: clean proportional sizing so multi-column amounts never clip or collide */
  table.ic-table, table.tq-comm, table.cq-comm {
    width: 100% !important;
    max-width: 100% !important;
    border-collapse: collapse !important;
    table-layout: fixed !important;
    margin-top: 3px !important;
  }
  table.ic-table th, table.tq-comm th, table.cq-comm th {
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    font-size: 7.8pt !important;
    font-weight: 700 !important;
    line-height: 1.22 !important;
    letter-spacing: 0.02em !important;
    text-transform: uppercase !important;
    background: var(--ic-half) !important;
    color: #111111 !important;
    border: 1px solid var(--ic-line) !important;
    padding: 4.5px 5px !important;
    vertical-align: middle !important;
    overflow-wrap: normal !important;
    word-break: normal !important;
  }
  table.ic-table td, table.tq-comm td, table.cq-comm td {
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
    font-size: 8.4pt !important;
    line-height: 1.34 !important;
    letter-spacing: 0 !important;
    border: 1px solid var(--ic-line) !important;
    padding: 4.5px 5px !important;
    vertical-align: top !important;
    color: #111111 !important;
    overflow-wrap: break-word !important;
    word-break: normal !important;
  }
  table.ic-table th.num, table.ic-table td.num,
  table.tq-comm th.num, table.tq-comm td.num,
  table.cq-comm th.num, table.cq-comm td.num {
    text-align: center !important;
    white-space: nowrap !important;
  }
  table.ic-table th.amt, table.tq-comm th.amt, table.cq-comm th.amt {
    text-align: right !important;
    white-space: nowrap !important;
  }
  table.ic-table td.amt, table.tq-comm td.amt, table.cq-comm td.amt {
    text-align: right !important;
    white-space: nowrap !important;
    font-weight: 600 !important;
    font-variant-numeric: tabular-nums !important;
    font-size: 8.4pt !important;
    width: auto !important;
  }
  table.ic-table tr.ic-subtotal-row td,
  table.tq-comm tr.ic-subtotal-row td,
  table.cq-comm tr.ic-subtotal-row td {
    background: #fafbfc !important;
    font-weight: 700 !important;
  }
  table.ic-final-tbl {
    width: 100% !important;
    border-collapse: collapse !important;
    table-layout: fixed !important;
    margin-top: 5px !important;
  }
  table.ic-final-tbl td {
    border: 1px solid #4a5568 !important;
    background: var(--ic-half) !important;
    padding: 5.5px 8px !important;
    font-size: 9pt !important;
    font-weight: 700 !important;
    color: #111111 !important;
  }
  table.ic-final-tbl td.amt {
    text-align: right !important;
    white-space: nowrap !important;
    font-variant-numeric: tabular-nums !important;
  }
  .cq-close, .tq-close, .ic-sign { margin-top: 4px !important; }
  .cq-close p, .tq-close p, .ic-sign p { margin: 0 0 4px !important; line-height: 1.38 !important; }
  .cq-stamp, .tq-stamp { margin: 6px 0 3px !important; }
  .cq-stamp img, .tq-stamp img, .ic-sign img { max-height: 76px !important; max-width: 112px !important; margin-top: 0 !important; }
  .cq-sign, .tq-sign { margin-top: 3px !important; }
  .cq-sec, table.tq-grid, table.tq-grid > tbody > tr, .ic-box, .ic-keep,
  .cq-close, .tq-close, .ic-sign {
    page-break-inside: avoid !important;
    break-inside: avoid !important;
  }
  .cq-sec::before, .ic-box::before, .ic-keep::before,
  .cq-close::before, .tq-close::before, .ic-sign::before {
    content: none !important;
    display: none !important;
    height: 0 !important;
    margin: 0 !important;
  }
  .cq-sec, .ic-box, table.tq-grid, .ic-keep, .ic-print-body {
    width: 100%;
    box-sizing: border-box;
  }
  .ic-print-body { padding-left: 12mm !important; padding-right: 12mm !important; }
  table.tq-comm tr, table.cq-comm tr, table.ic-table tr, table.ic-bank-tbl tr,
  table.cq-bank tr, table.tq-bank tr, table.ic-final-tbl tr {
    page-break-inside: avoid !important;
    break-inside: avoid !important;
  }
  .tq-label { width: 22% !important; }
  .tq-value { width: 78% !important; }
  .ic-print-header, .ic-print-header .ic-mast-details, .ic-print-footer, .ic-print-footer-tag {
    font-family: 'Figtree', Arial, Helvetica, sans-serif !important;
  }
  .ic-print-header .ic-mast-details,
  .ic-print-header .ic-mast-details div {
    font-size: 7.9pt !important;
    letter-spacing: 0 !important;
    line-height: 1.32 !important;
    font-weight: 400 !important;
    white-space: normal !important;
    overflow: visible !important;
  }
  .ic-print-header .ic-mast-details .ic-mast-legal,
  .ic-print-header .ic-mast-details .ic-mast-legal b {
    font-size: 10.5pt !important;
    font-weight: 700 !important;
    letter-spacing: 0 !important;
    color: #065175 !important;
  }
  .ic-print-footer-tag { font-size: 9pt !important; letter-spacing: 0.04em !important; }
  td.tq-label[colspan], td.tq-value[colspan] { width: auto !important; }
  .tq-value table, .cq-body table, .ic-box table {
    width: 100% !important;
    max-width: 100% !important;
  }
"""

# Final presentation layer for the three quotation formats. Loaded last and scoped
# to the quotation page frame, so no other print format is affected.
QUOTE_PREMIUM_CSS = """
  table.ic-page-frame {
    --ic-line: #CBD3DA;
    --ic-line-soft: #E2E7EB;
    --ic-half: #F2F5F7;
    --ic-label: #5B6672;
  }
  /* Bold or styled words inside a cell take the cell's own size, so a bold total
     sits on the same line as the price beside it. */
  table.ic-page-frame td b, table.ic-page-frame td strong, table.ic-page-frame td em,
  table.ic-page-frame td i, table.ic-page-frame td u, table.ic-page-frame td span,
  table.ic-page-frame td a, table.ic-page-frame th b, table.ic-page-frame th span,
  table.ic-page-frame li b, table.ic-page-frame li strong, table.ic-page-frame li span,
  table.ic-page-frame p b, table.ic-page-frame p strong, table.ic-page-frame p span {
    font-size: inherit !important;
    line-height: inherit !important;
  }

  /* Title band: document title on the left, reference details on the right */
  table.ic-page-frame .ic-qhead {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10mm;
    margin: 0 0 8px;
    padding: 0 0 8px;
    border-bottom: 1px solid var(--ic-line);
  }
  table.ic-page-frame .ic-qhead-title { flex: 1 1 auto; min-width: 0; padding-top: 1px; }
  table.ic-page-frame .ic-qhead .ic-doc-title,
  table.ic-page-frame .ic-qhead .tq-title,
  table.ic-page-frame .ic-qhead .cq-title {
    font-size: 19pt !important;
    font-weight: 700 !important;
    letter-spacing: 0.09em !important;
    line-height: 1.05 !important;
    margin: 0 !important;
    color: var(--ic-navy) !important;
  }
  table.ic-page-frame .ic-qhead-rule {
    width: 36px;
    height: 2.5px;
    margin: 6px 0 0;
    background: var(--ic-orange);
  }
  table.ic-page-frame .ic-qhead .cq-service {
    margin: 7px 0 0 !important;
    font-size: 10.2pt !important;
    font-weight: 600 !important;
    line-height: 1.3 !important;
    letter-spacing: 0 !important;
  }
  table.ic-page-frame table.ic-qmeta {
    flex: 0 0 auto;
    width: auto !important;
    border-collapse: collapse;
    table-layout: auto;
    margin: 0;
  }
  table.ic-page-frame table.ic-qmeta td {
    border: 0 !important;
    padding: 1.6px 0 !important;
    background: transparent !important;
    line-height: 1.3 !important;
    vertical-align: baseline;
    white-space: nowrap;
  }
  table.ic-page-frame table.ic-qmeta td.k {
    padding-right: 14px !important;
    font-size: 7.3pt !important;
    font-weight: 600 !important;
    letter-spacing: 0.07em !important;
    text-transform: uppercase;
    color: var(--ic-label) !important;
  }
  table.ic-page-frame table.ic-qmeta td.v {
    font-size: 9pt !important;
    font-weight: 600 !important;
    text-align: right;
    color: #111111 !important;
    font-variant-numeric: tabular-nums;
  }
  table.ic-page-frame .ic-qparty {
    margin: 0 0 9px;
    padding: 6.5px 11px 7px;
    background: var(--ic-half);
    border-left: 3px solid var(--ic-navy);
  }
  table.ic-page-frame .ic-qparty-k {
    font-size: 7.3pt !important;
    font-weight: 600 !important;
    letter-spacing: 0.07em !important;
    text-transform: uppercase;
    line-height: 1.3 !important;
    color: var(--ic-label) !important;
  }
  table.ic-page-frame .ic-qparty-v {
    margin-top: 1px;
    font-size: 10.6pt !important;
    font-weight: 700 !important;
    line-height: 1.28 !important;
    color: #111111 !important;
  }
  table.ic-page-frame .ic-qparty-sub {
    margin-top: 2px;
    font-size: 8.6pt !important;
    line-height: 1.35 !important;
    color: #3A4550 !important;
  }
  table.ic-page-frame p.ic-qlead { margin: 0 0 4px !important; line-height: 1.42 !important; }
  table.ic-page-frame p.ic-qlead:last-child { margin-bottom: 0 !important; }

  /* Section headings: one accent, one tint, on every format */
  table.ic-page-frame .cq-bar,
  table.ic-page-frame .ic-box > h3,
  table.ic-page-frame .tq-label {
    background: var(--ic-half) !important;
    color: var(--ic-navy) !important;
    letter-spacing: 0.07em !important;
    border-left: 3px solid var(--ic-navy) !important;
  }
  table.ic-page-frame .cq-bar,
  table.ic-page-frame .ic-box > h3 {
    padding: 5px 9px !important;
  }
  table.ic-page-frame .cq-h, table.ic-page-frame .tq-h {
    color: var(--ic-label) !important;
    font-size: 7.6pt !important;
    letter-spacing: 0.07em !important;
    margin: 1px 0 4px !important;
  }

  /* Lists: numbers and bullets hang cleanly, no rule down the side of each step */
  table.ic-page-frame .cq-body ol, table.ic-page-frame .tq-value ol, table.ic-page-frame .ic-box-body ol,
  table.ic-page-frame .cq-body ul, table.ic-page-frame .tq-value ul, table.ic-page-frame .ic-box-body ul {
    margin: 3px 0 3px 17px !important;
    padding: 0 !important;
  }
  table.ic-page-frame .cq-body ol > li, table.ic-page-frame .tq-value ol > li,
  table.ic-page-frame .ic-box-body ol > li, table.ic-page-frame .ic-process-steps ol > li {
    border-left: 0 !important;
    background: transparent !important;
    padding: 0 0 0 3px !important;
    margin-bottom: 3px !important;
    list-style-position: outside !important;
  }
  table.ic-page-frame .cq-body ul > li, table.ic-page-frame .tq-value ul > li,
  table.ic-page-frame .ic-box-body ul > li {
    padding-left: 2px !important;
  }
  table.ic-page-frame .cq-body li, table.ic-page-frame .tq-value li, table.ic-page-frame .ic-box-body li {
    margin-bottom: 3px !important;
    line-height: 1.4 !important;
  }
  table.ic-page-frame .cq-body li:last-child, table.ic-page-frame .tq-value li:last-child,
  table.ic-page-frame .ic-box-body li:last-child { margin-bottom: 0 !important; }
  table.ic-page-frame li::marker { color: var(--ic-navy); font-weight: 600; }

  /* Charge tables: brand header row, quiet grid, figures in a straight column */
  table.ic-page-frame table.ic-table th,
  table.ic-page-frame table.tq-comm th,
  table.ic-page-frame table.cq-comm th {
    background: var(--ic-navy) !important;
    color: #FFFFFF !important;
    border: 1px solid var(--ic-navy) !important;
    font-size: 7.4pt !important;
    font-weight: 600 !important;
    letter-spacing: 0.06em !important;
    padding: 5.5px 6px !important;
    text-align: left;
    vertical-align: middle !important;
  }
  table.ic-page-frame table.ic-table th.num,
  table.ic-page-frame table.tq-comm th.num,
  table.ic-page-frame table.cq-comm th.num,
  table.ic-page-frame table.ic-table th.amt,
  table.ic-page-frame table.tq-comm th.amt,
  table.ic-page-frame table.cq-comm th.amt {
    white-space: nowrap !important;
  }
  table.ic-page-frame table.ic-table th.num,
  table.ic-page-frame table.tq-comm th.num,
  table.ic-page-frame table.cq-comm th.num { text-align: center !important; color: #FFFFFF !important; }
  table.ic-page-frame table.ic-table th.amt,
  table.ic-page-frame table.tq-comm th.amt,
  table.ic-page-frame table.cq-comm th.amt { text-align: right !important; color: #FFFFFF !important; }
  table.ic-page-frame table.ic-table tbody tr:nth-child(even):not(.ic-subtotal-row) td,
  table.ic-page-frame table.tq-comm tbody tr:nth-child(even):not(.ic-subtotal-row) td,
  table.ic-page-frame table.cq-comm tbody tr:nth-child(even):not(.ic-subtotal-row) td {
    background: #F7F9FB !important;
  }
  table.ic-page-frame table.ic-table th:not(:last-child),
  table.ic-page-frame table.tq-comm th:not(:last-child),
  table.ic-page-frame table.cq-comm th:not(:last-child) {
    border-right-color: rgba(255, 255, 255, 0.28) !important;
  }
  table.ic-page-frame table.ic-table td,
  table.ic-page-frame table.tq-comm td,
  table.ic-page-frame table.cq-comm td {
    border: 1px solid var(--ic-line-soft) !important;
    border-bottom-color: var(--ic-line) !important;
    padding: 5px 6px !important;
    font-size: 8.5pt !important;
    line-height: 1.36 !important;
  }
  table.ic-page-frame table.ic-table tr > td:first-child,
  table.ic-page-frame table.tq-comm tr > td:first-child,
  table.ic-page-frame table.cq-comm tr > td:first-child { border-left-color: var(--ic-line) !important; }
  table.ic-page-frame table.ic-table tr > td:last-child,
  table.ic-page-frame table.tq-comm tr > td:last-child,
  table.ic-page-frame table.cq-comm tr > td:last-child { border-right-color: var(--ic-line) !important; }
  table.ic-page-frame table.ic-table td.num,
  table.ic-page-frame table.tq-comm td.num,
  table.ic-page-frame table.cq-comm td.num,
  table.ic-page-frame table.ic-table td.amt,
  table.ic-page-frame table.tq-comm td.amt,
  table.ic-page-frame table.cq-comm td.amt {
    vertical-align: middle !important;
    white-space: nowrap !important;
  }
  table.ic-page-frame table.ic-table td.amt,
  table.ic-page-frame table.tq-comm td.amt,
  table.ic-page-frame table.cq-comm td.amt {
    font-size: 8.5pt !important;
    font-weight: 500 !important;
    font-variant-numeric: tabular-nums lining-nums !important;
    text-align: right !important;
  }
  table.ic-page-frame tr.ic-subtotal-row td {
    vertical-align: middle !important;
    text-align: right !important;
  }
  table.ic-page-frame table.ic-table td.amt b,
  table.ic-page-frame table.tq-comm td.amt b,
  table.ic-page-frame table.cq-comm td.amt b { font-weight: 700 !important; }
  table.ic-page-frame table.ic-table tr.ic-subtotal-row td,
  table.ic-page-frame table.tq-comm tr.ic-subtotal-row td,
  table.ic-page-frame table.cq-comm tr.ic-subtotal-row td {
    background: var(--ic-half) !important;
    border-color: var(--ic-line) !important;
    font-weight: 700 !important;
    letter-spacing: 0.02em !important;
  }
  /* Grand total: the one figure a reader looks for */
  table.ic-page-frame table.ic-final-tbl { margin-top: 6px !important; }
  table.ic-page-frame table.ic-final-tbl td {
    background: var(--ic-navy) !important;
    color: #FFFFFF !important;
    border: 1px solid var(--ic-navy) !important;
    padding: 7px 9px !important;
    font-size: 9.2pt !important;
    font-weight: 600 !important;
    letter-spacing: 0.04em !important;
    line-height: 1.25 !important;
    vertical-align: middle !important;
  }
  table.ic-page-frame table.ic-final-tbl td.amt {
    font-size: 10.8pt !important;
    font-weight: 700 !important;
    letter-spacing: 0 !important;
  }
  table.ic-page-frame table.ic-final-tbl tr + tr td { border-top-color: rgba(255, 255, 255, 0.35) !important; }

  /* Bank details */
  table.ic-page-frame table.ic-bank-tbl td {
    border: 1px solid var(--ic-line-soft) !important;
    border-bottom-color: var(--ic-line) !important;
    padding: 4.5px 8px !important;
  }
  table.ic-page-frame table.ic-bank-tbl tr:first-child td { border-top-color: var(--ic-line) !important; }
  table.ic-page-frame table.ic-bank-tbl td.k {
    background: var(--ic-half) !important;
    border-left-color: var(--ic-line) !important;
    font-weight: 600 !important;
  }
  table.ic-page-frame table.ic-bank-tbl td:last-child { border-right-color: var(--ic-line) !important; }

  /* Closing and signature */
  table.ic-page-frame .cq-close, table.ic-page-frame .tq-close, table.ic-page-frame .ic-sign {
    margin-top: 5px !important;
    padding-top: 8px;
    border-top: 1px solid var(--ic-line);
  }
  table.ic-page-frame .cq-sign, table.ic-page-frame .tq-sign, table.ic-page-frame .ic-sign-for {
    margin-top: 3px !important;
    font-size: 9.4pt !important;
    font-weight: 700 !important;
    color: var(--ic-navy) !important;
  }

  /* A long charge table runs on to the next page row by row. The totals never
     start a page alone, and the box drawn round the table is dropped so no edge
     is left hanging open at the foot of the page. */
  table.ic-page-frame tr.ic-subtotal-row,
  table.ic-page-frame table.ic-final-tbl {
    page-break-before: avoid !important;
    break-before: avoid !important;
  }
  table.ic-page-frame > tbody > tr.ic-sec-allow-split table.tq-grid > tbody > tr > td.tq-value[colspan] {
    border: 0 !important;
    padding: 5px 0 0 !important;
  }
  /* The signature stays with the section before it instead of taking a page alone */
  table.ic-page-frame > tbody > tr.ic-sec-row.ic-sec-close {
    page-break-before: avoid !important;
    break-before: avoid !important;
  }
  .ic-print-header .ic-mast-legal,
  .ic-print-header .ic-mast-legal b,
  .ic-print-header .ic-mast-details .ic-mast-plain:not(.ic-mast-addr) {
    white-space: nowrap !important;
  }
  .ic-print-header .ic-mast-details {
    max-width: 116mm !important;
  }
"""

QUOTATION_HTML = """
""" + LETTERHEAD_CONTEXT_JINJA + """
{%- set stamp = quote_image_data_uri(s.stamp_image or '/assets/instacertify/images/instacertify_stamp.png') -%}
<style>
""" + IC_PRINT_TYPOGRAPHY_CSS + QUOTE_PAGE_CHROME_CSS + """
  .ic-quote { font-family: 'Figtree', Arial, Helvetica, sans-serif; color: var(--ic-ink); font-size: 10px; }
  .ic-masthead { margin-bottom:0; }
  .ic-accent { color: var(--ic-orange); }
  .ic-meta { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--ic-line); margin-bottom: 12px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:600; font-size:9.5pt; }
  .ic-box { border: 1px solid var(--ic-line); border-radius: 6px; padding: 10px 12px; margin-bottom: 8px; page-break-inside: avoid; break-inside: avoid-page; }
  .ic-box h3 { margin: 0 0 8px 0; color: var(--ic-navy); font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:600; font-size:13pt; border-bottom: 1px solid var(--ic-line); padding-bottom: 4px; }
  table.ic-table { width: 100%; border-collapse: collapse; margin-top: 6px; }
  table.ic-table th { background: var(--ic-half); color: var(--ic-ink); padding: 6px 8px; text-align: left; font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:600; font-size: 8.5pt; letter-spacing:0.06em; text-transform:uppercase; border-top:1px solid var(--ic-navy); }
  table.ic-table td { border-bottom: 1px solid var(--ic-line); padding: 6px 8px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:9.5pt; }
  .badge-pass { background: #fff3e8; color: var(--ic-orange); padding: 2px 6px; border-radius: 10px; font-size: 9px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:600; }
  .badge-rev { background: var(--ic-soft); color: var(--ic-navy); padding: 2px 6px; border-radius: 10px; font-size: 9px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:600; }
  .ic-footer { margin-top: 24px; padding-top: 12px; border-top: 1px solid #d9e6ee; overflow: auto; page-break-inside: avoid; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:8.5pt; }
  .ic-qr { float: right; margin: 0 0 8px 16px; text-align: center; }
  .ic-qr img { width: 72px; height: 72px; }
  .ic-qr .cap { font-size: 8px; color: #555; font-family:'Figtree', Arial, Helvetica, sans-serif; }
  .ic-sign { margin-top: 28px; page-break-inside: avoid; font-family:'Figtree', Arial, Helvetica, sans-serif; }
  .ic-footer-bar {
    background: transparent; color: var(--ic-muted); border-top: 1px solid var(--ic-navy); border-bottom: 1px solid var(--ic-orange);
    color:#fff; text-align:center; padding:5px 12px; margin-top:20px;
    font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:8.5pt; font-weight:400; letter-spacing:0.14em; text-transform:lowercase;
    border:none; line-height:1.2;
  }
  .ic-grand-total { font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:700; font-size:11pt; color:var(--ic-ink); }
""" + QUOTE_EVEN_TYPE_CSS + QUOTE_PREMIUM_CSS + """
</style>
""" + QUOTE_RUNNING_HEADER_HTML + QUOTE_RUNNING_FOOTER_HTML + """
<tr class="ic-sec-row"><td class="ic-print-main ic-quote">
{%- set _party = doc.customer_name or doc.party_name or '' -%}
  <div class="ic-qhead">
    <div class="ic-qhead-title">
      <div class="ic-doc-title">Quotation</div>
      <div class="ic-qhead-rule"></div>
    </div>
    <table class="ic-qmeta">
      <tr><td class="k">Quotation No.</td><td class="v">{{ doc.name }}</td></tr>
      <tr><td class="k">Revision</td><td class="v">{{ doc.ic_revision_number or 0 }}</td></tr>
      <tr><td class="k">Date</td><td class="v">{{ frappe.utils.formatdate(doc.transaction_date) }}</td></tr>
      {% if doc.ic_quotation_type %}<tr><td class="k">Type</td><td class="v">{{ doc.ic_quotation_type }}</td></tr>{% endif %}
      <tr><td class="k">Currency</td><td class="v">{{ doc.currency or 'INR' }}</td></tr>
      {% if doc.ic_workflow_status or doc.status %}<tr><td class="k">Status</td><td class="v">{{ doc.ic_workflow_status or doc.status }}</td></tr>{% endif %}
    </table>
  </div>
  {% if _party %}
  <div class="ic-qparty">
    <div class="ic-qparty-k">Prepared for</div>
    <div class="ic-qparty-v">{{ _party }}</div>
    {% if doc.address_display %}<div class="ic-qparty-sub">{{ doc.address_display }}</div>{% endif %}
  </div>
  {% endif %}
  <p class="ic-qlead">Dear {{ _party or 'Sir or Madam' }},</p>
  <p class="ic-qlead">Thank you for your enquiry. We are pleased to submit this quotation for your consideration. The particulars are set out below.</p>
</td></tr>
{% for _sk in quote_section_order(doc) %}
{% if _sk == 'about' and quote_section_on(doc, 'ic_show_about') and (doc.ic_service_name or doc.ic_scope_of_work or doc.ic_about_service or doc.ic_about_testing) %}
<tr class="ic-sec-row"><td class="ic-print-main ic-quote">
<div class="ic-box">
    <h3>Service Scope</h3>
    <div class="ic-box-body">
      {% if doc.ic_service_name %}<div><b>Service:</b> {{ doc.ic_service_name }}</div>{% endif %}
      {% if doc.ic_certification_type %}<div><b>Certification Type:</b> {{ doc.ic_certification_type }}</div>{% endif %}
      {% if doc.ic_applicable_standard %}<div><b>Standard:</b> {{ doc.ic_applicable_standard }}</div>{% endif %}
      {% if doc.ic_about_service or doc.ic_about_testing or doc.ic_scope_of_work %}
      <div style="margin-top:6px;">{{ doc.ic_about_service or doc.ic_about_testing or doc.ic_scope_of_work }}</div>
      {% endif %}
    </div>
  </div>
</td></tr>
{% endif %}
{% if _sk == 'timelines' and quote_section_on(doc, 'ic_show_timelines') and (doc.ic_timeline_details or doc.ic_estimated_timeline) %}
<tr class="ic-sec-row"><td class="ic-print-main ic-quote">
<div class="ic-box">
    <h3>Timeline</h3>
    <div class="ic-box-body">
      {% if doc.ic_timeline_details %}
        <div style="white-space:pre-wrap;">{{ quote_section_text(doc.ic_timeline_details, 'Timeline') }}</div>
      {% elif doc.ic_estimated_timeline %}
        <div style="white-space:pre-wrap;">{{ quote_section_text(doc.ic_estimated_timeline, 'Timeline') }}</div>
      {% endif %}
    </div>
  </div>
</td></tr>
{% endif %}
{% if _sk == 'deliverables' and quote_section_on(doc, 'ic_show_deliverables') and doc.ic_deliverables %}
<tr class="ic-sec-row"><td class="ic-print-main ic-quote">
<div class="ic-box">
    <h3>Deliverables</h3>
    <div class="ic-box-body">{{ doc.ic_deliverables }}</div>
  </div>
</td></tr>
{% endif %}
{% if _sk == 'commercials' and quote_section_on(doc, 'ic_show_commercials') and (doc.ic_test_items or doc.ic_cost_items) %}
{%- set _by = quote_totals_by_currency(doc) -%}
{% if doc.ic_test_items %}
<tr class="ic-sec-row{% if (doc.ic_test_items or [])|length > 5 %} ic-sec-allow-split{% endif %}"><td class="ic-print-main ic-quote">
<div class="ic-box">
    <h3>{{ doc.ic_label_commercials or 'Commercials' }}{% if doc.ic_cost_items %} — Testing Charges{% endif %}</h3>
    <div class="ic-box-body">
      {% if not doc.ic_cost_items %}<div class="cq-h">Testing Charges</div>{% endif %}
      <table class="ic-table">
        <colgroup>
          <col style="width:18%"><col style="width:14%"><col style="width:19%">
          <col style="width:10%"><col style="width:7%"><col style="width:16%"><col style="width:16%">
        </colgroup>
        <thead><tr>
          <th>Test Name</th><th>Standard</th><th>Description</th>
          <th class="num">Samples</th><th class="num">Cur</th>
          <th class="amt">Price</th><th class="amt">Total Price</th>
        </tr></thead>
        <tbody>
        {% for row in doc.ic_test_items %}
          {%- set units = row.number_of_samples or 1 -%}
          {%- set per = row.suggested_selling_price or row.per_unit_charges or (row.testing_charges / units if units and row.testing_charges else 0) -%}
          {%- set total = row.testing_charges or (per * units) -%}
          {%- set rcur = quote_line_currency(row, doc) -%}
          <tr>
            <td>{{ row.test_name or '' }}</td>
            <td>{{ row.applicable_standard or '' }}</td>
            <td>{{ row.description or '' }}</td>
            <td class="num">{{ units }}</td>
            <td class="num">{{ rcur }}</td>
            <td class="amt">{{ quote_money(per, rcur) }}</td>
            <td class="amt"><b>{{ quote_money(total, rcur) }}</b></td>
          </tr>
        {% endfor %}
        {% for t in _by %}
          {% if t.testing and quote_totals_on(doc) %}
          <tr class="ic-subtotal-row">
            <td colspan="6" style="text-align:right;">Testing Total{% if _by|length > 1 %} ({{ t.currency }}){% endif %}</td>
            <td class="amt"><b>{{ quote_money(t.testing, t.currency) }}</b></td>
          </tr>
          {% endif %}
        {% endfor %}
        </tbody>
      </table>
      {% if not doc.ic_cost_items and quote_totals_on(doc) %}
      <table class="ic-final-tbl">
        <colgroup><col style="width:74%"><col style="width:26%"></colgroup>
        <tbody>
        {% if _by|length <= 1 %}
          {%- set _one = _by[0] if _by else {'currency': doc.currency or 'INR', 'total': 0} -%}
          <tr>
            <td style="text-align:right;">Final Costing</td>
            <td class="amt">{{ quote_money(_one.total, _one.currency) }}</td>
          </tr>
        {% else %}
          {% for t in _by %}
          <tr>
            <td style="text-align:right;">Final Costing ({{ t.currency }})</td>
            <td class="amt">{{ quote_money(t.total, t.currency) }}</td>
          </tr>
          {% endfor %}
        {% endif %}
        </tbody>
      </table>
      {% endif %}
    </div>
  </div>
</td></tr>
{% endif %}
{% if doc.ic_cost_items %}
<tr class="ic-sec-row{% if (doc.ic_cost_items or [])|length > 5 %} ic-sec-allow-split{% endif %}"><td class="ic-print-main ic-quote">
<div class="ic-box">
    <h3>{{ doc.ic_label_commercials or 'Commercials' }}{% if doc.ic_test_items %} — Other Charges{% endif %}</h3>
    <div class="ic-box-body">
      {% if not doc.ic_test_items %}<div class="cq-h">Commercials / Other Charges</div>{% endif %}
      <table class="ic-table">
        <colgroup>
          <col style="width:6%"><col style="width:24%"><col style="width:20%">
          <col style="width:7%"><col style="width:16%"><col style="width:10%"><col style="width:17%">
        </colgroup>
        <thead><tr>
          <th class="num">#</th><th>Particulars</th><th>Description</th>
          <th class="num">Cur</th><th class="amt">Unit Price</th>
          <th class="num">Units</th><th class="amt">Total Charges</th>
        </tr></thead>
        <tbody>
        {% for row in doc.ic_cost_items %}
          {%- set units = row.qty or 1 -%}
          {%- set rcur = quote_line_currency(row, doc) -%}
          <tr>
            <td class="num">{{ quote_cost_line_ref(row, loop.index) }}</td>
            <td>{{ row.particulars or row.cost_component }}</td>
            <td>{{ row.description or '' }}</td>
            <td class="num">{% if row.charges_display %}—{% else %}{{ rcur }}{% endif %}</td>
            <td class="amt">{{ quote_cost_charge_display(row, doc, 'unit') }}</td>
            <td class="num">{% if row.charges_display %}—{% else %}{{ units }}{% endif %}</td>
            <td class="amt"><b>{{ quote_cost_charge_display(row, doc, 'total') }}</b>{% if row.exclude_from_total and quote_totals_on(doc) %} <span style="color:#667;">*</span>{% endif %}</td>
          </tr>
        {% endfor %}
        {% for t in _by %}
          {% if t.cost and quote_totals_on(doc) %}
          <tr class="ic-subtotal-row">
            <td colspan="6" style="text-align:right;">Consulting / Other Total{% if _by|length > 1 %} ({{ t.currency }}){% endif %}</td>
            <td class="amt"><b>{{ quote_money(t.cost, t.currency) }}</b></td>
          </tr>
          {% endif %}
        {% endfor %}
        </tbody>
      </table>
      {% if quote_totals_on(doc) %}
      <table class="ic-final-tbl">
        <colgroup><col style="width:74%"><col style="width:26%"></colgroup>
        <tbody>
        {% if _by|length <= 1 %}
          {%- set _one = _by[0] if _by else {'currency': doc.currency or 'INR', 'total': 0} -%}
          <tr>
            <td style="text-align:right;">Final Costing{% if doc.ic_test_items %} (Testing + Other){% endif %}</td>
            <td class="amt">{{ quote_money(_one.total, _one.currency) }}</td>
          </tr>
        {% else %}
          {% for t in _by %}
          <tr>
            <td style="text-align:right;">Final Costing ({{ t.currency }})</td>
            <td class="amt">{{ quote_money(t.total, t.currency) }}</td>
          </tr>
          {% endfor %}
        {% endif %}
        </tbody>
      </table>
      {% endif %}
    </div>
  </div>
</td></tr>
{% endif %}
{% endif %}
{% if _sk == 'terms' and quote_section_on(doc, 'ic_show_terms') and (doc.ic_terms_and_conditions or doc.terms) %}
<tr class="ic-sec-row"><td class="ic-print-main ic-quote">
<div class="ic-box ic-terms">
    <h3>{{ doc.ic_label_terms or 'Terms and Conditions' }}</h3>
    <div class="ic-box-body">{{ doc.ic_terms_and_conditions or doc.terms or '' }}</div>
  </div>
</td></tr>
{% endif %}
{% if _sk == 'validity' and quote_section_on(doc, 'ic_show_validity') %}
<tr class="ic-sec-row"><td class="ic-print-main ic-quote">
<div class="ic-box">
    <h3>Validity</h3>
    <div class="ic-box-body">
      {% if doc.ic_validity_text %}{{ doc.ic_validity_text | replace('\t', ' ') }}
      {% else %}<p>This quotation is valid for {{ doc.ic_validity_days or 90 }} days from the date of issuance unless otherwise specified.</p>{% endif %}
    </div>
  </div>
</td></tr>
{% endif %}
{% if _sk == 'payment_terms' and quote_section_on(doc, 'ic_show_payment_terms') %}
<tr class="ic-sec-row"><td class="ic-print-main ic-quote">
<div class="ic-box">
    <h3>Payment Terms</h3>
    <div class="ic-box-body">
      {% if doc.ic_payment_terms %}<div style="white-space:pre-wrap;">{{ quote_section_text(doc.ic_payment_terms, 'Payment Terms') }}</div>
      {% else %}<p>As agreed with Instacertify.</p>{% endif %}
""" + GST_PAYMENT_TERMS_NOTE_HTML + """
    </div>
  </div>
</td></tr>
{% endif %}
{% if _sk == 'banking' and quote_section_on(doc, 'ic_show_banking') %}
<tr class="ic-sec-row"><td class="ic-print-main ic-quote">
<div class="ic-box">
    <h3>Bank Details &amp; UPI Payment</h3>
    <div class="ic-box-body">
""" + BANK_UPI_PAYMENT_HTML + """
    </div>
  </div>
</td></tr>
{% endif %}
{% if _sk == 'force_majeure' and quote_section_on(doc, 'ic_show_force_majeure') %}
<tr class="ic-sec-row"><td class="ic-print-main ic-quote">
<div class="ic-box">
    <h3>{{ doc.ic_label_force_majeure or 'Force Majeure' }}</h3>
    <div class="ic-box-body">
      {% if doc.ic_force_majeure %}
        {{ doc.ic_force_majeure | replace('\t', ' ') }}
      {% else %}
        Instacertify Labs Pvt. Ltd. shall not be liable for any delay or failure in performing its obligations due to circumstances beyond its reasonable control, including but not limited to natural disasters, acts of government, regulatory changes, strikes, pandemics, war, civil unrest, transportation disruptions, laboratory delays, or certification authority actions. Any affected timelines shall be extended accordingly, and both parties shall make reasonable efforts to minimize the impact of such events.
      {% endif %}
    </div>
  </div>
</td></tr>
{% endif %}
{% endfor %}
{% if doc.items %}
<tr class="ic-sec-row"><td class="ic-print-main ic-quote">
<div class="ic-box">
    <h3>Line Items</h3>
    <div class="ic-box-body">
      <table class="ic-table">
        <colgroup><col style="width:50%"><col style="width:12%"><col style="width:19%"><col style="width:19%"></colgroup>
        <thead><tr><th>Item</th><th class="num">Qty</th><th class="amt">Rate</th><th class="amt">Amount</th></tr></thead>
        <tbody>
        {% for row in doc.items %}
          <tr>
            <td>{{ row.item_name or row.item_code }}</td>
            <td class="num">{{ row.qty }}</td>
            <td class="amt">{{ frappe.utils.fmt_money(row.rate, currency=doc.currency) }}</td>
            <td class="amt"><b>{{ frappe.utils.fmt_money(row.amount, currency=doc.currency) }}</b></td>
          </tr>
        {% endfor %}
        </tbody>
      </table>
    </div>
  </div>
</td></tr>
{% endif %}
<tr class="ic-sec-row ic-sec-close"><td class="ic-print-main ic-quote">
<div class="ic-sign">
    <p style="margin:0 0 6px;">We shall be pleased to proceed upon your written acceptance of this quotation. Should you require any clarification, we remain at your disposal.</p>
    <p style="margin:0 0 8px;">Yours faithfully,</p>
    {% if stamp %}<div style="margin:10px 0 6px;"><img src="{{ stamp }}" alt="Company Stamp" style="max-height:105px;max-width:135px;"/></div>{% endif %}
    <div class="ic-sign-for">For Instacertify Labs Private Limited</div>
    <div style="margin-top:10px;padding-top:6px;border-top:1px solid #d9e6ee;color:#6A727C;font-size:8.5pt;">Quotation {{ doc.name }} · Rev {{ doc.ic_revision_number or 0 }}</div>
  </div>
</td></tr>
""" + QUOTE_DOCUMENT_END_HTML + """
"""

INVOICE_HTML = """
""" + LETTERHEAD_CONTEXT_JINJA + """
<style>
""" + IC_PRINT_TYPOGRAPHY_CSS + """
  @page { size: A4; margin: 14mm 12mm 14mm 12mm; }
  .print-format { padding:0 !important; margin:0 !important; }
  .ic-inv { font-family: 'Figtree', Arial, Helvetica, sans-serif; font-size: 10px; color: var(--ic-ink); }
  .ic-lh { display:flex; justify-content:space-between; align-items:flex-start; gap:16px; padding-bottom:8px; border-bottom:1.5px solid var(--ic-orange); margin-bottom:12px; }
  .ic-lh-logo img { max-height:58px; max-width:320px; }
  .ic-lh-co { text-align:right; color:var(--ic-ink); font-size:10px; line-height:1.4; font-family:'Figtree', Arial, Helvetica, sans-serif; }
  .ic-lh-co .name { color:var(--ic-navy); font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:600; font-size:12.5px; text-transform:none; margin-bottom:2px; }
  table { width:100%; border-collapse: collapse; margin-top:12px; }
  th { background:var(--ic-navy); color:#fff; padding:6px; text-align:left; font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:600; font-size:9.5pt; }
  td { border-bottom:1px solid #e5eef3; padding:6px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:9.5pt; }
  .qr { text-align:right; margin-top:20px; }
  .qr img { width:72px; height:72px; }
  .ic-footer-bar {
    background: transparent; color: var(--ic-muted); border-top: 1px solid var(--ic-navy); border-bottom: 1px solid var(--ic-orange);
    color:#fff; text-align:center; padding:5px 12px; margin-top:20px;
    font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:8.5pt; font-weight:400; letter-spacing:0.14em; text-transform:lowercase;
    border:none; line-height:1.2;
  }
</style>
""" + LETTERHEAD_BLOCK_HTML + """
<div class="ic-inv">
  <div class="ic-doc-title">Tax Invoice</div>
  <p class="ic-quote-no"><b>Invoice:</b> {{ doc.name }} &nbsp;|&nbsp; <b>Date:</b> {{ frappe.utils.formatdate(doc.posting_date) }}</p>
  <p><b>Customer:</b> {{ doc.customer_name }}</p>
  <table>
    <thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
    <tbody>
    {% for row in doc.items %}
      <tr>
        <td>{{ row.item_name }}</td>
        <td>{{ row.qty }}</td>
        <td>{{ frappe.utils.fmt_money(row.rate, currency=doc.currency) }}</td>
        <td>{{ frappe.utils.fmt_money(row.amount, currency=doc.currency) }}</td>
      </tr>
    {% endfor %}
    </tbody>
  </table>
  <p class="ic-grand-total" style="text-align:right; margin-top:12px;">Grand Total: {{ frappe.utils.fmt_money(doc.grand_total, currency=doc.currency) }}</p>
  <div class="ic-keep" style="margin-top:16px;padding:10px 12px;border:1px solid #d9e6ee;border-radius:6px;">
    <div style="font-weight:700;color:#065175;margin-bottom:8px;font-size:12px;">Bank Details &amp; UPI Payment</div>
""" + BANK_UPI_PAYMENT_HTML + """
  </div>
  <div class="qr">
    <img src="{{ get_qr_code_data_uri(frappe.utils.get_url() + '/ic-verify/Sales Invoice/' + doc.name) }}" alt="QR"/>
  </div>
  <div class="ic-footer-bar">Certification Made Simple</div>
</div>
"""

SAMPLE_HTML = """
""" + LETTERHEAD_CONTEXT_JINJA + """
{%- set trk = doc.tracking_number or doc.name -%}
{%- set qr_payload = trk + '\\n' + (frappe.utils.get_url()|string).rstrip('/') + '/ic-verify/sample/' + trk -%}
<style>
""" + IC_PRINT_TYPOGRAPHY_CSS + """
  @page { size: A4; margin: 12mm; }
  .print-format { padding:0 !important; margin:0 !important; }
  .ic { font-family: 'Figtree', Arial, Helvetica, sans-serif; font-size:11px; }
  .ic-lh { display:flex; justify-content:space-between; align-items:flex-start; gap:16px; padding-bottom:8px; border-bottom:1.5px solid #EC691F; margin-bottom:12px; }
  .ic-lh-logo img { max-height:48px; max-width:280px; }
  .ic-lh-co { text-align:right; color:#222; font-size:9.5px; line-height:1.35; }
  .ic-lh-co .name { color:#EC691F; font-weight:700; font-size:11px; text-transform:uppercase; }
  .qr-block { display:flex; align-items:center; gap:14px; margin-top:12px; }
  .qr-block img { width:90px; height:90px; image-rendering: pixelated; }
  .qr-block .trk { font-family: 'DejaVu Sans Mono', Consolas, monospace; font-size:14px; font-weight:700; color:#065175; letter-spacing:0.02em; }
  .ic-footer-bar {
    background: transparent; color: #6A727C; border-top: 1px solid #065175; border-bottom: 1px solid #EC691F;
    color:#fff; text-align:center; padding:5px 12px; margin-top:20px;
    font-size:10px; font-weight:500; letter-spacing:0.14em; text-transform:lowercase;
    border:none; line-height:1.2;
  }
</style>
<div class="ic">
""" + LETTERHEAD_BLOCK_HTML + """
  <h2 style="margin:0 0 10px; color:#065175;">Sample Tracking Label</h2>
  <p><b>Sample Tracking No:</b> <span style="font-family:monospace;font-size:13px;">{{ trk }}</span></p>
  <p><b>Customer:</b> {{ doc.customer }}</p>
  <p><b>Description:</b> {{ doc.sample_description }}</p>
  <p><b>Status:</b> {{ doc.status }}</p>
  <p><b>Qty:</b> {{ doc.quantity }} &nbsp; <b>Condition:</b> {{ doc.sample_condition or '' }}</p>
  <div class="qr-block">
    <img src="{{ get_qr_code_data_uri(qr_payload, 5, 1) }}" alt="QR {{ trk }}"/>
    <div>
      <div style="font-size:10px;color:#666;">Scan / Sample No.</div>
      <div class="trk">{{ trk }}</div>
    </div>
  </div>
  <div class="ic-footer-bar">Certification Made Simple</div>
</div>
"""

# 50mm × 25mm sample sticker: QR + tracking number + website line
SAMPLE_STICKER_50X25_HTML = """
{%- set trk = doc.tracking_number or doc.name -%}
{%- set qr_payload = trk + '\\n' + (frappe.utils.get_url()|string).rstrip('/') + '/ic-verify/sample/' + trk -%}
<style>
  @page {
    size: 50mm 25mm;
    margin: 0;
  }
  html, body {
    margin: 0 !important;
    padding: 0 !important;
    width: 50mm;
    height: 25mm;
    overflow: hidden;
    background: #fff;
  }
  .print-format, .print-format-gutter {
    padding: 0 !important;
    margin: 0 !important;
    background: #fff !important;
  }
  .sticker {
    box-sizing: border-box;
    width: 50mm;
    height: 25mm;
    padding: 1.2mm 1.4mm 1mm 1.4mm;
    display: flex;
    flex-direction: row;
    align-items: stretch;
    justify-content: flex-start;
    gap: 1.6mm;
    font-family: 'DejaVu Sans', Arial, Helvetica, sans-serif;
    color: #000;
    background: #fff;
    overflow: hidden;
  }
  .sticker img.qr {
    width: 18mm;
    height: 18mm;
    flex: 0 0 18mm;
    align-self: center;
    image-rendering: pixelated;
    image-rendering: crisp-edges;
  }
  .sticker .meta {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    gap: 0.6mm;
  }
  .sticker .lbl {
    font-size: 2.1mm;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #333;
    line-height: 1;
  }
  .sticker .trk {
    font-family: 'DejaVu Sans Mono', 'Courier New', monospace;
    font-size: 3.1mm;
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.01em;
    word-break: break-all;
    color: #000;
  }
  .sticker .info {
    margin-top: 0.4mm;
    font-size: 1.85mm;
    font-weight: 500;
    line-height: 1.25;
    color: #222;
  }
  .sticker .info b {
    font-weight: 700;
    letter-spacing: 0.01em;
  }
</style>
<div class="sticker">
  <img class="qr" src="{{ get_qr_code_data_uri(qr_payload, 6, 1) }}" alt="{{ trk }}"/>
  <div class="meta">
    <div class="lbl">Sample</div>
    <div class="trk">{{ trk }}</div>
    <div class="info">For more information visit<br><b>www.instacertify.com</b></div>
  </div>
</div>
"""

# Back-compat alias used by older references
SAMPLE_STICKER_8MM_HTML = SAMPLE_STICKER_50X25_HTML

TESTING_HTML = """
""" + LETTERHEAD_CONTEXT_JINJA + """
<style>
""" + IC_PRINT_TYPOGRAPHY_CSS + """
  @page { size: A4; margin: 12mm; }
  .print-format { padding:0 !important; margin:0 !important; }
  .ic { font-family: 'Figtree', Arial, Helvetica, sans-serif; font-size:11px; }
  .ic-lh { display:flex; justify-content:space-between; align-items:flex-start; gap:16px; padding-bottom:8px; border-bottom:1.5px solid #EC691F; margin-bottom:12px; }
  .ic-lh-logo img { max-height:48px; max-width:280px; }
  .ic-lh-co { text-align:right; color:#222; font-size:9.5px; line-height:1.35; }
  .ic-lh-co .name { color:#EC691F; font-weight:700; font-size:11px; text-transform:uppercase; }
  .ic-footer-bar {
    background: transparent; color: #6A727C; border-top: 1px solid #065175; border-bottom: 1px solid #EC691F;
    color:#fff; text-align:center; padding:5px 12px; margin-top:20px;
    font-size:10px; font-weight:500; letter-spacing:0.14em; text-transform:lowercase;
    border:none; line-height:1.2;
  }
</style>
<div class="ic">
""" + LETTERHEAD_BLOCK_HTML + """
  <h2 style="margin:0 0 10px; color:#065175;">Testing Request</h2>
  <p><b>{{ doc.name }}</b> — {{ doc.title }}</p>
  <p><b>Customer:</b> {{ doc.customer }} | <b>Project:</b> {{ doc.project or '' }}</p>
  <p><b>Product:</b> {{ doc.product }} | <b>Test:</b> {{ doc.test_name }}</p>
  <p><b>Standard:</b> {{ doc.applicable_standard or '' }}</p>
  <p><b>Laboratory:</b> {{ doc.laboratory or '' }} ({{ doc.laboratory_location or '' }})</p>
  <p><b>Samples:</b> {{ doc.number_of_samples }} | <b>Status:</b> {{ doc.status }}</p>
  <img style="width:72px;height:72px;" src="{{ get_qr_code_data_uri(frappe.utils.get_url() + '/ic-verify/IC Testing Request/' + doc.name) }}" alt="QR"/>
  <div class="ic-footer-bar">Certification Made Simple</div>
</div>
"""

JOINING_HTML = """
""" + LETTERHEAD_CONTEXT_JINJA + """
<style>
""" + IC_PRINT_TYPOGRAPHY_CSS + """
  @page { size: A4; margin: 12mm; }
  .print-format { padding:0 !important; margin:0 !important; }
  .ic { font-family: Georgia, 'Times New Roman', serif; font-size:12px; }
  .ic-lh { display:flex; justify-content:space-between; align-items:flex-start; gap:16px; padding-bottom:8px; border-bottom:3px solid #EC691F; margin-bottom:14px; }
  .ic-lh-logo img { max-height:52px; max-width:300px; }
  .ic-lh-co { text-align:right; font-family: 'Figtree', Arial, Helvetica, sans-serif; color:#222; font-size:10px; line-height:1.4; }
  .ic-lh-co .name { color:#EC691F; font-weight:700; font-size:12px; text-transform:uppercase; }
  .qr { text-align:right; }
  .qr img { width:72px; height:72px; }
  .ic-footer-bar {
    background: transparent; color: #6A727C; border-top: 1px solid #065175; border-bottom: 1px solid #EC691F;
    color:#fff; text-align:center; padding:5px 12px; margin-top:20px;
    font-size:10px; font-weight:500; letter-spacing:0.14em; text-transform:lowercase;
    border:none; line-height:1.2;
  }
</style>
<div class="ic">
""" + LETTERHEAD_BLOCK_HTML + """
  <h3 style="color:#065175;">Joining Letter</h3>
  <p>Date: {{ frappe.utils.formatdate(doc.joining_date) }}</p>
  <p>Dear <b>{{ doc.employee_name }}</b>,</p>
  {{ doc.letter_content or '<p>We are pleased to welcome you to Instacertify.</p>' }}
  <p>Designation: {{ doc.designation or '' }}<br/>Department: {{ doc.department or '' }}</p>
  <div class="qr">
    <img src="{{ get_qr_code_data_uri(frappe.utils.get_url() + '/ic-verify/IC Joining Letter/' + doc.name) }}" alt="QR"/>
    <div>Verification: {{ doc.verification_code or doc.name }}</div>
  </div>
  <p style="margin-top:28px;"><b>For Instacertify Labs Private Limited</b></p>
  <div class="ic-footer-bar">Certification Made Simple</div>
</div>
"""

# Matches uploaded Instacertify Labs testing quotation template (A4)
# Source: public/templates/testing_quotation_template.pdf
TESTING_QUOTATION_HTML = """
{%- macro inr(amount, cur=None) -%}
{{ quote_money(amount, cur or doc.currency or 'INR') }}
{%- endmacro -%}
""" + LETTERHEAD_CONTEXT_JINJA + """
{%- set stamp = quote_image_data_uri(s.stamp_image or '/assets/instacertify/images/instacertify_stamp.png') -%}
{%- set quote_no = doc.ic_quote_number or doc.name -%}
{%- set curr = doc.currency or 'INR' -%}
<style>
""" + IC_PRINT_TYPOGRAPHY_CSS + QUOTE_PAGE_CHROME_CSS + """
  .tq { font-family: 'Figtree', Arial, Helvetica, sans-serif; color:var(--ic-ink); font-size:10px; line-height:1.45; }
  .tq * { box-sizing: border-box; }
  .tq-meta { display:flex; justify-content:space-between; margin:0 0 8px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:9pt; font-weight:600; color:#111111; line-height:1.4; letter-spacing:0; word-spacing:0; }
  .tq-title { text-align:left; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:16pt; font-weight:700; margin:6px 0 8px; color:#111111; letter-spacing:0.04em; line-height:1.2; text-transform:uppercase; }
  table.tq-grid { width:100%; border-collapse:collapse; table-layout:fixed; margin-bottom:0; page-break-inside:avoid; break-inside:avoid-page; }
  table.tq-grid > tbody > tr { page-break-inside:avoid; break-inside:avoid-page; }
  table.tq-grid > tbody > tr > td { border:1px solid var(--ic-line); vertical-align:top; padding:0; }
  .tq-label { width:22%; background:var(--ic-half); font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:700; padding:6px 8px; color:#111111; font-size:8.5pt; letter-spacing:0.02em; text-transform:uppercase; border-left:1px solid var(--ic-line); line-height:1.35; }
  .tq-value { width:78%; padding:6px 8px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:10px; color:#111111; line-height:1.4; letter-spacing:0; word-spacing:0; }
  .tq-value ul { margin:8px 0 0 18px; padding:0; }
  .tq-value ol { margin:8px 0 0 18px; padding:0; }
  .tq-value li { margin-bottom:6px; color:#111111; line-height:1.6; }
  .tq-h { font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:700; font-size:10pt; color:#111111; margin:0 0 8px; letter-spacing:0.05em; text-transform:uppercase; }
  table.tq-comm { width:100%; border-collapse:collapse; margin-top:6px; }
  table.tq-comm th { background:var(--ic-half); color:#111111; border:1px solid var(--ic-line); padding:9px 6px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:8.5pt; text-align:center; font-weight:700; letter-spacing:0.04em; text-transform:uppercase; }
  table.tq-comm td { border:1px solid var(--ic-line); padding:9px 6px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:9.5pt; vertical-align:top; color:#111111; line-height:1.55; letter-spacing:0.02em; }
  table.tq-comm td.num, table.tq-comm th.num { text-align:center; }
  table.tq-comm td.amt { text-align:right; white-space:nowrap; font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:700; font-size:10pt; color:#111111; }
  .tq-note { margin-top:10px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:8.5pt; color:#111111; line-height:1.6; }
  table.tq-bank { width:100%; border-collapse:collapse; margin-top:8px; }
  table.tq-bank td { border:1px solid var(--ic-line); padding:9px 8px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:9.5pt; color:#111111; line-height:1.55; }
  table.tq-bank td.k { width:34%; background:var(--ic-half); font-weight:700; color:#111111; letter-spacing:0.04em; text-transform:uppercase; font-size:8.5pt; }
  .tq-close { margin-top:22px; page-break-inside:avoid; font-family:'Figtree', Arial, Helvetica, sans-serif; color:#111111; }
  .tq-close p { margin:6px 0; color:#111111; }
  .tq-stamp { margin-top:18px; margin-bottom:6px; }
  .tq-stamp img { max-height:110px; max-width:140px; }
  .tq-sign { margin-top:8px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:700; color:#111111; }
""" + QUOTE_EVEN_TYPE_CSS + QUOTE_PREMIUM_CSS + """
</style>
""" + QUOTE_RUNNING_HEADER_HTML + QUOTE_RUNNING_FOOTER_HTML + """
<tr class="ic-sec-row"><td class="ic-print-main tq">
{%- set _party = doc.customer_name or doc.party_name or '' -%}
{%- set _cur = doc.currency or 'INR' -%}
{%- set _sym = '₹' if _cur == 'INR' else ('$' if _cur == 'USD' else ('€' if _cur == 'EUR' else ('£' if _cur == 'GBP' else _cur))) -%}
  <div class="ic-qhead">
    <div class="ic-qhead-title">
      <div class="tq-title">Quotation</div>
      <div class="ic-qhead-rule"></div>
    </div>
    <table class="ic-qmeta">
      <tr><td class="k">Quotation No.</td><td class="v">{{ quote_no }}</td></tr>
      <tr><td class="k">Date</td><td class="v">{{ frappe.utils.formatdate(doc.transaction_date, 'dd-MM-yyyy') }}</td></tr>
      <tr><td class="k">Currency</td><td class="v">{{ _cur }}</td></tr>
    </table>
  </div>
  {% if _party %}
  <div class="ic-qparty">
    <div class="ic-qparty-k">Prepared for</div>
    <div class="ic-qparty-v">{{ _party }}</div>
  </div>
  {% endif %}
  <p class="ic-qlead">Dear {{ _party or 'Sir or Madam' }},</p>
  <p class="ic-qlead">Thank you for your enquiry. We are pleased to submit this quotation for your consideration. The scope, charges and terms are set out below.</p>
</td></tr>
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
    <tr>
      <td class="tq-label">{{ doc.ic_label_subject or 'Subject' }}</td>
      <td class="tq-value"><b>{{ doc.ic_subject or 'Testing' }}</b></td>
    </tr>
  </table></div>
</td></tr>
{% for _sk in quote_section_order(doc) %}
{% if _sk == 'about' and quote_section_on(doc, 'ic_show_about') %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_about_testing or 'ABOUT' }}</td>
            <td class="tq-value">
              {% if doc.ic_about_testing %}
                {{ doc.ic_about_testing }}
              {% else %}
                {{ doc.ic_scope_of_work or '' }}
              {% endif %}
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if _sk == 'applicable_standards' and quote_section_on(doc, 'ic_show_applicable_standards') %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_applicable_standards or 'Applicable Standards' }}</td>
            <td class="tq-value">
              {% if doc.ic_applicable_standards_text %}
                {{ doc.ic_applicable_standards_text }}
              {% else %}
                <div>The following standards are applicable for the proposed testing:</div>
                <ul>
                {% for row in doc.ic_test_items or [] %}
                  <li><b>{{ row.applicable_standard }}</b>{% if row.test_name %} – {{ row.test_name }}{% endif %}</li>
                {% endfor %}
                </ul>
              {% endif %}
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if _sk == 'validity' and quote_section_on(doc, 'ic_show_validity') %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_validity or 'Validity' }}</td>
            <td class="tq-value">
              {% if doc.ic_validity_text %}
                {{ doc.ic_validity_text | replace('\t', ' ') }}
              {% else %}
                <p>This quotation is valid for {{ doc.ic_validity_days or 90 }} days from the date of issuance unless otherwise specified.</p>
              {% endif %}
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if _sk == 'sample_required' and quote_section_on(doc, 'ic_show_sample_required') %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_samples_requirements or 'Samples Requirements' }}</td>
            <td class="tq-value">
              {%- set _manual = quote_section_text(doc.ic_sample_required, 'Sample Required') -%}
              {% if _manual %}
                <div style="white-space:pre-wrap;">{{ _manual }}</div>
              {% else %}
                {% for row in doc.ic_test_items or [] %}
                  {%- set _line = (row.sample_requirement or '')|trim -%}
                  {% if _line %}
                    <div style="margin-bottom:8px;">
                      {% if row.applicable_standard or row.test_name %}<b>{{ row.applicable_standard or row.test_name }}:</b> {% endif %}
                      {{ _line }}
                    </div>
                  {% endif %}
                {% endfor %}
              {% endif %}
              {% if doc.ic_samples_note %}
                {%- set _note = quote_section_text(doc.ic_samples_note, 'Note') -%}
                {% if _note %}<div class="tq-note"><b>Note:</b> {{ _note }}</div>{% endif %}
              {% endif %}
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if _sk == 'documents_required' and quote_section_on(doc, 'ic_show_documents_required') %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_documents_required or 'Documents Required' }}</td>
            <td class="tq-value">{{ doc.ic_documents_required or '' }}</td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if _sk == 'process' and quote_section_on(doc, 'ic_show_process') %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_process or 'Process' }}</td>
            <td class="tq-value">{{ doc.ic_process_steps or '' }}</td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if _sk == 'commercials' and quote_section_on(doc, 'ic_show_commercials') and (doc.ic_test_items or doc.ic_cost_items) %}
{%- set _by = quote_totals_by_currency(doc) -%}
{% if doc.ic_test_items %}
<tr class="ic-sec-row{% if (doc.ic_test_items or [])|length > 5 %} ic-sec-allow-split{% endif %}"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label" colspan="2">{{ doc.ic_label_commercials or 'Commercials' }}{% if doc.ic_cost_items %} — Testing Charges{% endif %}</td>
      </tr>
      <tr>
            <td class="tq-value" colspan="2">
              {% if not doc.ic_cost_items %}<div class="tq-h">Testing Charges</div>{% endif %}
              <table class="tq-comm">
                <colgroup>
                  <col style="width:7%"><col style="width:16%"><col style="width:13%">
                  <col style="width:14%"><col style="width:11%"><col style="width:6%">
                  <col style="width:16%"><col style="width:17%">
                </colgroup>
                <thead>
                  <tr>
                    <th class="num">S. No.</th>
                    <th>Test Name</th>
                    <th>Standard</th>
                    <th>Description</th>
                    <th class="num">Samples</th>
                    <th class="num">Cur</th>
                    <th class="amt">Price</th>
                    <th class="amt">Total Price</th>
                  </tr>
                </thead>
                <tbody>
                {% for row in doc.ic_test_items or [] %}
                  {%- set units = row.number_of_samples or 1 -%}
                  {%- set per = row.suggested_selling_price or row.per_unit_charges or (row.testing_charges / units if units and row.testing_charges else 0) -%}
                  {%- set total = row.testing_charges or (per * units) -%}
                  {%- set rcur = quote_line_currency(row, doc) -%}
                  <tr>
                    <td class="num">{{ loop.index }}</td>
                    <td>{{ row.test_name or '' }}</td>
                    <td>{{ row.applicable_standard or '' }}</td>
                    <td>{{ row.description or '' }}</td>
                    <td class="num">{{ units }}</td>
                    <td class="num">{{ rcur }}</td>
                    <td class="amt">{{ inr(per, rcur) }}</td>
                    <td class="amt"><b>{{ inr(total, rcur) }}</b></td>
                  </tr>
                {% endfor %}
                {% for t in _by %}
                  {% if t.testing and quote_totals_on(doc) %}
                  <tr class="ic-subtotal-row">
                    <td colspan="7" style="text-align:right;">Testing Total{% if _by|length > 1 %} ({{ t.currency }}){% endif %}</td>
                    <td class="amt"><b>{{ inr(t.testing, t.currency) }}</b></td>
                  </tr>
                  {% endif %}
                {% endfor %}
                </tbody>
              </table>
              {% if not doc.ic_cost_items and quote_totals_on(doc) %}
              <table class="ic-final-tbl">
                <colgroup><col style="width:74%"><col style="width:26%"></colgroup>
                <tbody>
                  {% if _by|length <= 1 %}
                  {%- set _one = _by[0] if _by else {'currency': doc.currency or 'INR', 'total': 0} -%}
                  <tr>
                    <td style="text-align:right;">Final Costing — Grand Total (Testing)</td>
                    <td class="amt">{{ inr(_one.total, _one.currency) }}</td>
                  </tr>
                  {% else %}
                  {% for t in _by %}
                  <tr>
                    <td style="text-align:right;">Final Costing ({{ t.currency }})</td>
                    <td class="amt">{{ inr(t.total, t.currency) }}</td>
                  </tr>
                  {% endfor %}
                  {% endif %}
                </tbody>
              </table>
              {% endif %}
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if doc.ic_cost_items %}
<tr class="ic-sec-row{% if (doc.ic_cost_items or [])|length > 5 %} ic-sec-allow-split{% endif %}"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label" colspan="2">{{ doc.ic_label_commercials or 'Commercials' }} — Other Charges</td>
      </tr>
      <tr>
            <td class="tq-value" colspan="2">
              <table class="tq-comm">
                <colgroup>
                  <col style="width:7%"><col style="width:24%"><col style="width:21%">
                  <col style="width:7%"><col style="width:15%"><col style="width:9%"><col style="width:17%">
                </colgroup>
                <thead>
                  <tr>
                    <th class="num">S. No.</th>
                    <th>Particulars</th>
                    <th>Description</th>
                    <th class="num">Cur</th>
                    <th class="amt">Unit Price</th>
                    <th class="num">Units</th>
                    <th class="amt">Total</th>
                  </tr>
                </thead>
                <tbody>
                {% for row in doc.ic_cost_items or [] %}
                  {%- set units = row.qty or 1 -%}
                  {%- set rcur = quote_line_currency(row, doc) -%}
                  <tr>
                    <td class="num">{{ quote_cost_line_ref(row, loop.index) }}</td>
                    <td>{{ row.particulars or row.cost_component or '' }}</td>
                    <td>{{ row.description or '' }}</td>
                    <td class="num">{% if row.charges_display %}—{% else %}{{ rcur }}{% endif %}</td>
                    <td class="amt">{{ quote_cost_charge_display(row, doc, 'unit') }}</td>
                    <td class="num">{% if row.charges_display %}—{% else %}{{ units }}{% endif %}</td>
                    <td class="amt"><b>{{ quote_cost_charge_display(row, doc, 'total') }}</b>{% if row.exclude_from_total and quote_totals_on(doc) %} <span style="color:#555;">*</span>{% endif %}</td>
                  </tr>
                {% endfor %}
                {% for t in _by %}
                  {% if t.cost and quote_totals_on(doc) %}
                  <tr class="ic-subtotal-row">
                    <td colspan="6" style="text-align:right;">Consulting / Other Total{% if _by|length > 1 %} ({{ t.currency }}){% endif %}</td>
                    <td class="amt"><b>{{ inr(t.cost, t.currency) }}</b></td>
                  </tr>
                  {% endif %}
                {% endfor %}
                </tbody>
              </table>
              {% if quote_totals_on(doc) %}
              <table class="ic-final-tbl">
                <colgroup><col style="width:74%"><col style="width:26%"></colgroup>
                <tbody>
                  {% if _by|length <= 1 %}
                  {%- set _one = _by[0] if _by else {'currency': doc.currency or 'INR', 'total': 0} -%}
                  <tr>
                    <td style="text-align:right;">Final Costing — Grand Total ({% if doc.ic_test_items %}Testing + Other Charges{% else %}Other Charges{% endif %})</td>
                    <td class="amt">{{ inr(_one.total, _one.currency) }}</td>
                  </tr>
                  {% else %}
                  {% for t in _by %}
                  <tr>
                    <td style="text-align:right;">Final Costing ({{ t.currency }})</td>
                    <td class="amt">{{ inr(t.total, t.currency) }}</td>
                  </tr>
                  {% endfor %}
                  {% endif %}
                </tbody>
              </table>
              {% endif %}
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% endif %}
{% if _sk == 'deliverables' and quote_section_on(doc, 'ic_show_deliverables') %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_deliverable or 'Deliverable' }}</td>
            <td class="tq-value">
              {% if doc.ic_deliverables %}
                <div class="tq-policy">{{ doc.ic_deliverables | replace('\t', ' ') }}</div>
              {% else %}
                <ul>
                  <li><b>Test Report</b> covering the applicable standards and tests performed.</li>
                  <li><b>Test Results</b> with observations and measured parameters.</li>
                  <li><b>Certificate/Report of Compliance</b>, wherever applicable.</li>
                </ul>
              {% endif %}
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if _sk == 'timelines' and quote_section_on(doc, 'ic_show_timelines') %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_timeline or 'Timeline' }}</td>
            <td class="tq-value">
              {% if doc.ic_timeline_details %}
                <div style="white-space:pre-wrap;">{{ quote_section_text(doc.ic_timeline_details, 'Timeline') }}</div>
              {% elif doc.ic_estimated_timeline %}
                <div style="white-space:pre-wrap;">{{ quote_section_text(doc.ic_estimated_timeline, 'Timeline') }}</div>
              {% endif %}
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if _sk == 'payment_terms' and quote_section_on(doc, 'ic_show_payment_terms') %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_payment_term or 'Payment Term' }}</td>
            <td class="tq-value">
              {% if doc.ic_payment_terms %}
                <div style="white-space:pre-wrap;">{{ quote_section_text(doc.ic_payment_terms, 'Payment Terms') }}</div>
              {% else %}
                <ul>
                  <li><b>100% Advance Payment</b> is required to initiate the testing process.</li>
                  <li>Testing will commence upon receipt of the payment and sample.</li>
                  <li>Any additional testing or charges, if applicable, shall be communicated separately.</li>
                </ul>
              {% endif %}
      """ + GST_PAYMENT_TERMS_NOTE_HTML + """
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if _sk == 'sample_handling' and quote_section_on(doc, 'ic_show_sample_handling') %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_sample_handling or 'Sample handling & disposal policy' }}</td>
            <td class="tq-value">
              {% if doc.ic_sample_handling_policy %}
                {{ doc.ic_sample_handling_policy | replace('\t', ' ') }}
              {% else %}
                <ol>
                  <li>Samples may be subjected to destructive and/or non-destructive testing as required by the applicable standard or test protocol.</li>
                  <li>After completion of testing and receipt of the samples from the laboratory, Instacertify Labs Pvt. Ltd. shall retain the remaining samples for a maximum period of <b>15 days</b>.</li>
                  <li>Clients wishing to recover their samples must arrange collection or request return shipment within the 15-day retention period.</li>
                  <li>All sample shipping, return shipping, handling, storage, customs duties, taxes, and related logistics costs shall be borne solely by the Client.</li>
                  <li>For samples returned within India through a reputed courier service arranged by Instacertify Labs Pvt. Ltd., return shipping charges shall be <b>₹450 per kg + applicable GST</b>.</li>
                  <li>For samples returned outside India, return shipping charges shall be <b>USD 90 per kg</b>, exclusive of customs duties, taxes, import/export charges, and other applicable logistics costs, which shall be borne by the Client.</li>
                  <li>Samples not claimed, or for which return arrangements are not confirmed within 15 days, shall be considered abandoned and may be disposed of at the sole discretion of Instacertify Labs Pvt. Ltd., without further notice or liability.</li>
                  <li>Instacertify Labs Pvt. Ltd. shall not be responsible for any loss, damage, delay, or deterioration of samples during transit through third-party courier or logistics providers.</li>
                </ol>
              {% endif %}
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if _sk == 'banking' and quote_section_on(doc, 'ic_show_banking') %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_banking or 'Our Banking Details' }}</td>
            <td class="tq-value">
      """ + BANK_UPI_PAYMENT_HTML + """
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if _sk == 'cancellation' and quote_section_on(doc, 'ic_show_cancellation') %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_cancellation or 'CANCELLATION AND REFUND POLICY' }}</td>
            <td class="tq-value">
              {% if doc.ic_cancellation_policy %}
                {{ doc.ic_cancellation_policy | replace('\t', ' ') }}
              {% else %}
                Testing fees are payable in advance and are non-refundable once samples have been submitted or testing has commenced. Government fees may be refunded only if they have not been deposited with the relevant authority. Consultancy fees are charged based on the work completed and are non-refundable once services have been rendered. Any eligible refund request must be submitted to Instacertify in writing within 7 working days of payment.
              {% endif %}
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if _sk == 'force_majeure' and quote_section_on(doc, 'ic_show_force_majeure') %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_force_majeure or 'FORCE MAJEURE' }}</td>
            <td class="tq-value">
              {% if doc.ic_force_majeure %}
                {{ doc.ic_force_majeure | replace('\t', ' ') }}
              {% else %}
                Instacertify Labs Pvt. Ltd. shall not be liable for any delay or failure in performing its obligations due to circumstances beyond its reasonable control, including but not limited to natural disasters, acts of government, regulatory changes, strikes, pandemics, war, civil unrest, transportation disruptions, laboratory delays, or certification authority actions. Any affected timelines shall be extended accordingly, and both parties shall make reasonable efforts to minimize the impact of such events
              {% endif %}
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if _sk == 'confidentiality' and quote_section_on(doc, 'ic_show_confidentiality') %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_confidentiality or 'CONFIDENTIALITY & DATA PROTECTION' }}</td>
            <td class="tq-value">
              {% if doc.ic_confidentiality %}
                {{ doc.ic_confidentiality | replace('\t', ' ') }}
              {% else %}
                Instacertify Labs Pvt. Ltd. shall maintain strict confidentiality of all documents, technical information, business data, and records shared by the Client. Such information will be used solely for the purpose of providing the agreed services and will not be disclosed to any third party except where required by law, regulatory authorities, laboratories, or certification bodies. Reasonable measures shall be implemented to ensure data security and protection
              {% endif %}
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% if _sk == 'terms' and quote_section_on(doc, 'ic_show_terms') and (doc.ic_terms_and_conditions or doc.terms) %}
<tr class="ic-sec-row"><td class="ic-print-main tq">
<div class="ic-keep"><table class="tq-grid">
      <tr>
            <td class="tq-label">{{ doc.ic_label_terms or 'Terms and Conditions' }}</td>
            <td class="tq-value">
              {% if doc.ic_terms_and_conditions %}
                {{ doc.ic_terms_and_conditions | replace('\t', ' ') }}
              {% elif doc.terms %}
                {{ doc.terms | replace('\t', ' ') }}
              {% endif %}
            </td>
          </tr>
    </table></div>
</td></tr>
{% endif %}
{% endfor %}
<tr class="ic-sec-row ic-sec-close"><td class="ic-print-main tq">
<div class="tq-close">
    <p>We shall be pleased to proceed upon your written acceptance of this quotation. Should you require any clarification, we remain at your disposal.</p>
    <p>Yours faithfully,</p>
    <div class="tq-stamp"><img src="{{ stamp }}" alt="Company Stamp"/></div>
    <div class="tq-sign">For Instacertify Labs Private Limited</div>
  </div>
</td></tr>
""" + QUOTE_DOCUMENT_END_HTML + """
"""


# Matches uploaded Instacertify Labs consulting quotation template (A4)
# Source: public/templates/consulting_quotation_template.pdf
CONSULTING_QUOTATION_HTML = """
{%- macro inr(amount, cur=None) -%}
{{ quote_money(amount, cur or doc.currency or 'INR') }}
{%- endmacro -%}
""" + LETTERHEAD_CONTEXT_JINJA + """
{%- set stamp = quote_image_data_uri(s.stamp_image or '/assets/instacertify/images/instacertify_stamp.png') -%}
{%- set quote_no = doc.ic_quote_number or doc.name -%}
<style>
""" + IC_PRINT_TYPOGRAPHY_CSS + QUOTE_PAGE_CHROME_CSS + """
  .cq { font-family: 'Figtree', Arial, Helvetica, sans-serif; color:var(--ic-ink); font-size:10px; line-height:1.5; }
  .cq * { box-sizing: border-box; }
  .cq-meta { display:flex; justify-content:space-between; margin:0 0 8px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:9pt; font-weight:600; color:#111111; line-height:1.4; letter-spacing:0; word-spacing:0; }
  .cq-title { text-align:left; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:16pt; font-weight:700; margin:6px 0 8px; color:#111111; letter-spacing:0.04em; line-height:1.2; text-transform:uppercase; }
  .cq-service { text-align:left; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:11pt; font-weight:600; margin:0 0 12px; color:#111111; line-height:1.45; letter-spacing:0.03em; }
  .cq-box { border:0; margin-bottom:0; }
  .cq-sec { border:1px solid var(--ic-line); border-top:0; page-break-inside:avoid; break-inside:avoid-page; }
  .cq-sec:first-child { border-top:1px solid var(--ic-line); }
  .cq-bar { background:var(--ic-half); font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:700; padding:6px 8px; border-bottom:1px solid var(--ic-line); border-left:1px solid var(--ic-line); font-size:8.5pt; text-transform:uppercase; letter-spacing:0.02em; color:#111111; line-height:1.35; }
  .cq-body { padding:6px 8px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:10px; color:#111111; line-height:1.4; letter-spacing:0; word-spacing:0; }
  .cq-body ul, .cq-body ol { margin:8px 0 0 18px; padding:0; }
  .cq-body li { margin-bottom:6px; color:#111111; line-height:1.6; }
  .cq-h { font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:700; font-size:10pt; color:#111111; margin:0 0 8px; letter-spacing:0.05em; text-transform:uppercase; }
  table.cq-comm { width:100%; border-collapse:collapse; margin-top:8px; }
  table.cq-comm th { background:var(--ic-half); color:#111111; border:1px solid var(--ic-line); padding:9px 8px; text-align:left; font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:700; font-size:8.5pt; letter-spacing:0.04em; text-transform:uppercase; }
  table.cq-comm td { border:1px solid var(--ic-line); padding:9px 8px; vertical-align:top; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:9.5pt; color:#111111; line-height:1.55; letter-spacing:0.02em; }
  table.cq-comm td.amt { text-align:right; white-space:nowrap; font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:700; font-size:10pt; color:#111111; width:32%; }
  table.cq-bank { width:100%; border-collapse:collapse; margin-top:8px; }
  table.cq-bank td { border:1px solid var(--ic-line); padding:9px 8px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-size:9.5pt; color:#111111; line-height:1.55; }
  table.cq-bank td.k { width:34%; background:var(--ic-half); font-weight:700; color:#111111; letter-spacing:0.04em; text-transform:uppercase; font-size:8.5pt; }
  .cq-close { margin-top:22px; page-break-inside:avoid; font-family:'Figtree', Arial, Helvetica, sans-serif; color:#111111; }
  .cq-stamp img { max-height:110px; max-width:140px; margin-top:16px; }
  .cq-sign { margin-top:8px; font-family:'Figtree', Arial, Helvetica, sans-serif; font-weight:700; color:#111111; }
""" + QUOTE_EVEN_TYPE_CSS + QUOTE_PREMIUM_CSS + """
</style>
""" + QUOTE_RUNNING_HEADER_HTML + QUOTE_RUNNING_FOOTER_HTML + """
<tr class="ic-sec-row"><td class="ic-print-main cq">
{%- set _party = doc.customer_name or doc.party_name or '' -%}
{%- set _cur = doc.currency or 'INR' -%}
{%- set _sym = '₹' if _cur == 'INR' else ('$' if _cur == 'USD' else ('€' if _cur == 'EUR' else ('£' if _cur == 'GBP' else _cur))) -%}
  <div class="ic-qhead">
    <div class="ic-qhead-title">
      <div class="cq-title">Quotation</div>
      <div class="ic-qhead-rule"></div>
      {% if doc.ic_service_name %}<div class="cq-service">{{ doc.ic_service_name }}</div>{% endif %}
    </div>
    <table class="ic-qmeta">
      <tr><td class="k">Quotation No.</td><td class="v">{{ quote_no }}</td></tr>
      <tr><td class="k">Date</td><td class="v">{{ frappe.utils.formatdate(doc.transaction_date, 'dd-MM-yyyy') }}</td></tr>
      <tr><td class="k">Currency</td><td class="v">{{ _cur }}</td></tr>
    </table>
  </div>
  {% if _party %}
  <div class="ic-qparty">
    <div class="ic-qparty-k">Prepared for</div>
    <div class="ic-qparty-v">{{ _party }}</div>
  </div>
  {% endif %}
  <p class="ic-qlead">Dear {{ _party or 'Sir or Madam' }},</p>
  <p class="ic-qlead">Thank you for your enquiry. We are pleased to submit this quotation for your consideration. The scope, charges and terms are set out below.</p>
</td></tr>
{% for _sk in quote_section_order(doc) %}
{% if _sk == 'about' and quote_section_on(doc, 'ic_show_about') and (doc.ic_about_service or doc.ic_scope_of_work) %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_about or 'About' }}</div>
      <div class="cq-body">
        {% if doc.ic_about_service %}{{ doc.ic_about_service }}{% endif %}
        {% if doc.ic_scope_of_work %}
          {% if doc.ic_about_service %}<div style="margin-top:10px;"></div>{% endif %}
          {{ doc.ic_scope_of_work }}
        {% endif %}
      </div>
    </div>
</td></tr>
{% endif %}
{% if _sk == 'applicable_standards' and quote_section_on(doc, 'ic_show_applicable_standards') and (doc.ic_standard_narrative or doc.ic_applicable_standard) %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_standard or 'Standard Applicable' }}</div>
      <div class="cq-body">
        {% if doc.ic_standard_narrative %}
          {{ doc.ic_standard_narrative }}
        {% else %}
          <p><b>Standard Applicable:</b> {{ doc.ic_applicable_standard or '' }}</p>
        {% endif %}
      </div>
    </div>
</td></tr>
{% endif %}
{% if _sk == 'process' and quote_section_on(doc, 'ic_show_process') and doc.ic_process_steps %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_process or 'Process' }}</div>
      <div class="cq-body">{{ doc.ic_process_steps }}</div>
    </div>
</td></tr>
{% endif %}
{% if _sk == 'validity' and quote_section_on(doc, 'ic_show_validity') and doc.ic_validity_text %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_validity or 'Validity' }}</div>
      <div class="cq-body">{{ doc.ic_validity_text }}</div>
    </div>
</td></tr>
{% endif %}
{% if _sk == 'commercials' and quote_section_on(doc, 'ic_show_commercials') and (doc.ic_test_items or doc.ic_cost_items or doc.ic_commercials_notes) %}
{%- set _by = quote_totals_by_currency(doc) -%}
{% if doc.ic_test_items %}
<tr class="ic-sec-row{% if (doc.ic_test_items or [])|length > 5 %} ic-sec-allow-split{% endif %}"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_commercials or 'Commercials' }}{% if doc.ic_cost_items %} — Testing Charges{% endif %}</div>
      <div class="cq-body">
        {% if doc.ic_applicable_standard %}
          <div style="margin-bottom:6px;"><b>Applicable Standard:</b> {{ doc.ic_applicable_standard }}</div>
        {% endif %}
        <div class="cq-h">Test Lines — Laboratory, Scope &amp; Charges</div>
        <table class="cq-comm">
          <colgroup>
            <col style="width:28%"><col style="width:21%"><col style="width:10%">
            <col style="width:7%"><col style="width:17%"><col style="width:17%">
          </colgroup>
          <thead><tr>
            <th>Test Name</th>
            <th>Standard</th>
            <th class="num">Samples</th>
            <th class="num">Cur</th>
            <th class="amt">Price</th>
            <th class="amt">Total</th>
          </tr></thead>
          <tbody>
          {% for row in doc.ic_test_items or [] %}
            {%- set units = row.number_of_samples or 1 -%}
            {%- set per = row.suggested_selling_price or row.per_unit_charges or (row.testing_charges / units if units and row.testing_charges else 0) -%}
            {%- set total = row.testing_charges or (per * units) -%}
            {%- set rcur = quote_line_currency(row, doc) -%}
            <tr>
              <td>{{ row.test_name or '' }}</td>
              <td>{{ row.applicable_standard or '' }}</td>
              <td class="num">{{ units }}</td>
              <td class="num">{{ rcur }}</td>
              <td class="amt">{{ inr(per, rcur) }}</td>
              <td class="amt"><b>{{ inr(total, rcur) }}</b></td>
            </tr>
          {% endfor %}
          {% for t in _by %}
            {% if t.testing and quote_totals_on(doc) %}
            <tr class="ic-subtotal-row">
              <td colspan="5" style="text-align:right;">Testing Total{% if _by|length > 1 %} ({{ t.currency }}){% endif %}</td>
              <td class="amt"><b>{{ inr(t.testing, t.currency) }}</b></td>
            </tr>
            {% endif %}
          {% endfor %}
          </tbody>
        </table>
        {% if not doc.ic_cost_items %}
        {% if quote_totals_on(doc) %}
        <table class="ic-final-tbl">
          <colgroup><col style="width:74%"><col style="width:26%"></colgroup>
          <tbody>
            {% if _by|length <= 1 %}
            {%- set _one = _by[0] if _by else {'currency': doc.currency or 'INR', 'total': 0} -%}
            <tr>
              <td style="text-align:right;">Final Costing</td>
              <td class="amt">{{ inr(_one.total, _one.currency) }}</td>
            </tr>
            {% else %}
            {% for t in _by %}
            <tr>
              <td style="text-align:right;">Final Costing ({{ t.currency }})</td>
              <td class="amt">{{ inr(t.total, t.currency) }}</td>
            </tr>
            {% endfor %}
            {% endif %}
          </tbody>
        </table>
        {% endif %}
        {% if doc.ic_commercials_notes %}
          <div style="margin-top:8px;">{{ doc.ic_commercials_notes }}</div>
        {% endif %}
        {% endif %}
      </div>
    </div>
</td></tr>
{% endif %}
{% if doc.ic_cost_items %}
<tr class="ic-sec-row{% if (doc.ic_cost_items or [])|length > 5 %} ic-sec-allow-split{% endif %}"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_commercials or 'Commercials' }}{% if doc.ic_test_items %} — Cost Breakdown{% endif %}</div>
      <div class="cq-body">
        {% if not doc.ic_test_items %}
        {% if doc.ic_applicable_standard %}
          <div style="margin-bottom:6px;"><b>Applicable Standard:</b> {{ doc.ic_applicable_standard }}</div>
        {% endif %}
        <div class="cq-h">Cost Breakdown</div>
        {% endif %}
        <table class="cq-comm">
          <colgroup>
            <col style="width:45%"><col style="width:8%"><col style="width:18%">
            <col style="width:11%"><col style="width:18%">
          </colgroup>
          <thead><tr>
            <th>{{ doc.ic_label_particulars_col or 'Particulars' }}</th>
            <th class="num">Cur</th>
            <th class="amt">Unit Price</th>
            <th class="num">Units</th>
            <th class="amt">{{ doc.ic_label_charges_col or 'Total Charges' }}</th>
          </tr></thead>
          <tbody>
          {% for row in doc.ic_cost_items or [] %}
            {%- set units = row.qty or 1 -%}
            {%- set rcur = quote_line_currency(row, doc) -%}
            <tr>
              <td>{% if row.line_label %}<b>{{ row.line_label }}.</b> {% endif %}{{ row.particulars or row.description or row.cost_component }}</td>
              <td class="num">{% if row.charges_display %}—{% else %}{{ rcur }}{% endif %}</td>
              <td class="amt">{{ quote_cost_charge_display(row, doc, 'unit') }}</td>
              <td class="num">{% if row.charges_display %}—{% else %}{{ units }}{% endif %}</td>
              <td class="amt"><b>{{ quote_cost_charge_display(row, doc, 'total') }}</b>{% if row.exclude_from_total and quote_totals_on(doc) %} <span style="color:#555;">*</span>{% endif %}</td>
            </tr>
          {% endfor %}
          {% for t in _by %}
            {% if t.cost and quote_totals_on(doc) %}
            <tr class="ic-subtotal-row">
              <td colspan="4" style="text-align:right;">Commercials Total{% if _by|length > 1 %} ({{ t.currency }}){% endif %}</td>
              <td class="amt"><b>{{ inr(t.cost, t.currency) }}</b></td>
            </tr>
            {% endif %}
          {% endfor %}
          </tbody>
        </table>
        {% if quote_totals_on(doc) %}
        <table class="ic-final-tbl">
          <colgroup><col style="width:74%"><col style="width:26%"></colgroup>
          <tbody>
            {% if _by|length <= 1 %}
            {%- set _one = _by[0] if _by else {'currency': doc.currency or 'INR', 'total': 0} -%}
            <tr>
              <td style="text-align:right;">Final Costing{% if doc.ic_test_items %} (Test Lines + Commercials){% endif %}</td>
              <td class="amt">{{ inr(_one.total, _one.currency) }}</td>
            </tr>
            {% else %}
            {% for t in _by %}
            <tr>
              <td style="text-align:right;">Final Costing ({{ t.currency }})</td>
              <td class="amt">{{ inr(t.total, t.currency) }}</td>
            </tr>
            {% endfor %}
            {% endif %}
          </tbody>
        </table>
        {% endif %}
        {% if doc.ic_commercials_notes %}
          <div style="margin-top:8px;">{{ doc.ic_commercials_notes }}</div>
        {% endif %}
      </div>
    </div>
</td></tr>
{% elif not doc.ic_test_items and doc.ic_commercials_notes %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_commercials or 'Commercials' }}</div>
      <div class="cq-body">{{ doc.ic_commercials_notes }}</div>
    </div>
</td></tr>
{% endif %}
{% endif %}
{% if _sk == 'payment_terms' and quote_section_on(doc, 'ic_show_payment_terms') %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_payment_terms or 'Payment Terms' }}</div>
      <div class="cq-body">
        {% if doc.ic_payment_terms %}<div style="white-space:pre-wrap;">{{ quote_section_text(doc.ic_payment_terms, 'Payment Terms') }}</div>
        {% else %}
          <ul>
            <li>Professional Consultancy Charges shall be payable upon confirmation of the project and commencement of consultancy services.</li>
            <li>Government Fees and Product Testing Charges shall be payable in advance.</li>
            {% if quote_section_on(doc, 'ic_show_validity') %}
            <li>This quotation is valid for {{ doc.ic_validity_days or 90 }} days from the date of issuance unless otherwise specified.</li>
            {% endif %}
          </ul>
        {% endif %}
""" + GST_PAYMENT_TERMS_NOTE_HTML + """
      </div>
    </div>
</td></tr>
{% endif %}
{% if _sk == 'timelines' and quote_section_on(doc, 'ic_show_timelines') and (doc.ic_timeline_details or doc.ic_estimated_timeline) %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_timelines or 'Timeline' }}</div>
      <div class="cq-body">
        {% if doc.ic_timeline_details %}{{ doc.ic_timeline_details }}
        {% elif doc.ic_estimated_timeline %}
          <p><b>Estimated Timeline:</b> {{ doc.ic_estimated_timeline }}</p>
        {% endif %}
      </div>
    </div>
</td></tr>
{% endif %}
{% if _sk == 'sample_required' and quote_section_on(doc, 'ic_show_sample_required') %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_sample_required or 'Sample Required' }}</div>
      <div class="cq-body">
        {% if doc.ic_sample_required %}{{ doc.ic_sample_required }}
        {% else %}
          <p>One (01) product sample with complete accessories, packaging, technical specifications, and user manual shall be required for testing at a BIS-recognized laboratory. Additional samples, if required, shall be provided by the applicant.</p>
        {% endif %}
      </div>
    </div>
</td></tr>
{% endif %}
{% if _sk == 'documents_required' and quote_section_on(doc, 'ic_show_documents_required') and doc.ic_documents_required %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_documents_required or 'Documents Required' }}</div>
      <div class="cq-body">{{ doc.ic_documents_required }}</div>
    </div>
</td></tr>
{% endif %}
{% if _sk == 'deliverables' and quote_section_on(doc, 'ic_show_deliverables') and doc.ic_deliverables %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_deliverable or 'Deliverables' }}</div>
      <div class="cq-body">{{ doc.ic_deliverables | replace('\t', ' ') }}</div>
    </div>
</td></tr>
{% endif %}
{% if _sk == 'banking' and quote_section_on(doc, 'ic_show_banking') %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_banking or 'Our Banking Details' }}</div>
      <div class="cq-body">
""" + BANK_UPI_PAYMENT_HTML + """
      </div>
    </div>
</td></tr>
{% endif %}
{% if _sk == 'cancellation' and quote_section_on(doc, 'ic_show_cancellation') %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_cancellation or 'Cancellation & Refund Policy' }}</div>
      <div class="cq-body">
        {% if doc.ic_cancellation_policy %}{{ doc.ic_cancellation_policy | replace('\t', ' ') }}
        {% else %}
          Testing fees are payable in advance and are non-refundable once samples have been submitted or testing has commenced. Government fees may be refunded only if they have not been deposited with the relevant authority. Consultancy fees are charged based on the work completed and are non-refundable once services have been rendered. Any eligible refund request must be submitted to Instacertify in writing within 7 working days of payment.
        {% endif %}
      </div>
    </div>
</td></tr>
{% endif %}
{% if _sk == 'force_majeure' and quote_section_on(doc, 'ic_show_force_majeure') %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_force_majeure or 'Force Majeure' }}</div>
      <div class="cq-body">
        {% if doc.ic_force_majeure %}{{ doc.ic_force_majeure | replace('\t', ' ') }}
        {% else %}
          Instacertify Labs Pvt. Ltd. shall not be liable for any delay or failure in performing its obligations due to circumstances beyond its reasonable control, including but not limited to natural disasters, acts of government, regulatory changes, strikes, pandemics, war, civil unrest, transportation disruptions, laboratory delays, or certification authority actions. Any affected timelines shall be extended accordingly, and both parties shall make reasonable efforts to minimize the impact of such events
        {% endif %}
      </div>
    </div>
</td></tr>
{% endif %}
{% if _sk == 'confidentiality' and quote_section_on(doc, 'ic_show_confidentiality') %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_confidentiality or 'Confidentiality & Data Protection' }}</div>
      <div class="cq-body">
        {% if doc.ic_confidentiality %}{{ doc.ic_confidentiality | replace('\t', ' ') }}
        {% else %}
          Instacertify Labs Pvt. Ltd. shall maintain strict confidentiality of all documents, technical information, business data, and records shared by the Client. Such information will be used solely for the purpose of providing the agreed services and will not be disclosed to any third party except where required by law, regulatory authorities, laboratories, or certification bodies. Reasonable measures shall be implemented to ensure data security and protection
        {% endif %}
      </div>
    </div>
</td></tr>
{% endif %}
{% if _sk == 'terms' and quote_section_on(doc, 'ic_show_terms') and (doc.ic_terms_and_conditions or doc.terms) %}
<tr class="ic-sec-row"><td class="ic-print-main cq">
<div class="cq-sec">
      <div class="cq-bar">{{ doc.ic_label_terms or 'Terms and Conditions' }}</div>
      <div class="cq-body">
        {% if doc.ic_terms_and_conditions %}{{ doc.ic_terms_and_conditions | replace('	', ' ') }}
        {% elif doc.terms %}{{ doc.terms | replace('	', ' ') }}
        {% endif %}
      </div>
    </div>
</td></tr>
{% endif %}
{% endfor %}
<tr class="ic-sec-row ic-sec-close"><td class="ic-print-main cq">
<div class="cq-close">
    <p>We shall be pleased to proceed upon your written acceptance of this quotation. Should you require any clarification, we remain at your disposal.</p>
    <p>Yours faithfully,</p>
    <div class="cq-stamp"><img src="{{ stamp }}" alt="Company Stamp"/></div>
    <div class="cq-sign">For Instacertify Labs Private Limited</div>
  </div>
</td></tr>
""" + QUOTE_DOCUMENT_END_HTML + """
"""


DOCUMENTS_COLLECTION_HTML = """
""" + LETTERHEAD_CONTEXT_JINJA + """
<style>
""" + IC_PRINT_TYPOGRAPHY_CSS + """
  @page { size: A4; margin: 12mm; }
  .print-format { padding: 0 !important; margin: 0 !important; }
  .ic-sheet { font-family: 'Figtree', Arial, Helvetica, sans-serif; color:#1a1a1a; font-size:11px; }
  .ic-lh { display:flex; justify-content:space-between; align-items:flex-start; gap:16px; padding-bottom:8px; border-bottom:1.5px solid #EC691F; margin-bottom:12px; }
  .ic-lh-logo img { max-height:58px; max-width:320px; }
  .ic-title { color:#065175; font-size:16px; font-weight:700; margin:8px 0 4px; }
  .ic-sub { color:#555; margin-bottom:12px; }
  .ic-box { border:1px solid #d9e6ee; border-radius:8px; padding:10px 12px; margin-bottom:8px; page-break-inside:avoid; break-inside:avoid-page; }
  .ic-box h3 { margin:0 0 8px; color:#065175; font-size:13px; border-bottom:1px solid #ecf3f7; padding-bottom:4px; }
  table.ic-table { width:100%; border-collapse:collapse; margin-top:6px; }
  table.ic-table th { background:#065175; color:#fff; padding:6px 8px; text-align:left; font-size:10px; }
  table.ic-table td { border-bottom:1px solid #e5eef3; padding:6px 8px; }
  .ic-meta { margin-bottom:10px; }
  .ic-footer-bar { background:transparent;color:#6A727C;border-top:1px solid #065175;border-bottom:1px solid #EC691F; color:#fff; text-align:center; padding:5px 12px; margin-top:20px; font-size:10px; letter-spacing:0.14em; }
</style>
<div class="ic-sheet">
""" + LETTERHEAD_BLOCK_HTML + """
  <div class="ic-title">Documents Collection Sheet</div>
  <div class="ic-sub">List of Documents + Data Collection Sheet</div>
  <div class="ic-meta">
    <b>Sheet:</b> {{ doc.name }} &nbsp;|&nbsp; <b>Title:</b> {{ doc.title }} &nbsp;|&nbsp; <b>Status:</b> {{ doc.status }}<br/>
    <b>Customer:</b> {{ doc.customer }} &nbsp;|&nbsp; <b>Project:</b> {{ doc.project or '—' }}
  </div>
  <div class="ic-box">
    <h3>1. List of Documents</h3>
    <table class="ic-table">
      <thead><tr><th>#</th><th>Document</th><th>Category</th><th>Mandatory</th><th>Status</th></tr></thead>
      <tbody>
      {% for row in doc.items %}
        <tr>
          <td>{{ row.idx }}</td>
          <td>{{ row.document_name }}</td>
          <td>{{ row.category or '' }}</td>
          <td>{{ 'Yes' if row.is_mandatory else 'No' }}</td>
          <td>{{ row.status }}</td>
        </tr>
      {% endfor %}
      </tbody>
    </table>
  </div>
  <div class="ic-box">
    <h3>2. Data Collection Sheet</h3>
    <table class="ic-table">
      <tbody>
        <tr><td><b>Company Legal Name</b></td><td>{{ doc.company_legal_name or '' }}</td></tr>
        <tr><td><b>GSTIN</b></td><td>{{ doc.gstin or '' }}</td></tr>
        {% if doc.include_company_address is none or doc.include_company_address %}
        <tr><td><b>Company Address</b></td><td>{{ doc.company_address or '' }}</td></tr>
        {% endif %}
        <tr><td><b>Contact Person</b></td><td>{{ doc.data_contact_person or '' }}</td></tr>
        <tr><td><b>Phone</b></td><td>{{ doc.data_contact_phone or '' }}</td></tr>
        <tr><td><b>Email</b></td><td>{{ doc.data_contact_email or '' }}</td></tr>
        {% if (doc.include_product_name is none or doc.include_product_name)
              or (doc.include_product_model is none or doc.include_product_model)
              or (doc.include_product_brand is none or doc.include_product_brand) %}
        <tr><td><b>Product</b></td><td>
          {%- if doc.include_product_name is none or doc.include_product_name -%}{{ doc.product_name or '' }}{%- endif -%}
          {%- if doc.include_product_model is none or doc.include_product_model -%}{% if doc.include_product_name is none or doc.include_product_name %} / {% endif %}{{ doc.product_model or '' }}{%- endif -%}
          {%- if doc.include_product_brand is none or doc.include_product_brand -%}{% if (doc.include_product_name is none or doc.include_product_name) or (doc.include_product_model is none or doc.include_product_model) %} / {% endif %}{{ doc.product_brand or '' }}{%- endif -%}
        </td></tr>
        {% endif %}
        {% if doc.include_data_collection_remarks is none or doc.include_data_collection_remarks %}
        <tr><td><b>Remarks</b></td><td>{{ doc.data_collection_remarks or '' }}</td></tr>
        {% endif %}
      </tbody>
    </table>
    {% if (doc.include_data_fields is none or doc.include_data_fields) and doc.data_fields %}
    <table class="ic-table" style="margin-top:10px;">
      <thead><tr><th>#</th><th>Field</th><th>Value</th><th>Mandatory</th></tr></thead>
      <tbody>
      {% for row in doc.data_fields %}
        <tr>
          <td>{{ row.idx }}</td>
          <td>{{ row.field_label }}</td>
          <td>{{ row.field_value or '' }}</td>
          <td>{{ 'Yes' if row.is_mandatory else 'No' }}</td>
        </tr>
      {% endfor %}
      </tbody>
    </table>
    {% endif %}
  </div>
  {% if doc.include_remarks is none or doc.include_remarks %}
  {% if doc.remarks %}
  <div class="ic-box">
    <h3>Notes</h3>
    <div>{{ doc.remarks }}</div>
  </div>
  {% endif %}
  {% endif %}
  <div class="ic-footer-bar">instacertify · documents collection sheet</div>
</div>
"""


TRF_HTML = """
""" + LETTERHEAD_CONTEXT_JINJA + """
{%- set qr_src = doc.sample_qr_code or '' -%}
{%- if not qr_src and doc.sample_tracking_number -%}
  {%- set qr_src = get_qr_code_data_uri((doc.sample_tracking_number or '') + '\n' + frappe.utils.get_url() + '/ic-verify/sample/' + (doc.sample_tracking_number or ''), 6, 1) -%}
{%- endif -%}
<style>
""" + IC_PRINT_TYPOGRAPHY_CSS + """
  @page { size: A4; margin: 12mm; }
  .print-format { padding: 0 !important; margin: 0 !important; }
  .ic-sheet { font-family: 'Figtree', Arial, Helvetica, sans-serif; color:#1a1a1a; font-size:11px; }
  .ic-lh { display:flex; justify-content:space-between; align-items:flex-start; gap:16px; padding-bottom:8px; border-bottom:1.5px solid #EC691F; margin-bottom:12px; }
  .ic-lh-logo img { max-height:58px; max-width:320px; }
  .ic-title { color:#065175; font-size:16px; font-weight:700; margin:8px 0 4px; }
  .ic-sub { color:#555; margin-bottom:12px; }
  .ic-box { border:1.5px solid #8eafc0; border-radius:8px; padding:10px 12px; margin-bottom:8px; page-break-inside:avoid; break-inside:avoid-page; }
  .ic-box h3 { margin:0 0 8px; color:#065175; font-size:13px; border-bottom:1px solid #ecf3f7; padding-bottom:4px; }
  table.ic-table { width:100%; border-collapse:collapse; margin-top:6px; }
  table.ic-table td, table.ic-table th { border:1px solid #8eafc0; padding:7px 8px; vertical-align:top; }
  table.ic-table td:first-child { width:34%; color:#065175; font-weight:600; background:#f5fafc; }
  .ic-meta { margin-bottom:10px; }
  .ic-qr-row { display:flex; gap:16px; align-items:center; }
  .ic-qr-row img { width:28mm; height:28mm; border:1px solid #cfd8dc; }
  .ic-footer-bar { background:transparent;color:#6A727C;border-top:1px solid #065175;border-bottom:1px solid #EC691F; color:#fff; text-align:center; padding:5px 12px; margin-top:20px; font-size:10px; letter-spacing:0.14em; }
</style>
<div class="ic-sheet">
""" + LETTERHEAD_BLOCK_HTML + """
  <div class="ic-title">Test Request Form (TRF)</div>
  <div class="ic-sub">Filled sheet for lab / records · match sample QR on intake</div>
  <div class="ic-meta">
    <b>TRF:</b> {{ doc.name }}
    {% if doc.testing_request %}
      &nbsp;|&nbsp; <b>Testing Request:</b>
      <a href="{{ frappe.utils.get_url('/app/ic-testing-request/' + doc.testing_request) }}">{{ doc.testing_request }}</a>
    {% endif %}
    {% if doc.share_url %}
      &nbsp;|&nbsp; <b>Form link:</b> <a href="{{ doc.share_url }}">{{ doc.share_url }}</a>
    {% endif %}
    {% if doc.project %}
      <br/><b>Project:</b> {{ doc.project }}
    {% endif %}
  </div>
  <div class="ic-box">
    <h3>Sample QR (same as product sample)</h3>
    <div class="ic-qr-row">
      {% if qr_src %}<img src="{{ qr_src }}" alt="Sample QR"/>{% endif %}
      <div>
        <div><b>Tracking #:</b> {{ doc.sample_tracking_number or '—' }}</div>
        <div><b>Sample:</b> {{ doc.sample_tracking or '—' }}</div>
        <div style="margin-top:4px;color:#555;">QR matches the sample sticker to avoid confusion.</div>
      </div>
    </div>
  </div>
  <div class="ic-box">
    <h3>Sample &amp; Brand</h3>
    <table class="ic-table">
      <tr><td>Sample Name</td><td>{{ doc.sample_name or '' }}</td></tr>
      <tr><td>Sample Quantity</td><td>{{ doc.sample_quantity or '' }}</td></tr>
      <tr><td>Brand Name</td><td>{{ doc.brand_name or '' }}</td></tr>
      <tr><td>Model No</td><td>{{ doc.model_no or '' }}</td></tr>
      <tr><td>Brand Logo</td><td>{% if doc.brand_logo %}<img src="{{ doc.brand_logo }}" style="max-height:28px;"/>{% else %}—{% endif %}</td></tr>
    </table>
  </div>
  <div class="ic-box">
    <h3>Product / Testing</h3>
    <table class="ic-table">
      <tr><td>Product Name</td><td>{{ doc.product_name or '' }}</td></tr>
      <tr><td>Rated Input / Specification</td><td>{{ doc.rated_input or '' }}</td></tr>
      <tr><td>Testing Requested</td><td>{{ doc.testing_requested or '' }}</td></tr>
      <tr><td>Standard Applicable</td><td>{{ doc.applicable_standard or '' }}</td></tr>
      <tr><td>Description</td><td>{{ doc.description or '' }}</td></tr>
      <tr><td>Other Remarks</td><td>{{ doc.other_remarks or '' }}</td></tr>
    </table>
  </div>
  <div class="ic-footer-bar">instacertify · test request form (TRF)</div>
</div>
"""


SAMPLE_DISPATCH_COLLECTION_HTML = """
""" + LETTERHEAD_CONTEXT_JINJA + """
<style>
""" + IC_PRINT_TYPOGRAPHY_CSS + """
  @page { size: A4; margin: 12mm; }
  .print-format { padding: 0 !important; margin: 0 !important; }
  .ic-sheet { font-family: 'Figtree', Arial, Helvetica, sans-serif; color:#1a1a1a; font-size:11px; }
  .ic-lh { display:flex; justify-content:space-between; align-items:flex-start; gap:16px; padding-bottom:8px; border-bottom:1.5px solid #EC691F; margin-bottom:12px; }
  .ic-lh-logo img { max-height:58px; max-width:320px; }
  .ic-title { color:#065175; font-size:16px; font-weight:700; margin:8px 0 4px; }
  .ic-sub { color:#555; margin-bottom:12px; }
  .ic-box { border:1px solid #d9e6ee; border-radius:8px; padding:10px 12px; margin-bottom:8px; page-break-inside:avoid; break-inside:avoid-page; }
  .ic-box h3 { margin:0 0 8px; color:#065175; font-size:13px; border-bottom:1px solid #ecf3f7; padding-bottom:4px; }
  table.ic-table { width:100%; border-collapse:collapse; margin-top:6px; }
  table.ic-table td { border-bottom:1px solid #e5eef3; padding:6px 8px; vertical-align:top; }
  table.ic-table td:first-child { width:32%; color:#065175; font-weight:600; }
  .ic-meta { margin-bottom:10px; }
  .ic-footer-bar { background:transparent;color:#6A727C;border-top:1px solid #065175;border-bottom:1px solid #EC691F; color:#fff; text-align:center; padding:5px 12px; margin-top:20px; font-size:10px; letter-spacing:0.14em; }
</style>
<div class="ic-sheet">
""" + LETTERHEAD_BLOCK_HTML + """
  <div class="ic-title">Sample Dispatch Data Collection Sheet</div>
  <div class="ic-sub">Customer courier / AWB / POD collection</div>
  <div class="ic-meta">
    <b>Sheet:</b> {{ doc.name }} &nbsp;|&nbsp; <b>Title:</b> {{ doc.title }} &nbsp;|&nbsp; <b>Status:</b> {{ doc.status }}<br/>
    <b>Customer:</b> {{ doc.customer }} &nbsp;|&nbsp; <b>Project:</b> {{ doc.project or '—' }}
  </div>
  <div class="ic-box">
    <h3>Contact</h3>
    <table class="ic-table">
      <tr><td>Contact Person</td><td>{{ doc.contact_person or '' }}</td></tr>
      <tr><td>Phone</td><td>{{ doc.contact_phone or '' }}</td></tr>
      <tr><td>Email</td><td>{{ doc.contact_email or '' }}</td></tr>
      <tr><td>Dispatch From Address</td><td>{{ doc.dispatch_from_address or '' }}</td></tr>
    </table>
  </div>
  <div class="ic-box">
    <h3>Sample Details</h3>
    <table class="ic-table">
      <tr><td>Description</td><td>{{ doc.sample_description or '' }}</td></tr>
      <tr><td>Quantity</td><td>{{ doc.sample_quantity or '' }}</td></tr>
      <tr><td>Condition</td><td>{{ doc.sample_condition or '' }}</td></tr>
      <tr><td>Packaging</td><td>{{ doc.packaging_details or '' }}</td></tr>
    </table>
  </div>
  <div class="ic-box">
    <h3>Courier / Dispatch</h3>
    <table class="ic-table">
      <tr><td>Courier</td><td>{{ doc.courier_name or '' }}</td></tr>
      <tr><td>Tracking / AWB</td><td>{{ doc.tracking_number or '' }}</td></tr>
      <tr><td>Dispatch Date</td><td>{{ doc.dispatch_date or '' }}</td></tr>
      <tr><td>Expected Delivery</td><td>{{ doc.expected_delivery or '' }}</td></tr>
      <tr><td>POD Attached</td><td>{{ 'Yes' if doc.pod_attachment else 'No' }}</td></tr>
      <tr><td>Customer Remarks</td><td>{{ doc.customer_remarks or '' }}</td></tr>
    </table>
  </div>
  <div class="ic-footer-bar">instacertify · sample dispatch data collection</div>
</div>
"""


def _ensure_aptos_fonts():
	"""Install Aptos Display / Aptos into the system font cache for Chrome PDF."""
	import os
	import shutil
	from pathlib import Path

	try:
		app_fonts = Path(frappe.get_app_path("instacertify")) / "public" / "fonts" / "aptos"
		if not app_fonts.is_dir():
			return
		dest = Path("/usr/local/share/fonts/aptos")
		try:
			dest.mkdir(parents=True, exist_ok=True)
		except PermissionError:
			dest = Path.home() / ".local" / "share" / "fonts" / "aptos"
			dest.mkdir(parents=True, exist_ok=True)
		copied = False
		for ttf in app_fonts.glob("*.ttf"):
			target = dest / ttf.name
			if not target.exists() or target.stat().st_size != ttf.stat().st_size:
				try:
					shutil.copy2(ttf, target)
					copied = True
				except Exception:
					pass
		if copied:
			os.system("fc-cache -f >/dev/null 2>&1")
	except Exception:
		frappe.log_error(frappe.get_traceback(), "Aptos font install")


def letterhead_html() -> str:
	"""The quotation letterhead, already filled from IC Settings.

	Same block on quotations, invoices, salary slips, offer letters,
	purchase orders, and any other print that does not draw it itself.
	"""
	try:
		s = frappe.get_cached_doc("IC Settings")
	except Exception:
		s = None
	logo = (
		(getattr(s, "header_image", None) if s else None)
		or (getattr(s, "logo", None) if s else None)
		or "/assets/instacertify/images/instacertify_logo_tagline_print.png"
	)
	from instacertify.utils.print_images import quote_image_data_uri

	logo = quote_image_data_uri(logo)
	legal = frappe.utils.escape_html(
		(getattr(s, "legal_name", None) if s else None) or "Instacertify Labs Private Limited"
	)
	address = (getattr(s, "address_line", None) if s else None) or (
		"PK 01 SECTOR 63A NOIDA, GAUTAM BUDDHA NAGAR, UTTAR PRADESH-201301, INDIA"
	)
	phone = frappe.utils.escape_html((getattr(s, "phone", None) if s else None) or "+91 9999118039")
	email = frappe.utils.escape_html((getattr(s, "email", None) if s else None) or "contact@instacertify.com")
	website = frappe.utils.escape_html((getattr(s, "website", None) if s else None) or "www.instacertify.com")
	cin = frappe.utils.escape_html((getattr(s, "cin", None) if s else None) or "U74999UP2022PTC170291")
	gstin = frappe.utils.escape_html((getattr(s, "gstin", None) if s else None) or "09AAGCI8396C1Z7")
	addr_html = frappe.utils.escape_html(address or "").replace("\n", "<br>")
	# Logo/words inset; brand rules full-bleed to A4 sheet edge.
	return f"""
<div class="ic-masthead ic-lh" style="width:100%;box-sizing:border-box;margin:0;padding:0;">
  <div class="ic-mast-pad" style="padding:8mm 12mm 6px;">
    <div class="ic-mast-row" style="display:flex;justify-content:space-between;align-items:flex-start;gap:24px;">
      <div class="ic-mast-logo" style="flex:0 0 auto;min-width:0;">
        <img src="{logo}" alt="Instacertify" style="max-height:58px;max-width:280px;display:block;"/>
      </div>
      <div class="ic-mast-details" style="flex:1 1 auto;max-width:64%;text-align:right;font-family:'Figtree', Arial, Helvetica, sans-serif;font-size:10px;line-height:1.45;letter-spacing:0;color:#111111;overflow:visible;white-space:normal;">
        <div class="ic-mast-legal" style="color:#111111;font-size:11.5px;font-weight:700;line-height:1.35;letter-spacing:0.01em;padding:1px 0 2px;margin-bottom:6px;"><b>{legal}</b></div>
        <div class="ic-mast-plain" style="font-weight:400;">{addr_html}</div>
        <div class="ic-mast-plain" style="font-weight:400;">CIN {cin}</div>
        <div class="ic-mast-plain" style="font-weight:400;margin-top:3px;">{phone}</div>
        <div class="ic-mast-plain" style="font-weight:400;">{email}</div>
        <div class="ic-mast-plain" style="font-weight:400;">{website}</div>
        <div class="ic-mast-plain" style="font-weight:400;">GSTIN {gstin}</div>
      </div>
    </div>
  </div>
  <div class="ic-bleed-rule ic-bleed-navy" style="height:3px;background:#065175;width:100%;margin:0;padding:0;border:0;"></div>
  <div class="ic-bleed-rule ic-bleed-orange" style="height:3px;background:#EC691F;width:100%;margin:0;padding:0;border:0;"></div>
</div>
"""


def letter_footer_html() -> str:
	"""Static Letter Head footer — dual-tone rule, then Certification Made Simple below."""
	return """
<div style="width:100%;box-sizing:border-box;margin:0;padding:0;">
  <div style="display:flex;width:100%;height:2.5px;margin:0;padding:0;">
    <div style="width:50%;height:2.5px;background:#065175;margin:0;padding:0;border:0;"></div>
    <div style="width:50%;height:2.5px;background:#EC691F;margin:0;padding:0;border:0;"></div>
  </div>
  <div style="box-sizing:border-box;min-height:0.7in;padding:5px 12mm 6px;text-align:center;font-family:'Figtree', Arial, Helvetica, sans-serif;font-weight:600;font-size:9pt;color:#111111;letter-spacing:0.08em;line-height:1.3;">
    Certification Made Simple
  </div>
</div>
"""


def _ensure_instacertify_letter_head():
	"""Create/update Letter Head so every print can use the quotation header/footer."""
	name = "Instacertify"
	content = letterhead_html()
	footer = letter_footer_html()
	try:
		if frappe.db.exists("Letter Head", name):
			doc = frappe.get_doc("Letter Head", name)
			doc.source = "HTML"
			doc.content = content
			if doc.meta.has_field("footer"):
				doc.footer = footer
			doc.disabled = 0
			doc.is_default = 1
			doc.save(ignore_permissions=True)
		else:
			payload = {
				"doctype": "Letter Head",
				"letter_head_name": name,
				"source": "HTML",
				"content": content,
				"disabled": 0,
				"is_default": 1,
			}
			# Footer field exists on standard Letter Head
			payload["footer"] = footer
			frappe.get_doc(payload).insert(ignore_permissions=True)
	except Exception:
		frappe.log_error(frappe.get_traceback(), "Instacertify Letter Head")

	# New purchase orders, invoices and offer letters pick this letterhead.
	try:
		if frappe.db.exists("DocType", "Company") and frappe.get_meta("Company").has_field("default_letter_head"):
			for company in frappe.get_all("Company", pluck="name"):
				current = frappe.db.get_value("Company", company, "default_letter_head")
				if current != name:
					frappe.db.set_value("Company", company, "default_letter_head", name, update_modified=False)
	except Exception:
		frappe.log_error(frappe.get_traceback(), "Company default letter head")
	try:
		if frappe.get_meta("Print Settings").has_field("with_letterhead"):
			frappe.db.set_single_value("Print Settings", "with_letterhead", 1)
	except Exception:
		pass


def ensure_print_formats():
	_ensure_aptos_fonts()
	_ensure_instacertify_letter_head()
	formats = [
		("Instacertify Quotation", "Quotation", QUOTATION_HTML),
		("Instacertify Consulting Quotation", "Quotation", CONSULTING_QUOTATION_HTML),
		("Instacertify Testing Quotation", "Quotation", TESTING_QUOTATION_HTML),
		("Instacertify Sales Invoice", "Sales Invoice", INVOICE_HTML),
		("Instacertify Sample Label", "IC Sample Tracking", SAMPLE_HTML),
		("Instacertify Sample Sticker 50x25mm", "IC Sample Tracking", SAMPLE_STICKER_50X25_HTML),
		("Instacertify Sample Sticker 8mm", "IC Sample Tracking", SAMPLE_STICKER_50X25_HTML),
		("Instacertify Testing Request", "IC Testing Request", TESTING_HTML),
		("Instacertify Joining Letter", "IC Joining Letter", JOINING_HTML),
		("Instacertify Documents Collection Sheet", "IC Document Request", DOCUMENTS_COLLECTION_HTML),
		("Instacertify Sample Dispatch Collection", "IC Sample Dispatch Collection", SAMPLE_DISPATCH_COLLECTION_HTML),
		("Instacertify Test Request Form", "IC Test Request Form", TRF_HTML),
	]
	for name, dt, html in formats:
		values = {
			"html": html,
			"module": "Instacertify",
			"standard": "No",
			"custom_format": 1,
			"print_format_type": "Jinja",
			"doc_type": dt,
			# Chrome avoids wkhtmltopdf HostNotFound on .localhost asset URLs
			"pdf_generator": "chrome",
		}
		try:
			if frappe.db.exists("Print Format", name):
				# pdf_generator field exists on Frappe 16 Print Format
				frappe.db.set_value("Print Format", name, values, update_modified=False)
			else:
				frappe.get_doc({"doctype": "Print Format", "name": name, **values}).insert(
					ignore_permissions=True
				)
		except Exception:
			frappe.log_error(frappe.get_traceback(), f"Print Format {name}")

	# Prefer Instacertify Quotation as the Quotation default print format
	_ensure_default_print_format("Quotation", "Instacertify Quotation")
	_ensure_default_print_format("Sales Invoice", "Instacertify Sales Invoice")
	_ensure_default_print_format("IC Sample Tracking", "Instacertify Sample Label")
	_ensure_default_print_format("IC Testing Request", "Instacertify Testing Request")
	_ensure_default_print_format("IC Joining Letter", "Instacertify Joining Letter")
	_ensure_default_print_format("IC Document Request", "Instacertify Documents Collection Sheet")
	_ensure_default_print_format("IC Sample Dispatch Collection", "Instacertify Sample Dispatch Collection")

	# Prefer Chrome system-wide when Print Settings supports it
	try:
		if frappe.get_meta("Print Settings").has_field("pdf_generator"):
			frappe.db.set_single_value("Print Settings", "pdf_generator", "chrome")
	except Exception:
		pass


def _ensure_default_print_format(doctype: str, print_format: str):
	"""Set DocType default_print_format via Property Setter when missing/outdated."""
	if not frappe.db.exists("Print Format", print_format):
		return
	ps_name = f"{doctype}-main-default_print_format"
	try:
		if frappe.db.exists("Property Setter", ps_name):
			frappe.db.set_value("Property Setter", ps_name, "value", print_format, update_modified=False)
		else:
			frappe.get_doc(
				{
					"doctype": "Property Setter",
					"doctype_or_field": "DocType",
					"doc_type": doctype,
					"property": "default_print_format",
					"property_type": "Data",
					"value": print_format,
					"name": ps_name,
				}
			).insert(ignore_permissions=True)
	except Exception:
		frappe.log_error(frappe.get_traceback(), f"Default print format {doctype}")