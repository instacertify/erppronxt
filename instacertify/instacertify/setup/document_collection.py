# Copyright (c) Instacertify
"""Ensure Document Collection Sheet templates have customisable rows + seed certification packs."""

from __future__ import annotations

import frappe

from instacertify.documents.format_fields import INCLUDE_FIELDNAMES


STANDARD_CERTIFICATION_TEMPLATES = [
	{
		"template_name": "BIS CRS Registration — Electronics & IT",
		"display_name": "BIS CRS Registration — Electronics & IT",
		"service_name": "BIS CRS (Compulsory Registration Scheme)",
		"category": "BIS / CRS",
		"notes": "Pre-formatted checklist for BIS CRS (IS 13252 / IS 616 / IS 16046 / IS 15885) factory & AIR documentation.",
		"include_sample_dispatch": 0,
		"items": [
			("Business License / Factory Registration Certificate", "English translation notarised if in a foreign language", 1, "Upload File", "Customer Documents"),
			("ISO 9001 Quality Management Certificate", "Valid factory ISO 9001 certificate covering product scope", 1, "Upload File", "Customer Documents"),
			("Trademark / Brand Registration Certificate", "Or Brand Authorization Letter from brand owner", 1, "Upload File", "Customer Documents"),
			("Authorized Indian Representative (AIR) Nomination Letter", "Form VI / AIR agreement on brand owner letterhead", 1, "Upload File", "Applications"),
			("AIR Company GST / Incorporation & Signatory ID", "GST certificate, PAN, and Aadhaar/Passport of AIR signatory", 1, "Upload File", "Customer Documents"),
			("Product Datasheet & User Manual", "Complete model list, electrical ratings, and specifications", 1, "Upload File", "Technical Documents"),
			("Critical Components List (CCL / CDF)", "Safety-critical components with ratings and approvals", 1, "Upload File", "Technical Documents"),
			("Circuit Diagram & PCB Layout", "Schematic diagram and block diagram for test lab reference", 1, "Upload File", "Technical Documents"),
			("Marking Label / Rating Plate Artwork", "Proposed label showing model, ratings, and BIS standard mark area", 1, "Upload File", "Technical Documents"),
			("Manufacturing Unit Name & Complete Address", "Exact factory legal name and full address as on Business License", 1, "Fill Field", "Customer Documents"),
			("Applicable IS Standard & Model Series", "e.g., IS 13252 (Part 1) — Lead model & series models", 1, "Fill Field", "Technical Documents"),
			("Authorized Signatory Name, Designation & Email", "Signatory signing BIS forms and undertakings", 1, "Fill Field", "Customer Documents"),
		],
	},
	{
		"template_name": "BIS ISI Mark — Domestic / FMCS Certification",
		"display_name": "BIS ISI Mark — Domestic / FMCS Certification",
		"service_name": "BIS ISI Mark (Scheme I / FMCS)",
		"category": "BIS / CRS",
		"notes": "Complete documentation pack for BIS ISI Domestic or Foreign Manufacturers Certification Scheme (FMCS) audit & licensing.",
		"include_sample_dispatch": 0,
		"items": [
			("Factory Registration / Incorporation & GST Certificate", "Proof of manufacturing establishment and address", 1, "Upload File", "Customer Documents"),
			("Factory Layout Plan & Process Flow Chart", "Floor plan showing production lines, storage, and in-house lab", 1, "Upload File", "Technical Documents"),
			("List of Manufacturing Machinery", "Equipment list with capacity and make", 1, "Upload File", "Technical Documents"),
			("List of In-House Testing Equipment & Calibration Certificates", "Valid NABL/traceable calibration certificates as per IS SIT", 1, "Upload File", "Technical Documents"),
			("Raw Material List & Quality Control Plan", "Approved raw material sources and incoming inspection records", 1, "Upload File", "Technical Documents"),
			("Trademark Registration / Brand Authorization", "Proof of ownership or authorization for applied brand", 1, "Upload File", "Customer Documents"),
			("AIR Nomination & Indemnity Bond (for FMCS)", "Required only for foreign manufacturing units", 0, "Upload File", "Applications"),
			("Quality Control In-Charge Qualification & Appointment", "Resume / certificate of QC head responsible for BIS compliance", 1, "Upload File", "Customer Documents"),
			("Applicable IS Standard & Product Varieties / Grades", "List all grades, sizes, classes, and types to be covered", 1, "Fill Field", "Technical Documents"),
			("Production Capacity & Shift Details", "Annual installed capacity and working days for inspection planning", 1, "Fill Field", "Customer Documents"),
		],
	},
	{
		"template_name": "TEC MTCTE Telecom Certification",
		"display_name": "TEC MTCTE Telecom Certification",
		"service_name": "TEC MTCTE Approval",
		"category": "TEC",
		"notes": "Essential Requirements (ER) documentation pack for Telecom Engineering Centre MTCTE registration.",
		"include_sample_dispatch": 0,
		"items": [
			("Company Incorporation / GST & MoA/AoA", "Indian entity or Authorized Indian Representative registration", 1, "Upload File", "Customer Documents"),
			("OEM Authorization Letter (for Foreign OEM)", "On OEM letterhead authorizing Indian entity for MTCTE portal", 1, "Upload File", "Applications"),
			("Board Resolution / Signatory Authorization", "Authorizing applicant signatory on MTCTE portal", 1, "Upload File", "Applications"),
			("Product Technical Datasheet & Interface Details", "All telecom/RF/LAN/power interfaces and operating bands", 1, "Upload File", "Technical Documents"),
			("Bill of Materials (BoM) & Hardware/Firmware Versions", "Model variants, hardware version, and software/firmware build", 1, "Upload File", "Technical Documents"),
			("Existing Safety / EMI-EMC / RF Test Reports (if any)", "ILAC / NABL / BIS accredited reports for exemption/reference", 0, "Upload File", "Test Reports"),
			("MTCTE Product Category & Applicable ER", "e.g., Router, IoT Gateway, Optical Fibre, Smart Watch", 1, "Fill Field", "Technical Documents"),
			("Associated Models & Family Declaration", "Lead model and associated models sharing same hardware platform", 1, "Fill Field", "Technical Documents"),
		],
	},
	{
		"template_name": "WPC ETA Wireless Approval",
		"display_name": "WPC ETA Wireless Approval",
		"service_name": "WPC Equipment Type Approval (ETA)",
		"category": "WPC",
		"notes": "Documentation checklist for WPC ETA self-declaration / approval for Bluetooth, Wi-Fi, Zigbee, RFID & SRD devices.",
		"include_sample_dispatch": 0,
		"items": [
			("RF Test Report (Accredited Lab — ISO/IEC 17025)", "RF report covering operating frequency, output power, and bandwidth", 1, "Upload File", "Test Reports"),
			("Lab Accreditation Certificate (ILAC / NABL)", "Valid ISO/IEC 17025 scope matching the RF test report", 1, "Upload File", "Test Reports"),
			("Product Technical Datasheet & RF Specifications", "Frequency band, modulation, antenna gain, and EIRP", 1, "Upload File", "Technical Documents"),
			("Authorization Letter on Company Letterhead", "Authorizing Instacertify / signatory to file Saral Sanchar ETA", 1, "Upload File", "Applications"),
			("Importer / Indian Company GST & IEC Certificate", "Required for Indian importer entity filing ETA", 1, "Upload File", "Customer Documents"),
			("Operating Frequency Band & Max Output Power", "e.g., 2.402–2.480 GHz (BLE/Wi-Fi), 5 GHz, 13.56 MHz", 1, "Fill Field", "Technical Documents"),
			("HSN Code & Product Category", "8-digit HSN code used for customs clearance", 1, "Fill Field", "Customer Documents"),
		],
	},
	{
		"template_name": "EPR Registration — E-Waste / Plastic / Battery",
		"display_name": "EPR Registration — E-Waste / Plastic / Battery",
		"service_name": "CPCB EPR Authorization",
		"category": "EPR",
		"notes": "Central Pollution Control Board (CPCB) EPR registration checklist for Producers, Importers & Brand Owners (PIBO).",
		"include_sample_dispatch": 0,
		"items": [
			("Company PAN, CIN / Incorporation & GST Certificate", "All active GST registrations for the entity", 1, "Upload File", "Customer Documents"),
			("Import Export Code (IEC)", "Required if registered as Importer", 1, "Upload File", "Customer Documents"),
			("Authorized Signatory PAN & Aadhaar", "Signatory for CPCB portal OTP & e-sign verification", 1, "Upload File", "Customer Documents"),
			("Covering Letter & Self-Declaration on Letterhead", "Signed by director / authorized signatory", 1, "Upload File", "Applications"),
			("Sales / Import Quantity Data (Last 2–5 Financial Years)", "Excel sheet of EEE / Plastic packaging / Battery quantities placed on market", 1, "Upload File", "Technical Documents"),
			("DIC / MSME / Factory Consent (CTO/CTE) — if Producer", "Applicable for domestic manufacturers", 0, "Upload File", "Customer Documents"),
			("EPR Category & PIBO Type", "Specify E-Waste / Plastic / Battery and Producer / Importer / Brand Owner", 1, "Fill Field", "Customer Documents"),
			("Product / Packaging Categories & Weights", "Brief list of EEE codes or Plastic Categories (I–IV)", 1, "Fill Field", "Technical Documents"),
		],
	},
	{
		"template_name": "LMPC Certificate — Legal Metrology Importer",
		"display_name": "LMPC Certificate — Legal Metrology Importer",
		"service_name": "LMPC Rule 27 Registration",
		"category": "LMPC",
		"notes": "Checklist for Legal Metrology Packaged Commodities (LMPC) registration for pre-packaged imports.",
		"include_sample_dispatch": 0,
		"items": [
			("Import Export Code (IEC) Certificate", "Valid DGFT IEC copy", 1, "Upload File", "Customer Documents"),
			("GST Registration & Incorporation / Partnership Deed", "Company legal registration documents", 1, "Upload File", "Customer Documents"),
			("Directors / Partners KYC (PAN, Aadhaar & Photo)", "For all directors/partners listed on MCA/deed", 1, "Upload File", "Customer Documents"),
			("Sample Retail Packaging / MRP Label Artwork", "Label showing Importer Name/Address, Net Qty, MRP, Month/Year, Consumer Care", 1, "Upload File", "Technical Documents"),
			("Warehouse / Office Address Proof", "Rent agreement / electricity bill / ownership proof", 1, "Upload File", "Customer Documents"),
			("List of Imported Commodities & HSN Codes", "Products imported in pre-packaged form for retail sale", 1, "Fill Field", "Technical Documents"),
			("Consumer Care Phone & Email for MRP Label", "Printed on Indian retail pack label", 1, "Fill Field", "Customer Documents"),
		],
	},
	{
		"template_name": "BEE Star Labelling Registration",
		"display_name": "BEE Star Labelling Registration",
		"service_name": "BEE Standards & Labelling",
		"category": "BEE",
		"notes": "Documentation checklist for Bureau of Energy Efficiency (BEE) Company & Model Registration.",
		"include_sample_dispatch": 0,
		"items": [
			("Company Incorporation, GST & PAN Copy", "Legal identity documents for BEE Company Registration", 1, "Upload File", "Customer Documents"),
			("Trademark Certificate / Brand Authorization Letter", "Valid brand proof for the appliance brand", 1, "Upload File", "Customer Documents"),
			("ISO 9001 Certificate & Valid BIS Licence (if applicable)", "Required for mandatory appliances (AC, LED, Refrigerator, etc.)", 1, "Upload File", "Customer Documents"),
			("NABL / ILAC Accredited Energy Performance Test Report", "As per current BEE Schedule & IS standard", 1, "Upload File", "Test Reports"),
			("Proposed BEE Star Label Specimen", "Artwork matching BEE schedule dimensions and star rating", 1, "Upload File", "Technical Documents"),
			("Authorized Signatory Board Resolution / Letter", "Signatory for BEE portal undertakings", 1, "Upload File", "Applications"),
			("Appliance Category, Star Rating & Annual Energy Consumption", "Model specs and target star rating", 1, "Fill Field", "Technical Documents"),
		],
	},
	{
		"template_name": "Product Testing — NABL / BIS Accredited Lab",
		"display_name": "Product Testing — NABL / BIS Accredited Lab",
		"service_name": "Laboratory Testing & TRF",
		"category": "Testing",
		"notes": "Pre-test documentation pack collected before lab submission for Safety, EMC/EMI, RF, Environmental, or Chemical testing.",
		"include_sample_dispatch": 1,
		"items": [
			("Product Datasheet & Technical Specifications", "Ratings, dimensions, operating conditions, and features", 1, "Upload File", "Technical Documents"),
			("User Manual / Operating Instructions", "Setup instructions and test mode steps for lab engineers", 1, "Upload File", "Technical Documents"),
			("Circuit Diagram / Construction Details (CDF)", "Required for electrical safety & EMC testing", 0, "Upload File", "Technical Documents"),
			("Marking Label / Nameplate Photo", "Rating label affixed on the test sample", 1, "Upload File", "Technical Documents"),
			("Company GST / Billing Details", "For test report applicant details & invoicing", 1, "Upload File", "Customer Documents"),
			("Sample Name, Quantity & Rated Input", "e.g., 2 samples, 230V AC 50Hz / 5V DC 2A", 1, "Fill Field", "Technical Documents"),
			("Target Standard / Test Parameters", "e.g., IS 13252, IEC 62368-1, EN 55032, RoHS, IP65", 1, "Fill Field", "Technical Documents"),
		],
	},
	{
		"template_name": "International Compliance — SABER / G-Mark / CE",
		"display_name": "International Compliance — SABER / G-Mark / CE",
		"service_name": "Export & International Certification",
		"category": "International",
		"notes": "Export certification checklist for Saudi SABER (PCoC/SCoC), GCC G-Mark, and EU CE Technical File.",
		"include_sample_dispatch": 0,
		"items": [
			("Commercial Invoice & Packing List (if shipment ready)", "Required for SCoC / shipment conformity", 0, "Upload File", "Customer Documents"),
			("Accredited Test Reports (IEC / EN / GSO / SASO)", "Safety, EMC, RoHS, or Energy reports as applicable", 1, "Upload File", "Test Reports"),
			("Technical Construction File (Datasheet, Manual, Drawings)", "English + Arabic manual for G-Mark / SABER where required", 1, "Upload File", "Technical Documents"),
			("Declaration of Conformity (DoC) & Risk Assessment", "Manufacturer DoC on company letterhead", 1, "Upload File", "Applications"),
			("Product Photos (All Sides & Rating Plate)", "Clear high-resolution photographs including nameplate", 1, "Upload File", "Technical Documents"),
			("ISO 9001 Certificate & Factory Details", "Manufacturing facility quality certification", 1, "Upload File", "Customer Documents"),
			("Destination Country, Scheme & HS Code", "e.g., Saudi Arabia (SABER), UAE/GCC (G-Mark), EU (CE)", 1, "Fill Field", "Technical Documents"),
		],
	},
	{
		"template_name": "BIS / Regulatory Licence Renewal & Inclusion",
		"display_name": "BIS / Regulatory Licence Renewal & Inclusion",
		"service_name": "Licence Renewal / Model Inclusion",
		"category": "Renewal",
		"notes": "Checklist for renewing existing BIS CRS / ISI / TEC / WPC licences or adding new models (Inclusion).",
		"include_sample_dispatch": 0,
		"items": [
			("Existing Licence / Registration Certificate Copy", "Current R-Number / CM/L / ETA / MTCTE certificate", 1, "Upload File", "Customer Documents"),
			("Production / Marking Quantity Statement (for Renewal)", "Quantity produced / imported with standard mark during validity", 1, "Upload File", "Customer Documents"),
			("Updated Authorization / AIR Letter (if changed)", "Required if signatory or AIR has changed since grant", 0, "Upload File", "Applications"),
			("New Model Datasheet & Test Report (for Inclusion)", "Required when adding new models to an existing licence", 0, "Upload File", "Technical Documents"),
			("Existing Licence Number & Expiry Date", "e.g., R-4100XXXX valid until DD-MM-YYYY", 1, "Fill Field", "Customer Documents"),
			("Portal Login Status & Renewal Period", "Confirm 2-year / 5-year renewal preference", 1, "Fill Field", "Customer Documents"),
		],
	},
	{
		"template_name": "Standard Customer Documents",
		"display_name": "Standard Customer Documents",
		"service_name": "General Onboarding",
		"category": "General",
		"notes": "Starter template — customise Name / Remark / Mandatory / Collect As.",
		"include_sample_dispatch": 0,
		"items": [
			("Company Registration / GST Certificate", "Clear scan of GST certificate or incorporation proof", 1, "Upload File", "Customer Documents"),
			("Authorized Signatory Name", "Full name as on ID / letterhead", 1, "Fill Field", "Customer Documents"),
			("Product Datasheet", "PDF or Word datasheet for the model under scope", 1, "Upload File", "Technical Documents"),
			("Factory Address", "Complete manufacturing address with pin code", 1, "Fill Field", "Customer Documents"),
			("Authorization Letter", "On company letterhead if applying via consultant", 0, "Upload File", "Applications"),
		],
	},
]


def _backfill_include_flags(doctype: str):
	"""Existing rows get include_*=1 so optional format fields stay visible after migrate."""
	if not frappe.db.exists("DocType", doctype):
		return
	meta = frappe.get_meta(doctype)
	for flag in INCLUDE_FIELDNAMES:
		if not meta.has_field(flag):
			continue
		# NULL → 1 (new column). Leave intentional 0 alone after first backfill.
		frappe.db.sql(
			f"""
			UPDATE `tab{doctype}`
			SET `{flag}` = 1
			WHERE `{flag}` IS NULL
			"""
		)


def _one_time_include_flags_default():
	"""First deploy of format-field checks: force include=1 on all existing sheets/templates."""
	key = "ic_doc_format_fields_backfilled_v1"
	if frappe.db.get_global(key):
		return
	for doctype in ("IC Document Checklist Template", "IC Document Request"):
		if not frappe.db.exists("DocType", doctype):
			continue
		meta = frappe.get_meta(doctype)
		for flag in INCLUDE_FIELDNAMES:
			if not meta.has_field(flag):
				continue
			frappe.db.sql(f"UPDATE `tab{doctype}` SET `{flag}` = 1")
	frappe.db.set_global(key, "1")


def seed_standard_certification_templates() -> dict:
	"""Idempotently seed pre-formatted certification document packs without touching existing ones."""
	if not frappe.db.exists("DocType", "IC Document Checklist Template"):
		return {"created": [], "existing": 0}

	meta = frappe.get_meta("IC Document Checklist Template")
	has_display = meta.has_field("display_name")
	created: list[str] = []
	existing = 0

	for spec in STANDARD_CERTIFICATION_TEMPLATES:
		tname = spec["template_name"]
		if frappe.db.exists("IC Document Checklist Template", tname):
			existing += 1
			continue

		payload = {
			"doctype": "IC Document Checklist Template",
			"template_name": tname,
			"service_name": spec["service_name"],
			"category": spec["category"],
			"is_active": 1,
			"notes": spec["notes"],
			"include_company_address": 1,
			"include_product_name": 1,
			"include_product_model": 1,
			"include_product_brand": 1,
			"include_data_collection_remarks": 1,
			"include_data_fields": 1,
			"include_sample_dispatch": spec.get("include_sample_dispatch", 0),
			"include_remarks": 1,
			"items": [
				{
					"document_name": doc_name,
					"remark": remark,
					"is_mandatory": mandatory,
					"entry_type": entry_type,
					"category": item_cat,
				}
				for (doc_name, remark, mandatory, entry_type, item_cat) in spec["items"]
			],
		}
		if has_display:
			payload["display_name"] = spec.get("display_name") or tname

		doc = frappe.get_doc(payload)
		doc.insert(ignore_permissions=True)
		created.append(doc.name)

	if created:
		frappe.db.commit()
	return {"created": created, "existing": existing, "total_standard": len(STANDARD_CERTIFICATION_TEMPLATES)}


def ensure_document_collection_templates():
	"""Backfill remark/entry_type and seed pre-formatted certification templates."""
	if not frappe.db.exists("DocType", "IC Document Checklist Template"):
		return

	_one_time_include_flags_default()
	_backfill_include_flags("IC Document Checklist Template")
	_backfill_include_flags("IC Document Request")

	item_meta = frappe.get_meta("IC Document Checklist Item")
	has_remark = item_meta.has_field("remark")
	has_entry = item_meta.has_field("entry_type")

	if has_remark or has_entry:
		# Copy legacy description → remark where empty
		templates = frappe.get_all("IC Document Checklist Template", pluck="name")
		for name in templates:
			doc = frappe.get_doc("IC Document Checklist Template", name)
			changed = False
			for row in doc.items or []:
				if has_remark and not row.get("remark") and row.get("description"):
					row.remark = row.description
					changed = True
				if has_entry and not row.get("entry_type"):
					row.entry_type = "Upload File"
					changed = True
			if changed:
				doc.save(ignore_permissions=True)

	seed_standard_certification_templates()
