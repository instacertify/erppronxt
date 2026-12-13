/*! Instacertify Desk JS */
frappe.provide("instacertify");

instacertify.brand = {
	primary: "#064E72",
	accent: "#EA661E",
	surface: "#E7F1FC",
	white: "#FFFFFF",
	logo: "/assets/instacertify/images/instacertify_logo.png",
	// Circular favicon mark — home icon logo, navbar, small UI
	icon: "/assets/instacertify/images/favicon-48.png",
	app_logo: "/assets/instacertify/images/favicon-48.png",
	favicon: "/assets/instacertify/images/favicon-32.png",
};

/**
 * Desk-wide contrast guard: dark fills get white labels; soft fills get dark ink.
 * Uniform highlight brightness. Runs early so buttons stay readable without hover.
 */
instacertify.ensure_contrast_guard = function () {
	const ID = "ic-contrast-guard-style";
	let s = document.getElementById(ID);
	if (!s) {
		s = document.createElement("style");
		s.id = ID;
		(document.head || document.documentElement).appendChild(s);
	}
	// Rewriting the sheet on every page change restyles the whole desk and makes the change-over flash.
	if (s.dataset.icReady) return;
	s.dataset.icReady = "1";
	s.textContent = `
:root {
  --btn-primary-color: #ffffff !important;
  --text-on-primary: #ffffff;
  --icon-stroke: var(--ic-text, #0B1820);
  --text-muted: var(--ic-text-2, #475569);
  --ic-line-ink: var(--ic-text, #0B1820);
  --ic-hl-bg: rgba(6, 78, 114, 0.06);
  --ic-hl-bg-strong: rgba(6, 78, 114, 0.11);
  --ic-hl-edge: rgba(6, 78, 114, 0.45);
}
.btn-primary, .btn.btn-primary, a.btn-primary, button.btn-primary,
.btn-primary:hover, .btn-primary:focus, .btn-primary:active, .btn-primary:disabled,
.btn-primary-dark, .btn.btn-primary-dark,
.btn-warning, .btn-orange, .btn-accent, .btn.btn-accent, .btn-danger, .btn-success, .btn-info,
.ic-btn-primary, .ic-kb-btn-primary, .ic-btn-accent, .ic-ts-btn-qr,
.ic-ts-tab-gen.is-active, .ic-ts-tab-manage.is-active, .ic-ts-step.is-current,
.ic-quote-lib-tag.active, .ic-doclib-cat.is-active, .primary-action,
.for-login .btn-primary, .for-login .btn-login, .for-login button[type="submit"],
.login-content .btn-primary, .login-content .btn-login, .page-card .btn-primary {
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
}
.for-login .btn-primary, .for-login .btn-login, .for-login button[type="submit"],
.login-content .btn-primary, .page-card .btn-primary {
  background: #065175 !important;
  border-color: #065175 !important;
}
.for-login label, .for-login .form-control, .login-content label, .login-content .form-control {
  color: #0B1820 !important;
  -webkit-text-fill-color: #0B1820 !important;
}
.btn-default, .btn-secondary, .btn-light, .ic-btn-ghost, .ic-list-cat-btn, .filter-button,
.btn-modal-close, .btn-modal-minimize, .btn[data-label="Cut"], .btn[aria-label="Cut"],
.btn[title="Cut"], .btn[data-label="Cancel"], .page-icon-group .icon-btn,
.page-head .inner-group-button > .btn-default,
.custom-actions .btn-default, .actions-btn-group .btn-default {
  color: var(--ic-text, #1F2937) !important;
  -webkit-text-fill-color: var(--ic-text, #1F2937) !important;
}
/* Theme-aware line icons on chrome (dark in light mode, crisp light in dark mode).
   Lucide (.icon) = stroke; Espresso (.es-icon) = fill. */
svg.icon:not(.es-icon),
.icon:not(.es-icon) use,
.page-icon-group .icon-btn svg.icon:not(.es-icon),
.page-icon-group button svg.icon:not(.es-icon),
.page-actions .btn-default svg.icon:not(.es-icon),
.standard-actions .btn-default svg.icon:not(.es-icon),
.menu-btn-group .dropdown-item svg.icon:not(.es-icon),
.menu-item-icon svg.icon:not(.es-icon), .ic-action-icon svg.icon:not(.es-icon),
.form-sidebar svg.icon:not(.es-icon),
.btn-modal-close svg.icon:not(.es-icon), .btn-modal-minimize svg.icon:not(.es-icon),
.modal-header .btn:not(.btn-primary) svg.icon:not(.es-icon), .section-head .icon:not(.es-icon),
.row-actions svg.icon:not(.es-icon), .btn-open-row svg.icon:not(.es-icon),
.ql-toolbar button svg, .ql-toolbar .ql-stroke,
.link-btn svg, .btn-search svg, .control-input .link-btn svg {
  stroke: var(--ic-text, #0B1820) !important;
  color: var(--ic-text, #0B1820) !important;
  --icon-stroke: var(--ic-text, #0B1820) !important;
  opacity: 1 !important;
  visibility: visible !important;
}
svg.es-icon,
.es-icon use,
.page-icon-group .icon-btn svg.es-icon,
.page-icon-group button svg.es-icon,
.page-actions .btn-default svg.es-icon,
.standard-actions .btn-default svg.es-icon,
.menu-item-icon svg.es-icon, .ic-action-icon svg.es-icon,
.btn-modal-close svg.es-icon, .btn-modal-minimize svg.es-icon {
  fill: var(--ic-text, #0B1820) !important;
  stroke: none !important;
  stroke-width: 0 !important;
  color: var(--ic-text, #0B1820) !important;
  --icon-stroke: var(--ic-text, #0B1820) !important;
  opacity: 1 !important;
  visibility: visible !important;
}
.page-icon-group .icon-btn,
.page-icon-group .icon-btn.text-muted,
.page-icon-group button.text-muted {
  color: var(--ic-text, #0B1820) !important;
  -webkit-text-fill-color: var(--ic-text, #0B1820) !important;
  opacity: 1 !important;
}
.page-icon-group .icon-btn svg.icon:not(.es-icon),
.page-icon-group button svg.icon:not(.es-icon),
.ic-action-icon svg.icon:not(.es-icon),
.btn-modal-close svg.icon:not(.es-icon),
.btn[data-label="Cut"] svg.icon:not(.es-icon),
.btn[title="Cut"] svg.icon:not(.es-icon) {
  stroke-width: 1.9 !important;
  fill: none !important;
}
.ql-toolbar .ql-stroke { stroke: var(--ic-text, #0B1820) !important; stroke-width: 1.7 !important; }
.ql-toolbar .ql-fill { fill: var(--ic-text, #0B1820) !important; }
.ql-toolbar button, .ql-toolbar .ql-picker {
  color: var(--ic-text, #0B1820) !important;
  opacity: 1 !important;
}
/* Filled buttons (Add Quotation, Add Customer, Add Project, Save, modals, etc.):
   high-specificity pure white text & SVG glyphs (<svg>, <use>, <path>) always win. */
html body .btn-primary, html body a.btn-primary, html body .btn-primary-dark,
html body .primary-action, html body .btn-warning, html body .btn-accent,
html body .btn-danger, html body .btn-success, html body .btn-info,
html body .ic-btn-primary, html body .ic-kb-btn-primary,
html body .for-login .btn-primary, html body .for-login .btn-login,
html body .for-login button[type="submit"], html body .login-content .btn-primary {
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
}
html body .btn-primary span, html body .btn-primary .alt-underline,
html body .btn-primary .ic-action-label, html body .btn-primary .hidden-xs,
html body .primary-action span, html body .primary-action .alt-underline,
html body .btn-danger span, html body .btn-success span, html body .btn-warning span,
.ic-ts-tab-gen.is-active .ic-ts-tab-label, .ic-ts-tab-manage.is-active .ic-ts-tab-label,
.ic-ts-tab-gen.is-active .ic-ts-tab-hint, .ic-ts-tab-manage.is-active .ic-ts-tab-hint,
.ic-quote-lib-tag.active, .ic-doclib-cat.is-active {
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
}
html body .page-container .btn-primary svg.icon:not(.es-icon),
html body .page-container .btn-primary svg.icon:not(.es-icon) use,
html body .page-container .btn-primary .icon:not(.es-icon),
html body .page-container .btn-primary .icon:not(.es-icon) use,
html body .page-container .primary-action svg.icon:not(.es-icon),
html body .page-container .primary-action svg.icon:not(.es-icon) use,
html body .page-container .btn-primary .ic-action-icon svg.icon:not(.es-icon),
html body .page-container .btn-primary .ic-action-icon svg.icon:not(.es-icon) use,
html body .modal .btn-primary svg.icon:not(.es-icon),
html body .modal .btn-primary svg.icon:not(.es-icon) use,
html body .btn-primary svg.icon:not(.es-icon),
html body .btn-primary svg.icon:not(.es-icon) use,
html body .btn-primary .icon:not(.es-icon) use,
html body .btn-primary svg:not(.es-icon),
html body .btn-primary svg:not(.es-icon) path,
html body .btn-primary svg:not(.es-icon) line,
html body .btn-primary svg:not(.es-icon) polyline,
html body .btn-primary svg:not(.es-icon) circle,
html body .btn-primary svg:not(.es-icon) rect,
html body .primary-action svg:not(.es-icon),
html body .primary-action svg:not(.es-icon) use,
html body .btn-warning svg.icon:not(.es-icon), html body .btn-warning svg.icon:not(.es-icon) use,
html body .btn-accent svg.icon:not(.es-icon), html body .btn-accent svg.icon:not(.es-icon) use,
html body .btn-danger svg.icon:not(.es-icon), html body .btn-danger svg.icon:not(.es-icon) use,
html body .btn-success svg.icon:not(.es-icon), html body .btn-success svg.icon:not(.es-icon) use,
html body .ic-btn-primary svg:not(.es-icon), html body .ic-btn-primary svg:not(.es-icon) use,
html body .ic-kb-btn-primary svg:not(.es-icon), html body .ic-kb-btn-primary svg:not(.es-icon) use {
  color: #ffffff !important;
  stroke: #ffffff !important;
  --icon-stroke: #ffffff !important;
  fill: none !important;
  opacity: 1 !important;
}
html body .page-container .btn-primary svg.es-icon,
html body .page-container .btn-primary svg.es-icon use,
html body .page-container .primary-action svg.es-icon,
html body .page-container .primary-action svg.es-icon use,
html body .page-container .btn-primary .ic-action-icon svg.es-icon,
html body .page-container .btn-primary .ic-action-icon svg.es-icon use,
html body .modal .btn-primary svg.es-icon,
html body .modal .btn-primary svg.es-icon use,
html body .btn-primary svg.es-icon, html body .btn-primary svg.es-icon use,
html body .btn-primary .es-icon, html body .btn-primary .es-icon use,
html body .primary-action svg.es-icon, html body .primary-action svg.es-icon use,
html body .btn-warning svg.es-icon, html body .btn-warning svg.es-icon use,
html body .btn-accent svg.es-icon, html body .btn-accent svg.es-icon use,
html body .btn-danger svg.es-icon, html body .btn-danger svg.es-icon use,
html body .btn-success svg.es-icon, html body .btn-success svg.es-icon use,
html body .ic-btn-primary svg.es-icon, html body .ic-btn-primary svg.es-icon use,
html body .ic-kb-btn-primary svg.es-icon, html body .ic-kb-btn-primary svg.es-icon use {
  color: #ffffff !important;
  fill: #ffffff !important;
  stroke: none !important;
  --icon-stroke: #ffffff !important;
  --icon-fill: #ffffff !important;
  opacity: 1 !important;
}
html body .ic-list-cat-btn.btn-primary {
  background: #e4f1f8 !important;
  border-color: #065175 !important;
  color: #033447 !important;
  -webkit-text-fill-color: #033447 !important;
  box-shadow: none !important;
}
html body .ic-list-cat-btn.btn-primary *,
html body .ic-list-cat-btn.btn-primary svg.icon:not(.es-icon),
html body .ic-list-cat-btn.btn-primary svg.icon:not(.es-icon) use {
  color: #033447 !important;
  -webkit-text-fill-color: #033447 !important;
  stroke: #033447 !important;
  --icon-stroke: #033447 !important;
  fill: none !important;
}
html body .ic-list-cat-btn.btn-primary svg.es-icon,
html body .ic-list-cat-btn.btn-primary svg.es-icon use {
  color: #033447 !important;
  fill: #033447 !important;
  stroke: none !important;
  --icon-stroke: #033447 !important;
}
.ic-ts-tab.is-active .ic-ts-tab-label, .ic-ts-tab.is-active .ic-ts-tab-hint {
  color: #ffffff !important;
}
.ic-explore-count, .ic-lead-prompt-when, .ic-lead-hub-counts,
.ic-lead-hub-chip.overdue, .ic-lead-hub-chip.upcoming, .ic-lead-hub-chip.today {
  color: #ffffff !important;
}
::selection, ::-moz-selection {
  background: rgba(6, 78, 114, 0.16) !important;
  color: var(--ic-text, #0B1820) !important;
}
mark, .highlight, .search-highlight, .frappe-list .highlight, .ql-editor mark, span.highlight, .awesomplete mark {
  background: rgba(6, 78, 114, 0.1) !important;
  color: var(--ic-text, #0B1820) !important;
  box-shadow: none !important;
  border-radius: 2px;
}
.list-row:hover, .list-row.list-row-highlight,
.grid-row:hover .data-row, .grid-row > .data-row.highlight,
.awesomplete > ul > li[aria-selected="true"], .awesomplete > ul > li:hover,
.dropdown-item.active, .dropdown-item:hover,
.ic-ts-table tbody tr:hover, .ic-ts-tr-row.is-open, .ic-ts-table tbody tr.is-selected {
  background: var(--ic-hover-bg, rgba(6, 78, 114, 0.06)) !important;
  color: var(--ic-text, #0B1820) !important;
}
.desk-sidebar .standard-sidebar-item.selected,
.workspace-sidebar .item-anchor.active {
  background: var(--ic-brand-soft, rgba(6, 78, 114, 0.1)) !important;
  color: var(--ic-brand, #064E72) !important;
}
.indicator-pill.blue, .indicator.blue, .indicator-pill.green {
  background: #e4f1f8 !important;
  color: #033447 !important;
}
.indicator-pill.orange, .indicator.orange, .indicator-pill.yellow {
  background: #fff1e6 !important;
  color: #c44710 !important;
}
.modal .btn-primary, .page-actions .btn-primary, .standard-actions .btn-primary {
  background: var(--ic-action, #064E72) !important;
  border-color: var(--ic-action, #064E72) !important;
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
}
/* Frappe 16.50+ buttons (.es-button): brand fill on the filled ones, and every
   icon takes the ink of its own button. Kept in step with ic_design_system.css. */
html body .es-button:not([data-theme="red"]):not(.btn-danger) {
  --bt-solid-bg: var(--ic-action, #064E72);
  --bt-solid-bg-hover: var(--ic-action-hover, #2448D8);
  --bt-solid-bg-active: var(--ic-action-hover, #2448D8);
  --bt-solid-fg: #ffffff;
}
html body .es-button.es-button[data-variant="solid"] {
  color: var(--bt-solid-fg) !important;
  -webkit-text-fill-color: var(--bt-solid-fg) !important;
}
html body .es-button.es-button:disabled, html body .es-button.es-button.disabled {
  color: var(--bt-disabled-fg) !important;
  -webkit-text-fill-color: var(--bt-disabled-fg) !important;
}
html body .es-button.es-button .es-button__label,
html body .es-button.es-button .es-button__loading-label,
html body .es-button.es-button .ic-action-label {
  color: inherit !important;
  -webkit-text-fill-color: currentColor !important;
}
html body .es-button.es-button.es-button svg.icon:not(.es-icon),
html body .es-button.es-button.es-button svg.icon:not(.es-icon) use,
html body .es-button.es-button.es-button .ic-action-icon svg:not(.es-icon),
html body .es-button.es-button.es-button .ic-action-icon svg:not(.es-icon) use {
  color: inherit !important;
  stroke: currentColor !important;
  --icon-stroke: currentColor !important;
  fill: none !important;
  opacity: 1 !important;
}
html body .es-button.es-button.es-button svg.es-icon,
html body .es-button.es-button.es-button svg.es-icon use {
  color: inherit !important;
  fill: currentColor !important;
  --icon-fill: currentColor !important;
  stroke: none !important;
  opacity: 1 !important;
}
/* Outline actions stay on a light card with a coloured icon, so a white button still says what it does. */
html body .page-head .custom-actions .btn-default.ic-has-action-icon,
html body .layout-main-section .btn-default.ic-has-action-icon,
html body .modal-footer .btn-default.ic-has-action-icon,
html body .ic-flow-bar .btn-default,
html body .es-button.ic-has-action-icon:not([data-variant="solid"]) {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 6px;
  background: var(--ic-card, #fff) !important;
  border: 1px solid var(--ic-line, #E7EBF2) !important;
  color: var(--ic-text, #1F2937) !important;
  -webkit-text-fill-color: var(--ic-text, #1F2937) !important;
}
html body .btn-default[data-ic-tone="brand"] svg.icon:not(.es-icon),
html body .btn-default[data-ic-tone="brand"] svg.icon:not(.es-icon) use,
html body .es-button.ic-has-action-icon:not([data-variant="solid"])[data-ic-tone="brand"] svg.icon:not(.es-icon),
html body .es-button.ic-has-action-icon:not([data-variant="solid"])[data-ic-tone="brand"] svg.icon:not(.es-icon) use {
  stroke: var(--ic-brand, #064E72) !important;
  color: var(--ic-brand, #064E72) !important;
  --icon-stroke: var(--ic-brand, #064E72) !important;
  fill: none !important;
}
html body .btn-default[data-ic-tone="brand"] svg.es-icon,
html body .btn-default[data-ic-tone="brand"] svg.es-icon use,
html body .es-button.ic-has-action-icon:not([data-variant="solid"])[data-ic-tone="brand"] svg.es-icon,
html body .es-button.ic-has-action-icon:not([data-variant="solid"])[data-ic-tone="brand"] svg.es-icon use {
  fill: var(--ic-brand, #064E72) !important;
  color: var(--ic-brand, #064E72) !important;
  stroke: none !important;
}
html body .btn-default[data-ic-tone="danger"] svg.icon:not(.es-icon),
html body .btn-default[data-ic-tone="danger"] svg.icon:not(.es-icon) use {
  stroke: var(--ic-danger, #DC2626) !important;
  color: var(--ic-danger, #DC2626) !important;
}
html body .btn-default[data-ic-tone="ok"] svg.icon:not(.es-icon),
html body .btn-default[data-ic-tone="ok"] svg.icon:not(.es-icon) use {
  stroke: var(--ic-ok, #0E7C50) !important;
  color: var(--ic-ok, #0E7C50) !important;
}
`;
};

try {
	instacertify.ensure_contrast_guard();
} catch (e) {
	/* ignore */
}

/** Prefer ERPNext File Library (internal drive) over pasted URLs / Google Drive. */
instacertify.attach_options = {
	allow_web_link: false,
	allow_google_drive: false,
};

instacertify.get_attach_upload_notes = function () {
	return __(
		"Use My Device or Library (internal drive). Web links and Google Drive are disabled."
	);
};

instacertify.open_file_manager = function () {
	frappe.set_route("List", "File");
};

/**
 * Case-handler Edit Price dialog — buying, selling, currency.
 * Available from Testing Request, Manage TR, Sample, TRF, etc.
 */
instacertify.edit_testing_request_prices = function (testing_request, opts) {
	opts = opts || {};
	if (!testing_request) {
		frappe.msgprint({
			title: __("Edit Price"),
			message: __("No Testing Request selected."),
			indicator: "orange",
		});
		return;
	}

	const open_dialog = (defaults) => {
		const d = new frappe.ui.Dialog({
			title: __("Edit Price — {0}", [testing_request]),
			fields: [
				{
					fieldname: "library_buying_price",
					fieldtype: "Currency",
					label: __("Buying Price"),
					default: flt(defaults.library_buying_price) || 0,
					reqd: 1,
					description: __("What we buy the lab service for (Purchase Invoice)"),
				},
				{
					fieldname: "suggested_selling_price",
					fieldtype: "Currency",
					label: __("Selling Price"),
					default: flt(defaults.suggested_selling_price) || 0,
					reqd: 1,
					description: __("What we sell / bill the customer"),
				},
				{
					fieldname: "price_currency",
					fieldtype: "Link",
					options: "Currency",
					label: __("Currency"),
					default: defaults.price_currency || "INR",
					reqd: 1,
				},
			],
			primary_action_label: __("Save Prices"),
			primary_action(values) {
				frappe.call({
					method: "instacertify.testing.events.update_testing_request_prices",
					args: {
						testing_request,
						library_buying_price: values.library_buying_price,
						suggested_selling_price: values.suggested_selling_price,
						price_currency: values.price_currency,
					},
					freeze: true,
					callback(r) {
						d.hide();
						frappe.show_alert({
							message: __("Prices updated ({0})", [values.price_currency || "INR"]),
							indicator: "green",
						});
						if (typeof opts.on_save === "function") {
							opts.on_save(r.message || values);
						}
					},
				});
			},
		});
		d.show();
	};

	if (
		opts.library_buying_price != null ||
		opts.suggested_selling_price != null ||
		opts.price_currency
	) {
		open_dialog(opts);
		return;
	}

	frappe.db
		.get_value("IC Testing Request", testing_request, [
			"library_buying_price",
			"suggested_selling_price",
			"price_currency",
		])
		.then((r) => open_dialog((r && r.message) || {}));
};

/** Append a File Manager shortcut under Attach fields in dialogs. */
instacertify.add_file_manager_hint = function (dialog, fieldname) {
	try {
		const field = dialog.fields_dict && dialog.fields_dict[fieldname];
		if (!field || !field.$wrapper) return;
		if (field.$wrapper.find(".ic-open-file-manager").length) return;
		const $hint = $(
			`<div class="ic-open-file-manager text-muted" style="margin-top:6px;font-size:12px;">
				<a href="#" class="ic-file-mgr-link">${__("Open File Manager")}</a>
				— ${__("browse or upload once, then pick from Library")}
			</div>`
		);
		field.$wrapper.append($hint);
		$hint.find(".ic-file-mgr-link").on("click", (e) => {
			e.preventDefault();
			dialog.hide();
			instacertify.open_file_manager();
		});
	} catch (e) {
		/* ignore */
	}
};

instacertify.patch_file_uploader_for_internal_drive = function () {
	if (frappe.ui.form.ControlAttach && !frappe.ui.form.ControlAttach.prototype.__ic_internal_drive) {
		const orig = frappe.ui.form.ControlAttach.prototype.set_upload_options;
		frappe.ui.form.ControlAttach.prototype.set_upload_options = function () {
			orig.apply(this, arguments);
			this.upload_options = this.upload_options || {};
			this.upload_options.allow_web_link = false;
			this.upload_options.allow_google_drive = false;
			if (!this.upload_options.upload_notes) {
				this.upload_options.upload_notes = instacertify.get_attach_upload_notes();
			}
		};
		frappe.ui.form.ControlAttach.prototype.__ic_internal_drive = true;
	}
	if (frappe.ui.form.ControlAttachImage && !frappe.ui.form.ControlAttachImage.prototype.__ic_internal_drive) {
		const origImg = frappe.ui.form.ControlAttachImage.prototype.set_upload_options;
		frappe.ui.form.ControlAttachImage.prototype.set_upload_options = function () {
			origImg.apply(this, arguments);
			this.upload_options = this.upload_options || {};
			this.upload_options.allow_web_link = false;
			this.upload_options.allow_google_drive = false;
		};
		frappe.ui.form.ControlAttachImage.prototype.__ic_internal_drive = true;
	}
};

/** Quotation naming: Service/Consulting → QTN-SRV, Testing → QTN-TST, else QTN-OTH */
instacertify.quotation_series_for_type = function (quotation_type) {
	const t = (quotation_type || "").trim();
	if (t === "Testing") return "QTN-TST-.#####";
	if (t === "Service" || t === "Consulting") return "QTN-SRV-.#####";
	return "QTN-OTH-.#####";
};

instacertify.apply_quotation_naming_series = function (frm) {
	if (!frm || !frm.is_new || !frm.is_new()) return;
	const wanted = instacertify.quotation_series_for_type(frm.doc.ic_quotation_type);
	if (frm.doc.naming_series !== wanted) {
		frm.set_value("naming_series", wanted);
	}
};

/** Find a node in the light DOM or inside open shadow roots (Custom HTML Blocks). */
instacertify.query_deep = function (selector, root) {
	const scope = root || document;
	try {
		const hit = scope.querySelector(selector);
		if (hit) return hit;
	} catch (e) {
		/* ignore */
	}
	const walk = scope.querySelectorAll ? scope.querySelectorAll("*") : [];
	for (let i = 0; i < walk.length; i++) {
		const sr = walk[i].shadowRoot;
		if (!sr) continue;
		const nested = instacertify.query_deep(selector, sr);
		if (nested) return nested;
	}
	return null;
};

instacertify.has_home_root = function () {
	return !!instacertify.query_deep("#ic-home-root");
};

/** Frappe 16 desk URL for Instacertify Home (slug path, not /Workspaces/...). */
instacertify.home_desk_path = function () {
	const home =
		(frappe.boot.instacertify && frappe.boot.instacertify.default_workspace) || "Instacertify Home";
	const slug = frappe.router && frappe.router.slug ? frappe.router.slug(home) : "instacertify-home";
	return "/desk/" + slug;
};

instacertify.go_home = function () {
	const home =
		(frappe.boot.instacertify && frappe.boot.instacertify.default_workspace) || "Instacertify Home";
	localStorage.setItem("current_page", home);
	localStorage.setItem("is_current_page_public", "true");
	const slug =
		frappe.router && frappe.router.slug ? frappe.router.slug(home) : "instacertify-home";
	// Use slug so /desk/instacertify-home resolves via frappe.workspaces — never Page "workspace"
	if (frappe.workspaces && frappe.workspaces[slug]) {
		frappe.set_route(slug);
	} else {
		frappe.set_route(slug);
	}
};

/** Land every user on Instacertify Home dashboard after login / desk boot. */
$(document).on("app_ready", function () {
	try {
		instacertify.enable_full_width_desk();
		instacertify.polish_desk_search();
		instacertify.install_password_menu();
		instacertify.install_chat_menu();
		instacertify.install_chat_dock();
		instacertify.sync_sidebar_icons();
		instacertify.pin_home_sidebar();
		instacertify.patch_list_view();
		// Frappe sets this on the first list it opens, after the page is already drawn;
		// setting it at start stops the first list from sliding sideways.
		document.body.classList.add("no-list-sidebar");
	} catch (e) {
		/* ignore */
	}
	try {
		instacertify.patch_file_uploader_for_internal_drive();
	} catch (e) {
		/* ignore */
	}
	try {
		const home =
			(frappe.boot.instacertify && frappe.boot.instacertify.default_workspace) || "Instacertify Home";
		const route = frappe.get_route_str ? frappe.get_route_str() : "";
		const isDeskRoot =
			!route ||
			route === "Workspaces" ||
			route === "workspace" ||
			route === "workspaces" ||
			route === "desktop" ||
			route === "Home" ||
			route === "Workspaces/Home" ||
			route === "Welcome Workspace" ||
			route === "Workspaces/Welcome Workspace";
		// Also recover from boot.home_page mistakenly set to legacy "workspace"
		if (isDeskRoot || (frappe.boot && frappe.boot.home_page === "workspace")) {
			instacertify.go_home();
		} else if (!localStorage.getItem("current_page")) {
			localStorage.setItem("current_page", home);
		}
	} catch (e) {
		/* ignore */
	}
});

/** Stretch desk content next to the sidebar — correct Frappe localStorage key is container_fullwidth. */
instacertify.enable_full_width_desk = function () {
	try {
		localStorage.setItem("container_fullwidth", "true");
		localStorage.container_fullwidth = "true";
	} catch (e) {
		/* ignore */
	}
	if (document.body) {
		document.body.classList.add("full-width");
	}
	$(document.body).addClass("full-width");
	try {
		if (frappe.ui && frappe.ui.toolbar && frappe.ui.toolbar.set_fullwidth_if_enabled) {
			frappe.ui.toolbar.set_fullwidth_if_enabled();
		}
	} catch (e) {
		/* ignore */
	}
	// Widths come from desk_saas.css. Setting them here, after the page has painted, made every page jump.
};

/** Keep the desk search obvious on every page. Ctrl/Cmd+K focuses it. */
instacertify.polish_desk_search = function () {
	const input = document.querySelector("#navbar-search");
	if (!input) return;
	input.setAttribute("placeholder", "Search records, pages, reports");
	input.setAttribute("aria-label", "Search records, pages, reports");
	const box = input.closest(".navbar-search-container") || input.parentElement;
	if (box) box.classList.add("ic-global-search");
};

/** Current password + new password. Own account must prove the current one. */
instacertify.open_change_password = function (user) {
	user = user || (frappe.session && frappe.session.user);
	if (!user || user === "Guest") return;
	const isSelf = user === frappe.session.user;
	const d = new frappe.ui.Dialog({
		title: __("Change Password"),
		fields: [
			{
				fieldname: "help",
				fieldtype: "HTML",
				options: `<p class="text-muted" style="margin-bottom:8px">${__(
					isSelf
						? "Enter your current password, then the new one. No email is sent."
						: "Set a new password for this user. No email is sent."
				)}</p>`,
			},
			{
				fieldname: "old_password",
				fieldtype: "Password",
				label: __("Current Password"),
				reqd: isSelf ? 1 : 0,
			},
			{
				fieldname: "new_password",
				fieldtype: "Password",
				label: __("New Password"),
				reqd: 1,
			},
			{
				fieldname: "confirm_password",
				fieldtype: "Password",
				label: __("Confirm New Password"),
				reqd: 1,
			},
		],
		primary_action_label: __("Change Password"),
		primary_action(values) {
			if ((values.new_password || "") !== (values.confirm_password || "")) {
				frappe.msgprint(__("New passwords do not match."));
				return;
			}
			if (isSelf && !values.old_password) {
				frappe.msgprint(__("Enter your current password."));
				return;
			}
			frappe.call({
				method: "instacertify.overrides.user.change_user_password",
				args: {
					user,
					old_password: values.old_password || "",
					new_password: values.new_password,
				},
				freeze: true,
				freeze_message: __("Updating password…"),
				callback(r) {
					if (r.exc) return;
					d.hide();
					frappe.show_alert({
						message: __("Password updated. No email was sent."),
						indicator: "green",
					});
				},
			});
		},
	});
	d.show();
};

/** Small Raven window on every desk page, with a sound and a popup for new messages. */
instacertify.install_chat_dock = function () {
	const versions = (frappe.boot && frappe.boot.versions) || {};
	if (!versions.raven || frappe.session.user === "Guest") return;
	if (document.querySelector(".ic-chat-dock")) {
		return;
	}
	const dock = document.createElement("div");
	dock.className = "ic-chat-dock";
	dock.innerHTML =
		'<div class="ic-chat-pop" hidden></div>' +
		'<section class="ic-chat-dock-panel" hidden>' +
		'<header class="ic-chat-dock-bar"><span>Chat</span>' +
		'<button type="button" class="ic-chat-dock-close" aria-label="Close chat">×</button></header>' +
		'<iframe class="ic-chat-dock-frame" title="Chat" src="about:blank"></iframe>' +
		"</section>" +
		'<button type="button" class="ic-chat-dock-btn" aria-label="Chat">' +
		'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 1 1 18 0z"/></svg>' +
		'<span class="ic-chat-dock-badge" hidden>0</span></button>';
	document.body.appendChild(dock);

	const pop = dock.querySelector(".ic-chat-pop");
	const panel = dock.querySelector(".ic-chat-dock-panel");
	const frame = dock.querySelector(".ic-chat-dock-frame");
	const badge = dock.querySelector(".ic-chat-dock-badge");
	const button = dock.querySelector(".ic-chat-dock-btn");
	const state = { seen: null, ready: false, timer: null, sound: null };

	function openPanel() {
		panel.hidden = false;
		pop.hidden = true;
		if (!frame.getAttribute("src") || frame.getAttribute("src") === "about:blank") {
			frame.setAttribute("src", "/raven");
		}
		button.setAttribute("aria-expanded", "true");
	}
	function closePanel() {
		panel.hidden = true;
		button.setAttribute("aria-expanded", "false");
	}
	button.addEventListener("click", () => {
		if (panel.hidden) openPanel();
		else closePanel();
	});
	dock.querySelector(".ic-chat-dock-close").addEventListener("click", closePanel);
	pop.addEventListener("click", openPanel);

	function playSound() {
		if (!panel.hidden) return;
		try {
			if (!state.sound) {
				state.sound = new Audio("/assets/raven/sounds/raven_notification.mp3");
				state.sound.volume = 0.45;
			}
			state.sound.currentTime = 0;
			const played = state.sound.play();
			if (played && played.catch) played.catch(() => {});
		} catch (e) {
			/* a browser may block sound until the person has clicked once */
		}
	}
	document.addEventListener(
		"pointerdown",
		() => {
			if (!state.sound) return;
			const played = state.sound.play();
			if (played && played.then) {
				played.then(() => {
					state.sound.pause();
					state.sound.currentTime = 0;
				}).catch(() => {});
			}
		},
		{ once: true }
	);

	function showPop(message) {
		if (!message || panel.hidden === false) return;
		pop.innerHTML =
			'<div class="ic-chat-pop-kicker">New message</div>' +
			'<div class="ic-chat-pop-who"></div>' +
			'<div class="ic-chat-pop-text"></div>';
		pop.querySelector(".ic-chat-pop-who").textContent = message.where || message.sender || "Chat";
		pop.querySelector(".ic-chat-pop-text").textContent = message.preview || "New message";
		pop.hidden = false;
		clearTimeout(showPop._hide);
		showPop._hide = setTimeout(() => {
			pop.hidden = true;
		}, 8000);
	}

	function apply(data) {
		if (!data || !data.enabled) {
			dock.hidden = true;
			return;
		}
		dock.hidden = false;
		const unread = Number(data.unread || 0);
		badge.hidden = unread < 1;
		badge.textContent = unread > 99 ? "99+" : String(unread);
		const message = data.message;
		const id = message && message.id;
		if (!state.ready) {
			state.seen = id || null;
			state.ready = true;
			return;
		}
		if (id && id !== state.seen) {
			state.seen = id;
			playSound();
			showPop(message);
		}
	}

	function peek() {
		if (document.hidden) return;
		frappe.call({
			method: "instacertify.chat.desk.peek",
			callback(r) {
				apply((r && r.message) || {});
			},
		});
	}
	peek();
	state.timer = setInterval(peek, frappe.realtime ? 45000 : 25000);
	document.addEventListener("visibilitychange", () => {
		if (!document.hidden) peek();
	});
	if (frappe.realtime) {
		if (frappe.realtime.doctype_subscribe) frappe.realtime.doctype_subscribe("Raven User");
		frappe.realtime.on("raven:unread_channel_count_updated", (data) => {
			if (data && data.sent_by && data.sent_by === frappe.session.user) return;
			if (data && data.event_type && data.event_type !== "new_message") return;
			peek();
		});
	}
};

instacertify.install_chat_menu = function () {
	const versions = (frappe.boot && frappe.boot.versions) || {};
	if (!versions.raven) return;
	const menu = document.querySelector(".dropdown-navbar-user .dropdown-menu");
	if (!menu || menu.querySelector(".ic-open-chat")) return;
	const item = document.createElement("a");
	item.className = "dropdown-item ic-open-chat";
	item.href = "/raven";
	item.textContent = __("Chat");
	menu.prepend(item);
};

instacertify.install_password_menu = function () {
	const menu = document.querySelector(".dropdown-navbar-user .dropdown-menu");
	if (!menu || menu.querySelector(".ic-change-password")) return;
	const item = document.createElement("a");
	item.className = "dropdown-item ic-change-password";
	item.href = "#";
	item.textContent = __("Change Password");
	item.addEventListener("click", (e) => {
		e.preventDefault();
		instacertify.open_change_password(frappe.session.user);
	});
	const divider = menu.querySelector(".dropdown-divider");
	if (divider) menu.insertBefore(item, divider);
	else menu.prepend(item);
};

/** Collapsed desk sidebar keeps icons and shows the name on hover. */
instacertify.sync_sidebar_icons = function () {
	const root =
		document.querySelector(".body-sidebar-container") ||
		document.querySelector(".body-sidebar")?.parentElement;
	if (!root) return;
	const collapsed = !root.classList.contains("expanded");
	const mark = (collapsed ? "1" : "0") + ":" + root.querySelectorAll(".item-anchor, .standard-sidebar-item").length;
	if (root.dataset.icSidebarMark === mark) return;
	root.dataset.icSidebarMark = mark;
	document.body.classList.toggle("ic-sidebar-collapsed", collapsed);
	root.querySelectorAll(".item-anchor, .standard-sidebar-item").forEach((el) => {
		const label = el.querySelector(".sidebar-item-label");
		const text = (label && label.textContent.trim()) || el.getAttribute("data-label") || "";
		if (text && el.getAttribute("title") !== text) el.setAttribute("title", text);
	});
};

/** Open the printed quote, or download its PDF. */
instacertify.open_doc_preview = function (doctype, name) {
	frappe.show_alert({ message: __("Opening the print view…"), indicator: "blue" });
	const url = frappe.urllib.get_full_url(
		`/printview?doctype=${encodeURIComponent(doctype)}&name=${encodeURIComponent(name)}&trigger_print=0`
	);
	window.open(url, "_blank", "noopener");
};

instacertify.user_can_export = function () {
	const roles = frappe.user_roles || [];
	return ["Administrator", "System Manager", "IC Admin"].some((role) => roles.includes(role));
};

/** Admin download of the open list. Quotations include every print section. */
instacertify.download_list_excel = function (doctype) {
	if (!instacertify.user_can_export()) {
		frappe.msgprint(__("Excel download is limited to Admin."));
		return;
	}
	frappe.show_alert({ message: __("Preparing the Excel sheet…"), indicator: "blue" });
	window.open(
		frappe.urllib.get_full_url(
			"/api/method/instacertify.quotation.excel_export.download_list_excel?" +
				$.param({ doctype: doctype })
		),
		"_blank",
		"noopener"
	);
};

instacertify.add_list_excel_button = function (listview) {
	if (!listview || !listview.page || listview._ic_excel) return;
	const allowed = ["Quotation", "Lead", "Customer", "Sales Invoice", "IC Quotation Template"];
	if (!allowed.includes(listview.doctype) || !instacertify.user_can_export()) return;
	listview._ic_excel = 1;
	listview.page.add_button(__("Download Excel"), () => {
		instacertify.download_list_excel(listview.doctype);
	});
};

instacertify.download_doc_pdf = function (doctype, name) {
	frappe.show_alert({ message: __("Preparing the PDF…"), indicator: "blue" });
	const method =
		doctype === "Quotation"
			? "instacertify.utils.pdf.download_quotation_pdf"
			: "frappe.utils.print_format.download_pdf";
	const params =
		doctype === "Quotation"
			? `name=${encodeURIComponent(name)}`
			: `doctype=${encodeURIComponent(doctype)}&name=${encodeURIComponent(name)}&no_letterhead=0`;
	window.open(frappe.urllib.get_full_url(`/api/method/${method}?${params}`), "_blank", "noopener");
};

/** Keep one side menu while moving between pages. It only changes when a workspace is opened. */
instacertify.pin_home_sidebar = function () {
	const sidebar = frappe.app && frappe.app.sidebar;
	if (!sidebar || sidebar.__ic_pinned) return;
	const home =
		(frappe.boot.instacertify && frappe.boot.instacertify.default_workspace) || "Instacertify Home";
	const known = frappe.boot.workspace_sidebar_item || {};
	if (!known[home.toLowerCase()]) return;
	sidebar.__ic_pinned = true;
	sidebar.resolve_sidebar = function () {
		return this.sidebar_title || home;
	};
	sidebar.show_sidebar_for_module = function () {
		this.set_active_workspace_item();
	};
	const route = frappe.get_route ? frappe.get_route() : [];
	const on_workspace = route.length === 2 && route[0] === "Workspaces" && known[String(route[1]).toLowerCase()];
	if (!on_workspace && sidebar.sidebar_title !== home) {
		try {
			sidebar.setup(home);
			sidebar.set_active_workspace_item();
		} catch (e) {
			/* keep the native sidebar */
		}
	}
};

instacertify.ROW_ICONS = {
	view: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
	download:
		'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 21h16"/></svg>',
	filter:
		'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M7 12h10"/><path d="M10 18h4"/></svg>',
};

instacertify.ROW_ACTION_DOCTYPES = {
	Quotation: [__("View quote"), __("Download quote PDF")],
	"Sales Invoice": [__("View invoice"), __("Download invoice PDF")],
};

/** View and download icons at the end of each quotation / invoice row. */
instacertify.decorate_doc_list = function (listview) {
	if (!listview || !listview.doctype || !listview.$result) return;
	const doctype = listview.doctype;
	const labels = instacertify.ROW_ACTION_DOCTYPES[doctype];
	if (!labels) return;
	listview.$result.addClass("ic-has-row-actions");
	if (!listview._ic_row_actions_bound) {
		listview._ic_row_actions_bound = 1;
		listview.$result.on("click", ".ic-row-actions button", function (e) {
			e.preventDefault();
			e.stopPropagation();
			const name = this.getAttribute("data-name");
			if (!name) return;
			if (this.classList.contains("ic-row-view")) instacertify.open_doc_preview(doctype, name);
			else instacertify.download_doc_pdf(doctype, name);
		});
	}
	listview.$result.find(".list-row-container").each(function () {
		const row = this;
		const right = row.querySelector(".list-row .level-right");
		if (!right) return;
		if (right.querySelector(".ic-row-actions")) return;
		const actions = document.createElement("span");
		actions.className = "ic-row-actions";
		const named = row.querySelector(".list-row-checkbox[data-name]") || row.querySelector("a[data-name]");
		const name = named && named.getAttribute("data-name");
		if (!name) return;
		const safe = frappe.utils.escape_html(name);
		actions.innerHTML =
			`<button type="button" class="ic-row-btn ic-row-view" data-name="${safe}" title="${labels[0]}" aria-label="${labels[0]}">${instacertify.ROW_ICONS.view}</button>` +
			`<button type="button" class="ic-row-btn ic-row-pdf" data-name="${safe}" title="${labels[1]}" aria-label="${labels[1]}">${instacertify.ROW_ICONS.download}</button>`;
		right.prepend(actions);
	});
};

/** Filters that stay in view on a list. Any other list keeps its first three. */
instacertify.LIST_KEEP_FILTERS = {
	Lead: ["title", "ic_lead_source_detail", "ic_project_type"],
	Quotation: ["customer_name", "name", "transaction_date"],
};

/** Plain words in the search box of the main lists. */
instacertify.LIST_SEARCH_HINTS = {
	Lead: ["title", __("Search lead or company")],
	Quotation: ["customer_name", __("Search customer")],
};

/**
 * One slim filter row on a list. The fields in `keep` stay in view; the rest open with "More filters".
 * A field that already holds a value is always shown, so a filtered list never looks unfiltered.
 */
instacertify.slim_list_filters = function (listview, keep) {
	const form = listview && listview.page && listview.page.page_form;
	if (!form || !form.length) return;
	const std = form.find(".standard-filter-section");
	const controls = std.children(".frappe-control");
	if (!controls.length) return;
	form.addClass("ic-slim-filters");
	const preset = keep && keep.length ? keep : instacertify.LIST_KEEP_FILTERS[listview.doctype];
	const wanted =
		preset && preset.length
			? preset
			: controls
					.slice(0, 3)
					.map((i, el) => el.getAttribute("data-fieldname"))
					.get();
	controls.each(function () {
		const at = wanted.indexOf(this.getAttribute("data-fieldname"));
		this.classList.toggle("ic-keep", at >= 0);
		this.classList.toggle("ic-keep-first", at === 0);
		this.style.order = at >= 0 ? String(at - wanted.length) : "";
	});
	const hint = instacertify.LIST_SEARCH_HINTS[listview.doctype];
	const hinted = hint && listview.page.fields_dict && listview.page.fields_dict[hint[0]];
	if (hinted && hinted.$input) hinted.$input.attr("placeholder", hint[1]);
	if (controls.length > wanted.length && !form.find(".ic-more-filters").length) {
		const btn = $(
			`<button type="button" class="btn btn-default btn-sm ic-more-filters" aria-expanded="false">${instacertify.ROW_ICONS.filter}<span>${__(
				"More filters"
			)}</span></button>`
		);
		btn.on("click", () => {
			const open = !form.hasClass("ic-filters-open");
			form.toggleClass("ic-filters-open", open);
			btn.attr("aria-expanded", open ? "true" : "false");
			btn.find("span").text(open ? __("Fewer filters") : __("More filters"));
		});
		const host = form.find(".filter-section");
		if (host.length) host.prepend(btn);
		else std.after(btn);
	}
	instacertify.mark_used_filters(listview);
};

instacertify.mark_used_filters = function (listview) {
	const form = listview && listview.page && listview.page.page_form;
	if (!form || !form.hasClass("ic-slim-filters")) return;
	const fields = (listview.page && listview.page.fields_dict) || {};
	Object.keys(fields).forEach((fieldname) => {
		const field = fields[fieldname];
		if (!field || !field.$wrapper) return;
		let value = "";
		try {
			value = field.get_value ? field.get_value() : "";
		} catch (e) {
			value = "";
		}
		field.$wrapper.toggleClass("ic-has-value", !!value);
	});
};

/** Run once: every list gets a slim filter row, and quote / invoice rows get their icons as the rows are drawn. */
instacertify.patch_list_view = function () {
	const BaseList = frappe.views && frappe.views.BaseList;
	const ListView = frappe.views && frappe.views.ListView;
	if (BaseList && !BaseList.prototype.__ic_patched) {
		BaseList.prototype.__ic_patched = true;
		const setup_filter_area = BaseList.prototype.setup_filter_area;
		BaseList.prototype.setup_filter_area = function () {
			const result = setup_filter_area.apply(this, arguments);
			try {
				instacertify.slim_list_filters(this);
			} catch (e) {
				/* never block a list from opening */
			}
			return result;
		};
		const toggle_result_area = BaseList.prototype.toggle_result_area;
		BaseList.prototype.toggle_result_area = function () {
			const result = toggle_result_area.apply(this, arguments);
			try {
				instacertify.mark_used_filters(this);
			} catch (e) {
				/* ignore */
			}
			return result;
		};
	}
	if (ListView && !ListView.prototype.__ic_rows_patched) {
		ListView.prototype.__ic_rows_patched = true;
		const render_list = ListView.prototype.render_list;
		ListView.prototype.render_list = function () {
			const result = render_list.apply(this, arguments);
			try {
				instacertify.decorate_doc_list(this);
				instacertify.add_list_excel_button(this);
			} catch (e) {
				/* never block a list from drawing */
			}
			return result;
		};
	}
};

/** Long quotation blocks that start folded. Click the heading to open; the choice is remembered. */
instacertify.QUOTE_FOLDED_SECTIONS = ["ic_section_policies", "ic_section_terms"];

instacertify.fold_quotation_sections = function (frm) {
	if (!frm || !frm.fields_dict) return;
	instacertify.QUOTE_FOLDED_SECTIONS.forEach((fieldname) => {
		const section = frm.fields_dict[fieldname];
		if (!section || !section.head || !section.body || typeof section.collapse !== "function") return;
		const key = "ic-quote-fold-" + fieldname;
		if (!section.__ic_fold) {
			section.__ic_fold = 1;
			if (!section.df.collapsible) {
				section.head.addClass("collapsible").attr("tabindex", 0);
				section.head.on("click", () => section.collapse());
				section.head.on("keydown", (e) => {
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault();
						section.collapse();
					}
				});
				if (section.indicator) section.indicator.show();
			}
			section.head.attr("data-ic-hint", __("Click to open"));
			section.head.on("click keydown", () => {
				setTimeout(() => {
					try {
						localStorage.setItem(key, section.body.hasClass("hide") ? "closed" : "open");
					} catch (e) {
						/* ignore */
					}
				}, 0);
			});
		}
		if (frm.__ic_fold_doc === frm.doc.name) return;
		let saved = "";
		try {
			saved = localStorage.getItem(key) || "";
		} catch (e) {
			saved = "";
		}
		// Start open. A section stays open unless this browser has closed it.
		section.collapse(saved === "closed");
	});
	frm.__ic_fold_doc = frm.doc.name;
};

frappe.ui.form.on("Quotation", {
	refresh(frm) {
		instacertify.fold_quotation_sections(frm);
	},
});

$(document).on("sidebar-expand.icSidebar", function () {
	setTimeout(() => instacertify.sync_sidebar_icons(), 20);
});

$(document).on("keydown.icDeskSearch", function (e) {
	const key = (e.key || "").toLowerCase();
	if (!((e.ctrlKey || e.metaKey) && key === "k")) return;
	const input = document.querySelector("#navbar-search");
	if (!input) return;
	e.preventDefault();
	input.focus();
	if (typeof input.select === "function") input.select();
});

/** Never leave users on the generic ERPNext Home workspace (wrong landing / empty). */
$(document).on("page-change", function () {
	try {
		instacertify.enable_full_width_desk();
		instacertify.polish_desk_search();
		instacertify.install_password_menu();
		instacertify.install_chat_menu();
		instacertify.install_chat_dock();
		instacertify.sync_sidebar_icons();
		instacertify.pin_home_sidebar();
		instacertify.patch_list_view();
		const route = frappe.get_route ? frappe.get_route() : [];
		if (
			(route[0] === "Workspaces" && (route[1] === "Home" || route[1] === "Welcome Workspace")) ||
			(route[0] === "workspace" && (!route[1] || route[1] === "Home")) ||
			route[0] === "workspace" ||
			route[0] === "workspaces" ||
			route[0] === "desktop"
		) {
			instacertify.go_home();
		}
	} catch (e) {
		/* ignore */
	}
});

/** Open a new Helpdesk Ticket with CRM context defaults. */
instacertify.raise_helpdesk_ticket = function (defaults) {
	defaults = defaults || {};
	frappe.new_doc("Helpdesk Ticket", defaults);
};

/** Quick expense filing dialog — travel / petty / office for every user. */
instacertify.open_expense_file = function (opts) {
	opts = opts || {};
	const d = new frappe.ui.Dialog({
		title: __("File an Expense"),
		fields: [
			{
				fieldname: "title",
				fieldtype: "Data",
				label: __("Title"),
				reqd: 1,
				default: opts.title || "",
			},
			{
				fieldname: "category",
				fieldtype: "Select",
				label: __("Category"),
				options: "Travel\nPetty Cash\nOffice\nConveyance\nLodging\nMeals\nCommunication\nOther",
				reqd: 1,
				default: opts.category || "Travel",
			},
			{
				fieldname: "expense_date",
				fieldtype: "Date",
				label: __("Expense Date"),
				reqd: 1,
				default: frappe.datetime.get_today(),
			},
			{
				fieldname: "amount",
				fieldtype: "Currency",
				label: __("Amount"),
				reqd: 1,
			},
			{
				fieldname: "payment_mode",
				fieldtype: "Select",
				label: __("Paid By"),
				options: "Self\nCompany Card\nAdvance\nOther",
				default: "Self",
			},
			{
				fieldname: "description",
				fieldtype: "Small Text",
				label: __("Description"),
				reqd: 1,
			},
			{
				fieldname: "receipt",
				fieldtype: "Attach",
				label: __("Receipt / Bill"),
				description: __(
					"Select from My Device or File Library (internal drive). No web / Drive URLs."
				),
				options: instacertify.attach_options,
			},
			{
				fieldname: "project",
				fieldtype: "Link",
				label: __("Project (optional)"),
				options: "Project",
			},
		],
		primary_action_label: __("Save Expense"),
		primary_action(values) {
			frappe.call({
				method: "instacertify.expenses.api.create_expense_claim",
				args: values,
				freeze: true,
				freeze_message: __("Saving expense…"),
				callback(r) {
					d.hide();
					const name = r.message && r.message.name;
					frappe.show_alert({
						message: __("Expense saved: {0}", [name || ""]),
						indicator: "green",
					});
					if (opts.on_done) opts.on_done(name);
					else if (name) frappe.set_route("Form", "IC Expense Claim", name);
				},
			});
		},
	});
	d.$wrapper.find(".modal-footer").prepend(
		`<button type="button" class="btn btn-default btn-sm ic-open-expense-list" style="margin-right:auto;">${__("My Expenses")}</button>`
	);
	d.$wrapper.find(".ic-open-expense-list").on("click", () => {
		d.hide();
		frappe.set_route("List", "IC Expense Claim");
	});
	d.show();
	instacertify.add_file_manager_hint(d, "receipt");
};

/** Upload dialog → create/update IC Quotation Template with format file. */
instacertify.open_quote_format_upload = function (opts) {
	opts = opts || {};
	const d = new frappe.ui.Dialog({
		title: __("Upload Quote Format / Template"),
		fields: [
			{
				fieldname: "template_name",
				fieldtype: "Data",
				label: __("Template Name"),
				reqd: 1,
				default: opts.template_name || "",
			},
			{
				fieldname: "quotation_type",
				fieldtype: "Select",
				label: __("Quote Type"),
				options: "Consulting\nTesting\nRenewal\nOther",
				reqd: 1,
				default: opts.quotation_type || "Consulting",
			},
			{
				fieldname: "service_family",
				fieldtype: "Data",
				label: __("Service Family / Subtype"),
				description: __("e.g. BIS CRS, TEC, EMC"),
			},
			{
				fieldname: "file",
				fieldtype: "Attach",
				label: __("Quote Format File"),
				reqd: 1,
				description: __(
					"Select PDF/DOCX from My Device or File Library. For bulk create, use CSV/Excel import on Quote Format Library."
				),
				options: instacertify.attach_options,
			},
			{
				fieldname: "template_notes",
				fieldtype: "Small Text",
				label: __("Notes"),
			},
		],
		primary_action_label: __("Save to Library"),
		primary_action(values) {
			frappe.call({
				method: "instacertify.setup.library_upload.create_quote_format_from_upload",
				args: {
					template_name: values.template_name,
					quotation_type: values.quotation_type,
					file_url: values.file,
					service_family: values.service_family,
					template_notes: values.template_notes,
				},
				freeze: true,
				freeze_message: __("Saving quote format…"),
				callback(r) {
					d.hide();
					frappe.show_alert({
						message: __("Quote format saved: {0}", [r.message.template]),
						indicator: "green",
					});
					if (opts.on_done) opts.on_done(r.message.template);
					else frappe.set_route("Form", "IC Quotation Template", r.message.template);
				},
			});
		},
	});
	d.$wrapper.find(".modal-footer").prepend(
		`<span class="ic-dl-quote-tpl-wrap" style="margin-right:auto;display:inline-flex;gap:6px;">
			<button type="button" class="btn btn-default btn-sm ic-dl-quote-xlsx">${__("Excel Template")}</button>
			<button type="button" class="btn btn-default btn-sm ic-dl-quote-csv">${__("CSV Template")}</button>
		</span>`
	);
	function dl(fmt) {
		frappe.call({
			method: "instacertify.setup.library_upload.download_quote_format_upload_template",
			args: { fmt },
			callback(r) {
				const m = r.message || {};
				if (m.file_url) window.open(m.file_url, "_blank");
			},
		});
	}
	d.$wrapper.find(".ic-dl-quote-xlsx").on("click", () => dl("xlsx"));
	d.$wrapper.find(".ic-dl-quote-csv").on("click", () => dl("csv"));
	d.show();
	instacertify.add_file_manager_hint(d, "file");
};

/** Upload dialog → create/update IC Laboratory with name + scope file / spreadsheet. */
instacertify.open_laboratory_upload = function (opts) {
	opts = opts || {};
	const d = new frappe.ui.Dialog({
		title: __("Upload Laboratory / Scope"),
		fields: [
			{
				fieldname: "laboratory_name",
				fieldtype: "Data",
				label: __("Laboratory Name"),
				reqd: 1,
				default: opts.laboratory_name || "",
			},
			{
				fieldname: "status",
				fieldtype: "Select",
				label: __("Status"),
				options: "Active\nInactive",
				default: opts.status || "Active",
			},
			{
				fieldname: "location",
				fieldtype: "Data",
				label: __("Location"),
				default: opts.location || "",
			},
			{
				fieldname: "city",
				fieldtype: "Data",
				label: __("City"),
				default: opts.city || "",
			},
			{
				fieldname: "address",
				fieldtype: "Small Text",
				label: __("Address"),
				default: opts.address || "",
			},
			{
				fieldname: "accreditation_scope",
				fieldtype: "Small Text",
				label: __("Accreditation Scope (text)"),
				description: __("Describe tests / standards covered — editable later on the form"),
				default: opts.accreditation_scope || "",
			},
			{
				fieldname: "accreditation_details",
				fieldtype: "Small Text",
				label: __("Accreditation Details"),
				default: opts.accreditation_details || "",
			},
			{
				fieldname: "scope_file",
				fieldtype: "Attach",
				label: __("Scope Sheet / PDF / CSV / Excel"),
				description: __(
					"PDF attaches as scope sheet. CSV/Excel also fills the pricing table (test rows)."
				),
				options: instacertify.attach_options,
			},
			{
				fieldname: "import_scopes_from_file",
				fieldtype: "Check",
				label: __("Import scope rows from CSV/Excel"),
				default: 1,
			},
			{
				fieldname: "contact_person",
				fieldtype: "Data",
				label: __("Contact Person"),
				default: opts.contact_person || "",
			},
			{
				fieldname: "contact_designation",
				fieldtype: "Data",
				label: __("Designation"),
				description: __("e.g. Quality Manager, Lab In-charge"),
				default: opts.contact_designation || "",
			},
			{
				fieldname: "email",
				fieldtype: "Data",
				label: __("Email"),
				options: "Email",
				default: opts.email || "",
			},
			{
				fieldname: "phone",
				fieldtype: "Data",
				label: __("Phone"),
				options: "Phone",
				default: opts.phone || "",
			},
			{
				fieldname: "website",
				fieldtype: "Data",
				label: __("Website"),
				options: "URL",
				default: opts.website || "",
			},
		],
		primary_action_label: __("Save to Library"),
		primary_action(values) {
			// Attach fields can lag — read from the control directly
			const scope_file =
				(d.get_value && d.get_value("scope_file")) ||
				(values && values.scope_file) ||
				"";
			values = Object.assign({}, values, { scope_file });
			if (!values.accreditation_scope && !values.scope_file) {
				frappe.msgprint(__("Add scope text or upload a scope file (PDF / CSV / Excel)."));
				return;
			}
			frappe.call({
				method: "instacertify.setup.library_upload.create_laboratory_from_upload",
				args: values,
				freeze: true,
				freeze_message: __("Saving laboratory…"),
				callback(r) {
					d.hide();
					const m = r.message || {};
					let msg = __("Laboratory saved: {0}", [m.laboratory_name]);
					if (m.scopes_imported || m.scopes_updated) {
						msg +=
							" — " +
							__("scopes +{0} / updated {1}", [
								m.scopes_imported || 0,
								m.scopes_updated || 0,
							]);
					}
					frappe.show_alert({ message: msg, indicator: "green" });
					if (opts.on_done) opts.on_done(m.laboratory);
					else frappe.set_route("Form", "IC Laboratory", m.laboratory);
				},
			});
		},
	});
	d.$wrapper.find(".modal-footer").prepend(
		`<span style="margin-right:auto;display:flex;gap:6px;">
			<button type="button" class="btn btn-default btn-sm ic-dl-lab-xlsx">${__("Excel Template")}</button>
			<button type="button" class="btn btn-default btn-sm ic-dl-lab-csv">${__("CSV Template")}</button>
		</span>`
	);
	const dl = (fmt) => {
		frappe.call({
			method: "instacertify.setup.library_upload.download_lab_scope_template",
			args: { fmt },
			callback(r) {
				const m = r.message || {};
				if (m.file_url) window.open(m.file_url, "_blank");
			},
		});
	};
	d.$wrapper.find(".ic-dl-lab-xlsx").on("click", () => dl("xlsx"));
	d.$wrapper.find(".ic-dl-lab-csv").on("click", () => dl("csv"));
	d.show();
	instacertify.add_file_manager_hint(d, "scope_file");
};

/** Inline bar above Scope of Accreditation table — bulk Excel/CSV upload. */
instacertify.render_lab_scope_bulk_bar = function (frm) {
	if (!frm || !frm.fields_dict || !frm.fields_dict.test_scopes) return;
	const $wrap = frm.fields_dict.test_scopes.$wrapper;
	$wrap.find(".ic-lab-bulk-bar").remove();
	const $bar = $(`
		<div class="ic-lab-bulk-bar" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 10px;padding:10px 12px;border:1.5px solid #8eafc0;border-radius:10px;background:#f5fafc;">
			<div style="flex:1;min-width:200px">
				<div style="font-weight:650;color:#065175;font-size:13px">${__("Bulk upload scope")}</div>
				<div class="text-muted" style="font-size:12px;line-height:1.35">${__(
					"Add many tests at once from an Excel sheet or CSV file (prices included)."
				)}</div>
			</div>
			<button type="button" class="btn btn-sm btn-default ic-lab-dl-xlsx">${__("Excel Template")}</button>
			<button type="button" class="btn btn-sm btn-default ic-lab-dl-csv">${__("CSV Template")}</button>
			<button type="button" class="btn btn-sm btn-primary ic-lab-bulk-upload">${__("Upload Excel / CSV")}</button>
		</div>
	`);
	$wrap.prepend($bar);
	$bar.find(".ic-lab-bulk-upload").on("click", () => {
		if (frm.is_new()) {
			frappe.msgprint(__("Save the Laboratory first, then bulk-upload scope rows."));
			return;
		}
		instacertify.open_lab_scope_bulk_upload({
			laboratory: frm.doc.name,
			laboratory_name: frm.doc.laboratory_name,
			on_done() {
				frm.reload_doc();
			},
		});
	});
	const dl = (fmt) => {
		frappe.call({
			method: "instacertify.setup.library_upload.download_lab_scope_template",
			args: { fmt },
			callback(r) {
				const m = r.message || {};
				if (m.file_url) window.open(m.file_url, "_blank");
			},
		});
	};
	$bar.find(".ic-lab-dl-xlsx").on("click", () => dl("xlsx"));
	$bar.find(".ic-lab-dl-csv").on("click", () => dl("csv"));
};

instacertify.open_lab_scope_csv_import = function (frm) {
	instacertify.open_lab_scope_bulk_upload({
		laboratory: frm && frm.doc ? frm.doc.name : "",
		laboratory_name: frm && frm.doc ? frm.doc.laboratory_name : "",
		on_done() {
			if (frm && frm.reload_doc) frm.reload_doc();
		},
	});
};

/** Bulk upload lab scope rows from Excel/CSV — one lab or multi-lab via laboratory_name column. */
instacertify.open_lab_scope_bulk_upload = function (opts) {
	opts = opts || {};
	const fixed_lab = (opts.laboratory || "").trim();
	const d = new frappe.ui.Dialog({
		title: __("Bulk Upload Lab Scope (Excel / CSV)"),
		fields: [
			{
				fieldname: "help",
				fieldtype: "HTML",
				options: `<div class="ic-lab-bulk-help" style="margin-bottom:8px">
					<p style="margin:0 0 6px">${__(
						"Upload many accredited tests at once. Download the Excel or CSV template, fill rows, then import."
					)}</p>
					<p class="text-muted" style="margin:0;font-size:12px">${__(
						"Columns: laboratory_name (optional if one lab selected), test_name, applicable_standard, category, selling_price, purchase_price, currency, is_active. Matching test + standard updates the row."
					)}</p>
				</div>`,
			},
			{
				fieldname: "laboratory",
				fieldtype: "Link",
				label: __("Laboratory (optional)"),
				options: "IC Laboratory",
				default: fixed_lab || "",
				description: fixed_lab
					? __("All rows will import into this laboratory.")
					: __(
							"Leave empty to split rows by laboratory_name column (multi-lab bulk). Or pick one lab to force all rows into it."
					  ),
				read_only: fixed_lab ? 1 : 0,
			},
			{
				fieldname: "create_missing_labs",
				fieldtype: "Check",
				label: __("Create missing laboratories from laboratory_name"),
				default: 0,
				depends_on: `eval:!doc.laboratory`,
			},
			{
				fieldname: "file",
				fieldtype: "Attach",
				label: __("Excel or CSV File"),
				reqd: 1,
				description: __("Select from My Device or File Library (.xlsx / .xls / .csv)."),
				options: instacertify.attach_options,
			},
		],
		primary_action_label: __("Import Scope Rows"),
		primary_action(values) {
			const file_url =
				(d.get_value && d.get_value("file")) || (values && values.file) || "";
			if (!file_url) {
				frappe.msgprint(__("Please attach an Excel or CSV file first."));
				return;
			}
			const laboratory =
				fixed_lab ||
				(d.get_value && d.get_value("laboratory")) ||
				(values && values.laboratory) ||
				"";
			frappe.call({
				method: "instacertify.setup.library_upload.import_lab_scopes_bulk",
				args: {
					file_url,
					laboratory: laboratory || "",
					create_missing_labs: cint(
						(d.get_value && d.get_value("create_missing_labs")) ||
							(values && values.create_missing_labs) ||
							0
					),
				},
				freeze: true,
				freeze_message: __("Importing lab scope rows…"),
				callback(r) {
					d.hide();
					const m = r.message || {};
					let msg = __("Scopes: +{0} added, {1} updated", [
						m.added || 0,
						m.updated || 0,
					]);
					if (m.mode === "multi") {
						msg += " — " + __("{0} laboratories", [m.labs || 0]);
					}
					frappe.show_alert({ message: msg, indicator: "green" });
					if (opts.on_done) opts.on_done(m);
					else if (m.laboratory) {
						frappe.set_route("Form", "IC Laboratory", m.laboratory);
					} else if (m.results && m.results[0]) {
						frappe.set_route("Form", "IC Laboratory", m.results[0].laboratory);
					}
				},
			});
		},
	});
	d.$wrapper.find(".modal-footer").prepend(
		`<span style="margin-right:auto;display:flex;gap:6px;flex-wrap:wrap;">
			<button type="button" class="btn btn-default btn-sm ic-dl-scope-xlsx">${__("Download Excel Template")}</button>
			<button type="button" class="btn btn-default btn-sm ic-dl-scope-csv">${__("Download CSV Template")}</button>
		</span>`
	);
	const dl = (fmt) => {
		frappe.call({
			method: "instacertify.setup.library_upload.download_lab_scope_template",
			args: { fmt },
			callback(r) {
				const m = r.message || {};
				if (m.file_url) window.open(m.file_url, "_blank");
			},
		});
	};
	d.$wrapper.find(".ic-dl-scope-xlsx").on("click", () => dl("xlsx"));
	d.$wrapper.find(".ic-dl-scope-csv").on("click", () => dl("csv"));
	d.show();
	instacertify.add_file_manager_hint(d, "file");
};

/** Add Raise Ticket / Raise Complaint buttons on CRM forms. */
instacertify.add_helpdesk_buttons = function (frm, defaults) {
	if (frm.is_new()) return;
	frm.add_custom_button(__("Raise Complaint"), () => {
		instacertify.raise_helpdesk_ticket(
			Object.assign({ ticket_type: "Complaint", priority: "High" }, defaults || {})
		);
	}, __("Helpdesk"));
	frm.add_custom_button(__("Raise Ticket"), () => {
		instacertify.raise_helpdesk_ticket(
			Object.assign({ ticket_type: "Query", priority: "Medium" }, defaults || {})
		);
	}, __("Helpdesk"));
	frm.add_custom_button(__("View Tickets"), () => {
		const filters = {};
		if (defaults && defaults.customer) filters.customer = defaults.customer;
		if (defaults && defaults.lead) filters.lead = defaults.lead;
		if (defaults && defaults.project) filters.project = defaults.project;
		frappe.set_route("List", "Helpdesk Ticket", filters);
	}, __("Helpdesk"));
};


// Prefer light theme with Instacertify soft hue (never force dark)
(function applyInstacertifyLightTheme() {
	try {
		document.documentElement.setAttribute("data-theme", "light");
		document.documentElement.setAttribute("data-ic-theme", "light-hue");
		if (window.localStorage) {
			localStorage.setItem("theme", "light");
			localStorage.setItem("desk_theme", "light");
		}
	} catch (e) {
		/* ignore */
	}
})();

// Ensure favicon + site identity is always the circular Instacertify mark
(function setInstacertifyFavicon() {
	const favicon = (instacertify.brand && instacertify.brand.favicon) ||
		"/assets/instacertify/images/favicon-32.png";
	const icon48 = (instacertify.brand && instacertify.brand.icon) ||
		"/assets/instacertify/images/favicon-48.png";
	const apple = "/assets/instacertify/images/apple-touch-icon.png";
	const ico = "/assets/instacertify/images/favicon.ico";

	function upsertLink(rel, href, attrs) {
		attrs = attrs || {};
		let link = document.querySelector(`link[rel='${rel}']${attrs.sizes ? `[sizes='${attrs.sizes}']` : ""}`);
		if (!link) {
			// also match shortcut icon / generic icon
			link = Array.from(document.querySelectorAll("link[rel]")).find((el) => {
				const r = (el.getAttribute("rel") || "").toLowerCase();
				return r === rel || r.split(/\s+/).includes(rel);
			});
		}
		if (!link) {
			link = document.createElement("link");
			link.rel = rel;
			document.head.appendChild(link);
		}
		link.href = href;
		if (attrs.type) link.type = attrs.type;
		if (attrs.sizes) link.setAttribute("sizes", attrs.sizes);
	}

	upsertLink("icon", favicon, { type: "image/png", sizes: "32x32" });
	upsertLink("shortcut icon", favicon, { type: "image/png" });
	upsertLink("apple-touch-icon", apple, { sizes: "180x180" });

	// Extra ico for older browsers
	let icoLink = document.querySelector("link[rel='icon'][sizes='any']");
	if (!icoLink) {
		icoLink = document.createElement("link");
		icoLink.rel = "icon";
		icoLink.setAttribute("sizes", "any");
		document.head.appendChild(icoLink);
	}
	icoLink.href = ico;

	// App name meta
	function upsertMeta(name, content, prop) {
		const sel = prop ? `meta[property='${prop}']` : `meta[name='${name}']`;
		let m = document.querySelector(sel);
		if (!m) {
			m = document.createElement("meta");
			if (prop) m.setAttribute("property", prop);
			else m.setAttribute("name", name);
			document.head.appendChild(m);
		}
		m.setAttribute("content", content);
	}
	upsertMeta("application-name", "Instacertify");
	upsertMeta("apple-mobile-web-app-title", "Instacertify");
	upsertMeta(null, "Instacertify", "og:site_name");
	upsertMeta(null, icon48, "og:image");

	if (document.title === "Frappe" || document.title === "ERPNext" || !document.title) {
		document.title = "Instacertify";
	}
})();

/** Home greeting + navbar: use circular favicon as icon logo. */
instacertify.apply_favicon_brand_icons = function (root) {
	const iconSrc = (instacertify.brand && (instacertify.brand.icon || instacertify.brand.favicon)) ||
		"/assets/instacertify/images/favicon-48.png";
	const scope = root || document;
	try {
		scope.querySelectorAll(".ic-greeting-brand").forEach((brand) => {
			if (brand.querySelector(".ic-home-brand-icon")) {
				const img = brand.querySelector(".ic-home-brand-icon");
				if (img && img.getAttribute("src") !== iconSrc) img.setAttribute("src", iconSrc);
				return;
			}
			const img = document.createElement("img");
			img.className = "ic-home-brand-icon";
			img.src = iconSrc;
			img.width = 48;
			img.height = 48;
			img.alt = "Instacertify";
			const text = Array.from(brand.childNodes).filter(
				(n) => !(n.nodeType === 1 && n.classList && n.classList.contains("ic-home-brand-icon"))
			);
			brand.innerHTML = "";
			brand.appendChild(img);
			const wrap = document.createElement("span");
			wrap.className = "ic-greeting-brand-text";
			text.forEach((n) => wrap.appendChild(n));
			if (!wrap.textContent.trim()) {
				wrap.innerHTML = 'Insta<span>certify</span>';
			}
			brand.appendChild(wrap);
		});
	} catch (e) {
		/* ignore */
	}
	try {
		document.querySelectorAll(
			".navbar .app-logo, .navbar .navbar-brand img, .navbar img.app-logo, .sidebar-logo img"
		).forEach((el) => {
			if (el && el.tagName === "IMG") {
				el.src = iconSrc;
			}
		});
	} catch (e) {
		/* ignore */
	}
};

(function bindFaviconBrandIcons() {
	const run = () => {
		try {
			instacertify.apply_favicon_brand_icons(document);
			const home = instacertify.query_deep && instacertify.query_deep("#ic-home-root");
			if (home && home.getRootNode && home.getRootNode() !== document) {
				instacertify.apply_favicon_brand_icons(home.getRootNode());
			}
		} catch (e) {
			/* ignore */
		}
	};
	$(document).ready(() => requestAnimationFrame(run));
	$(document).on("page-change", () => requestAnimationFrame(run));
})();

/** Show Workspace Shortcut icons inside tiles (Frappe stores icon but does not render it). */
(function patchShortcutIcons() {
	function paint() {
		if (!window.frappe || !frappe.utils || !frappe.utils.icon) return;
		document.querySelectorAll(".widget.shortcut-widget-box").forEach((el) => {
			const title = el.querySelector(".widget-title");
			if (!title || title.querySelector(".ic-shortcut-icon")) return;
			const name = (el.getAttribute("data-widget-name") || "").trim();
			let iconName = "file";
			try {
				const page = frappe.workspace && (frappe.workspace.page || frappe.workspace);
				const items =
					(page && page.shortcuts) ||
					(frappe.workspace && frappe.workspace.current_page && frappe.workspace.current_page.shortcuts) ||
					[];
				const hit = (items || []).find(
					(s) => (s.label || s.name || "") === name || __(s.label || "") === name
				);
				if (hit && hit.icon) iconName = hit.icon;
			} catch (e) {
				/* ignore */
			}
			// Fallback: map common labels
			const map = {
				Leads: "users",
				Customers: "building",
				Quotations: "file-text",
				Projects: "briefcase",
				"Project Board": "layout-grid",
				"Team Collaboration": "message-circle",
				"Team Calendar": "calendar",
				"Testing & Samples": "flask-conical",
				Laboratories: "microscope",
				"Quote Format Library": "book-open",
				"Documents Collection Sheets": "clipboard-list",
				"Document Collection Library": "folder-open",
				"Sample Dispatch Sheets": "truck",
				Helpdesk: "headset",
				"Sales Invoice": "receipt",
				"Purchase Invoice": "shopping-cart",
				Asset: "boxes",
				"GSTR-1": "badge-indian-rupee",
				"GSTR-3B": "calculator",
				"GST Settings": "settings",
				"HRMS Lifecycle": "id-card",
				"File Expense": "wallet",
				"Lead Reminders": "phone",
				"Job Applicant": "user-plus",
				"Job Offer": "file-check",
				Employee: "square-user-round",
				"Employee Onboarding": "user-star",
				"Joining Letters": "mail",
				Attendance: "calendar-check",
				"Leave Application": "plane",
				"Salary Slip": "banknote",
				"Payroll Entry": "circle-dollar-sign",
				"Expense Claim": "wallet",
				"Employee Separation": "log-out",
				"Full and Final": "scale",
			};
			if (map[name]) iconName = map[name];
			const wrap = document.createElement("span");
			wrap.className = "ic-shortcut-icon";
			wrap.setAttribute("aria-hidden", "true");
			wrap.innerHTML = frappe.utils.icon(iconName, "md");
			title.prepend(wrap);
		});
	}
	const run = () => {
		try {
			paint();
		} catch (e) {
			/* ignore */
		}
	};
	$(document).on("page-change", () => requestAnimationFrame(run));
	$(document).ready(() => requestAnimationFrame(run));
})();

/**
 * Desk-wide line icons for Previous / Next / Back / Print / Save and other actions.
 * Frappe already icons some controls; this fills gaps and keeps styling consistent.
 */
(function icActionButtonIcons() {
	const LABEL_ICONS = {
		Save: "save",
		Submit: "circle-check",
		Update: "pencil",
		Edit: "pencil",
		Amend: "rotate-ccw",
		Cancel: "x",
		Close: "x",
		Cut: "scissors",
		Minimize: "minimize-2",
		Maximize: "maximize-2",
		Expand: "expand",
		Collapse: "collapse",
		"Move Forward": "chevron-right",
		Forward: "chevron-right",
		Delete: "trash-2",
		Print: "printer",
		PDF: "file-text",
		Email: "mail",
		Reload: "refresh-cw",
		"Reload List": "refresh-cw",
		Rename: "text-cursor-input",
		Duplicate: "copy",
		New: "plus",
		Add: "plus",
		Back: "arrow-left",
		Previous: "chevron-left",
		Next: "chevron-right",
		"Previous Document": "chevron-left",
		"Next Document": "chevron-right",
		Refresh: "refresh-cw",
		Filter: "filter",
		Filters: "filter",
		Export: "download",
		Import: "upload",
		Download: "download",
		Upload: "upload",
		Share: "share-2",
		Assign: "user-plus",
		Comment: "message-circle",
		Attachments: "paperclip",
		Links: "link",
		"Show Links": "link",
		"Jump to field": "search",
		"Remind Me": "bell",
		Follow: "eye",
		Unfollow: "eye-off",
		"Copy to Clipboard": "clipboard",
		"Toggle Sidebar": "panel-left",
		Discard: "ban",
		Menu: "menu",
		Actions: "ellipsis",
		Help: "circle-question-mark",
		Settings: "settings",
		Create: "plus",
		Yes: "check",
		No: "x",
		Continue: "arrow-right",
		Confirm: "check",
		Apply: "check",
		Clear: "eraser",
		Reset: "rotate-ccw",
		Search: "search",
		"List View": "list",
		Report: "chart-bar",
		Dashboard: "layout-dashboard",
	};

	function normalizeLabel(raw) {
		if (!raw) return "";
		return String(raw)
			.replace(/\s+/g, " ")
			.trim()
			.replace(/^Add\s+.+$/i, "Add");
	}

	function iconForLabel(label) {
		const n = normalizeLabel(label);
		if (LABEL_ICONS[n]) return LABEL_ICONS[n];
		const lower = n.toLowerCase();
		for (const [k, v] of Object.entries(LABEL_ICONS)) {
			if (k.toLowerCase() === lower) return v;
		}
		if (/^add\b/i.test(n)) return "plus";
		if (/print/i.test(n)) return "printer";
		if (/email|mail/i.test(n)) return "mail";
		if (/save/i.test(n)) return "save";
		if (/submit/i.test(n)) return "circle-check";
		if (/cancel|close|discard|cut\b/i.test(n)) return /cut/i.test(n) ? "scissors" : "x";
		if (/minimize/i.test(n)) return "minimize-2";
		if (/maximize|expand/i.test(n)) return "maximize-2";
		if (/move\s*forward|forward/i.test(n)) return "chevron-right";
		if (/delete|trash/i.test(n)) return "trash-2";
		if (/reload|refresh/i.test(n)) return "refresh-cw";
		if (/previous|prev\b/i.test(n)) return "chevron-left";
		if (/^next\b/i.test(n)) return "chevron-right";
		if (/^back\b/i.test(n)) return "arrow-left";
		// Every labelled action gets an icon that says what it does.
		const hints = [
			[/whatsapp/i, "message-circle"],
			[/share/i, "share-2"],
			[/download|excel|csv|export/i, "download"],
			[/upload/i, "upload"],
			[/\bpdf\b|print/i, "printer"],
			[/copy/i, "copy"],
			[/link|portal/i, "link"],
			[/library|template/i, "file-text"],
			[/align|team|assign/i, "user-plus"],
			[/collect|document|\bdocs\b/i, "paperclip"],
			[/project|delivery|kickoff|kick off/i, "file"],
			[/invoice|payment|bill/i, "file-text"],
			[/ticket|complaint/i, "message-circle"],
			[/customer/i, "user"],
			[/lead/i, "user-plus"],
			[/quot/i, "file-text"],
			[/test|sample|\blab\b/i, "list"],
			[/arrange|section|edit/i, "pencil"],
			[/hide/i, "eye-off"],
			[/show|view|open|preview/i, "eye"],
			[/sync/i, "refresh-cw"],
			[/login|vault|password/i, "settings"],
			[/calendar|schedule|remind/i, "calendar"],
			[/filter/i, "filter"],
			[/search/i, "search"],
			[/approve|accept|\bstart\b/i, "circle-check"],
			[/revise|reject/i, "rotate-ccw"],
			[/note|remark|\blog\b|update/i, "message-circle"],
		];
		for (let i = 0; i < hints.length; i++) {
			if (hints[i][0].test(n)) return hints[i][1];
		}
		if (/^ok$/i.test(n)) return "check";
		if (/^more$/i.test(n)) return "ellipsis";
		// A real action label still gets an icon. Skip blanks and one-letter controls.
		return n.length > 2 ? "arrow-right" : null;
	}

	// Frappe 16.50+ draws buttons as .es-button; older releases use .btn.
	const BTN = ".btn, .es-button";

	function ensureIconOnButton($btn) {
		if (!$btn || !$btn.length) return;
		// Grid, editor and icon-only controls already have their own artwork.
		// Rebuilding them drops the caret, the row button, or a custom svg.
		if (
			$btn.hasClass("icon-btn") ||
			$btn.hasClass("btn-open-row") ||
			$btn.hasClass("btn-modal-close") ||
			$btn.closest(".form-grid, .grid-body, .ql-toolbar, .page-icon-group").length
		) {
			$btn.attr("data-ic-icon-for", $btn.attr("data-ic-icon-for") || "skip");
			return;
		}
		const isEs = $btn.hasClass("es-button");
		const label =
			$btn.attr("data-label") ||
			$btn.attr("aria-label") ||
			$btn.attr("title") ||
			(isEs ? $btn.children(".es-button__label").first().text() : "") ||
			$btn.text();
		const key = normalizeLabel(label);
		const $own = $btn.find(".ic-action-icon, svg.ic-action-svg");
		// Frappe redraws a button's contents when its action changes, so the marker
		// alone is not proof the icon is still there, or still the right one.
		if ($btn.attr("data-ic-icon-for") === key && ($own.length || !$btn.hasClass("ic-has-action-icon"))) {
			return;
		}
		$own.remove();
		$btn.attr("data-ic-icon-for", key);
		if ($btn.find("svg").length) {
			$btn.addClass("ic-has-action-icon");
			return;
		}
		$btn.removeClass("ic-has-action-icon");
		const iconName = iconForLabel(label);
		if (!iconName || !frappe.utils || !frappe.utils.icon) return;
		$btn.attr(
			"data-ic-tone",
			iconName === "trash-2" || iconName === "ban" ? "danger" : iconName === "circle-check" ? "ok" : "brand"
		);
		if (isEs) {
			// A bare <svg> child is what Frappe sizes, and what it swaps for the spinner while busy.
			const $label = $btn.children(".es-button__label").first();
			const $svg = $(frappe.utils.icon(iconName, "sm", "", "", "", true))
				.addClass("ic-action-svg")
				.attr("aria-hidden", "true");
			if ($label.length) $svg.insertBefore($label);
			else $btn.prepend($svg);
			$btn.addClass("ic-has-action-icon");
			return;
		}
		const $icon = $(
			`<span class="ic-action-icon" aria-hidden="true">${frappe.utils.icon(
				iconName,
				"sm",
				"",
				"",
				"",
				true
			)}</span>`
		);
		const $span = $btn.children("span.hidden-xs, span:not(.ic-action-icon)").first();
		if ($span.length || $btn.children().length) {
			// Keep whatever else is inside the button. Only a bare text label is rebuilt.
			$icon.prependTo($btn);
		} else {
			const text = ($btn.text() || "").trim();
			$btn.empty().append($icon);
			if (text) $btn.append(` <span class="ic-action-label">${frappe.utils.escape_html(text)}</span>`);
		}
		$btn.addClass("ic-has-action-icon");
		if (/previous|prev\b|^next\b|print/i.test(key)) {
			$btn.addClass("ic-nav-icon-btn");
		}
	}

	function ensureIconOnMenuItem($a) {
		if (!$a || !$a.length) return;
		if ($a.find(".menu-item-icon, .ic-action-icon").length) return;
		const label = ($a.find(".menu-item-label").text() || $a.text() || "").trim();
		const iconName = iconForLabel(label);
		if (!iconName || !frappe.utils || !frappe.utils.icon) return;
		$a.prepend(
			`<span class="menu-item-icon ic-action-icon flex align-items-center">${frappe.utils.icon(
				iconName,
				"sm",
				"",
				"",
				"",
				true
			)}</span>`
		);
	}

	function ensurePrintActionIcon(page) {
		if (!page || !page.add_action_icon) return;
		const $group = page.icon_group || (page.page_actions && page.page_actions.find(".page-icon-group"));
		if (!$group || !$group.length) return;
		if ($group.find(".ic-print-action").length) return;

		// List pages first (Quotation / Lead / Labs / etc. from home sidebar).
		// Prefer list over cur_frm — form context can linger after navigation.
		const listview = window.cur_list;
		if (listview && listview.doctype && listview.page === page) {
			const $btn = page.add_action_icon(
				"printer",
				() => {
					if (typeof listview.print_documents === "function") {
						listview.print_documents();
						return;
					}
					const names = (
						(listview.get_checked_items && listview.get_checked_items(true)) ||
						[]
					).filter(Boolean);
					if (!names.length) {
						frappe.show_alert({
							message: __("Select one or more rows to print"),
							indicator: "orange",
						});
						return;
					}
					try {
						if (frappe.BulkOperations) {
							new frappe.BulkOperations({ doctype: listview.doctype }).print(names);
							return;
						}
					} catch (e) {
						/* fall through */
					}
					frappe.set_route("print", listview.doctype, names[0]);
				},
				"ic-print-action",
				__("Print")
			);
			if ($btn && $btn.addClass) $btn.addClass("ic-print-action");
			return;
		}

		// Form print
		const frm = cur_frm;
		if (
			frm &&
			frm.page === page &&
			frappe.model.can_print_doc &&
			frappe.model.can_print_doc(frm) &&
			!(frm.is_new && frm.is_new())
		) {
			const $btn = page.add_action_icon(
				"printer",
				() => {
					if (cur_frm) cur_frm.print_doc();
				},
				"ic-print-action",
				__("Print")
			);
			if ($btn && $btn.addClass) $btn.addClass("ic-print-action");
		}
	}

	function isReloadIconBtn($b) {
		const title = (
			($b.attr("title") || "") +
			" " +
			($b.attr("aria-label") || "") +
			" " +
			($b.attr("data-original-title") || "") +
			" " +
			($b.attr("data-bs-original-title") || "")
		).toLowerCase();
		if (title.includes("reload")) return true;
		if ($b.hasClass("ic-reload-boxed")) return true;
		if ($b.find("svg.es-icon use[href*='reload'], svg.es-icon use[xlink\\:href*='reload']").length) {
			return true;
		}
		if ($b.find("svg.es-line-reload, .es-line-reload, svg[class*='reload']").length) return true;
		return false;
	}

	function stylePageIconGroup(page) {
		const $group =
			(page && (page.icon_group || (page.page_actions && page.page_actions.find(".page-icon-group")))) ||
			$(".page-head .page-icon-group").first();
		if (!$group || !$group.length) return;
		const needsCaption = $group.find(".icon-btn, button").filter(function () {
			const $b = $(this);
			const named = (
				$b.attr("aria-label") ||
				$b.attr("title") ||
				$b.attr("data-original-title") ||
				""
			).trim();
			return named && named.length <= 24 && !$b.find(".ic-icon-caption").length;
		}).length;
		if (
			$group.attr("data-ic-styled") === "1" &&
			$group.find(".icon-btn:not([data-ic-box])").length === 0 &&
			!needsCaption
		) {
			return;
		}
		$group.removeClass("hide").addClass("ic-icon-group-ready");
		const onHome = !!(
			document.getElementById("ic-home-root") ||
			(instacertify.has_home_root && instacertify.has_home_root())
		);
		if (onHome) $group.find(".ic-icon-caption").remove();
		$group.find(".icon-btn, button").each(function () {
			const $b = $(this);
			if (onHome) return;
			const caption = (
				$b.attr("aria-label") ||
				$b.attr("title") ||
				$b.attr("data-original-title") ||
				$b.attr("data-bs-original-title") ||
				""
			)
				.replace(/\s+/g, " ")
				.trim();
			if (caption && caption.length <= 24 && !$b.find(".ic-icon-caption").length) {
				if (!$b.attr("aria-label")) $b.attr("aria-label", caption);
				$b.append(
					`<span class="ic-icon-caption">${frappe.utils.escape_html(caption)}</span>`
				);
			}
			// Kept as an attribute: the "anything left to do?" checks below read it with a selector.
			if ($b.attr("data-ic-box") === "1") return;
			const reload = isReloadIconBtn($b);
			$b.removeClass("text-muted hide").addClass("ic-line-icon-btn");
			if (reload) $b.addClass("ic-reload-boxed");
			$b.attr("data-ic-box", "1");
		});
		$group.attr("data-ic-styled", "1");
	}

	function decoratePage(page) {
		if (!page) return;
		try {
			ensureIconOnButton(page.btn_primary);
			ensureIconOnButton(page.btn_secondary);
			(page.page_actions || $()).find(BTN).each(function () {
				ensureIconOnButton($(this));
			});
			(page.menu || $()).find("a.dropdown-item, a.grey-link").each(function () {
				ensureIconOnMenuItem($(this));
			});
			(page.actions || $()).find("a.dropdown-item, a.grey-link").each(function () {
				ensureIconOnMenuItem($(this));
			});
			stylePageIconGroup(page);
			ensurePrintActionIcon(page);
			const $g =
				page.icon_group || (page.page_actions && page.page_actions.find(".page-icon-group"));
			if ($g && $g.length && $g.find(".icon-btn:not([data-ic-box]), button:not([data-ic-box])").length) {
				$g.removeAttr("data-ic-styled");
				stylePageIconGroup(page);
			}
			$(".modal.show .btn-modal-close, .modal.show .btn-modal-minimize, .modal.show .btn[data-label='Cut'], .modal.show button[title='Cut'], .modal.show button[aria-label='Cut']").each(
				function () {
					const $b = $(this);
					$b.addClass("ic-line-icon-btn");
					ensureIconOnButton($b);
				}
			);
		} catch (e) {
			/* ignore */
		}
	}

	function decorateAll() {
		if (!window.frappe) return;
		if (frappe.container && frappe.container.page && frappe.container.page.page) {
			decoratePage(frappe.container.page.page);
		}
		if (cur_page && cur_page.page) decoratePage(cur_page.page);
		if (cur_frm && cur_frm.page) decoratePage(cur_frm.page);
		if (window.cur_list && cur_list.page) decoratePage(cur_list.page);
		stylePageIconGroup(null);
		$(".modal.show, .modal.in")
			.find(BTN)
			.each(function () {
				ensureIconOnButton($(this));
			});
		$(".page-container:not(.hide)")
			.find(
				".page-head .page-actions, .standard-actions, .layout-main-section, .ic-flow-bar, .ic-quote-cmd, .ic-cust-actions, .ic-doclib"
			)
			.find(BTN)
			.each(function () {
				ensureIconOnButton($(this));
			});
		$(
			".page-container:not(.hide) .page-head .dropdown-menu a.dropdown-item:not(.ic-has-action-icon), .page-container:not(.hide) .page-head .dropdown-menu a.grey-link:not(.ic-has-action-icon)"
		).each(function () {
			ensureIconOnMenuItem($(this));
		});
	}

	let _icDecorateRaf = 0;
	const schedule = () => {
		if (_icDecorateRaf) return;
		_icDecorateRaf = requestAnimationFrame(() => {
			_icDecorateRaf = 0;
			decorateAll();
		});
	};

	function needsDecoration() {
		const $head = $(".page-container:not(.hide) .page-head").first();
		if (!$head.length) return false;
		if ($head.find(".page-icon-group .icon-btn:not([data-ic-box])").length) return true;
		if ($head.find(".page-actions").find(BTN).not("[data-ic-icon-for]").length) return true;
		const $body = $(".page-container:not(.hide) .layout-main-section, .page-container:not(.hide) .ic-flow-bar");
		return !!$body.find(BTN).not("[data-ic-icon-for]").length;
	}

	// The icon goes in while Frappe is still building the button, so the page head is
	// drawn once at its final width instead of widening a moment after it appears.
	function decorateAtSource() {
		const proto = frappe.ui && frappe.ui.Page && frappe.ui.Page.prototype;
		if (!proto || typeof proto.set_action !== "function" || proto.set_action.__ic_wrapped) return;
		const original = proto.set_action;
		proto.set_action = function (btn) {
			const out = original.apply(this, arguments);
			try {
				ensureIconOnButton(btn && btn.jquery ? btn : $(btn));
			} catch (e) {
				/* the later pass picks it up */
			}
			return out;
		};
		proto.set_action.__ic_wrapped = true;
	}
	decorateAtSource();

	$(document).on("page-change form-refresh list_view_rendered", () => {
		if (needsDecoration()) schedule();
	});
	$(document).on("shown.bs.modal", schedule);
	$(document).ready(() => {
		decorateAtSource();
		schedule();
	});

	// Lightweight post-AJAX check only when undecorated controls actually appear
	let _icAfterAjaxArmed = false;
	if (frappe.after_ajax) {
		frappe.after_ajax(() => {
			if (_icAfterAjaxArmed) return;
			_icAfterAjaxArmed = true;
			requestAnimationFrame(() => {
				_icAfterAjaxArmed = false;
				if (needsDecoration()) schedule();
			});
		});
	}
})();

instacertify.greeting = function (fullName) {
	const hour = moment().hour();
	let greet = __("Good Evening");
	if (hour < 12) greet = __("Good Morning");
	else if (hour < 17) greet = __("Good Afternoon");
	return `${greet}, ${fullName || frappe.session.user_fullname}`;
};

instacertify.render_home_banner = function (wrapper) {
	// Prefer the Custom HTML Block home dashboard when present (incl. shadow DOM).
	if (!wrapper || wrapper.find("#ic-home-root, .ic-greeting").length || instacertify.has_home_root()) {
		instacertify.bind_summary_card_clicks(document);
		try {
			instacertify.apply_favicon_brand_icons(document);
		} catch (e) {
			/* ignore */
		}
		return;
	}
	const icon = frappe.utils.escape_html(instacertify.brand.icon || instacertify.brand.favicon);
	const html = `
		<div class="ic-greeting">
			<div class="ic-greeting-brand">
				<img class="ic-home-brand-icon" src="${icon}" width="48" height="48" alt="Instacertify" />
				<span class="ic-greeting-brand-text">Insta<span>certify</span></span>
			</div>
			<h2>${frappe.utils.escape_html(instacertify.greeting())}</h2>
			<div class="ic-datetime">
				<span class="ic-date">${moment().format("dddd, D MMMM YYYY")}</span>
				&nbsp;·&nbsp;
				<span class="ic-time">${moment().format("h:mm A")}</span>
			</div>
		</div>
		<div class="ic-summary-grid" id="ic-summary-grid"></div>
		<div class="ic-project-section-head">
			<h3>${__("Ongoing Projects")}</h3>
			<a class="ic-view-all" href="/app/project-board">${__("Open tile board")}</a>
		</div>
		<div class="ic-project-grid" id="ic-project-grid"></div>
	`;
	wrapper.prepend(html);

	setInterval(() => {
		wrapper.find(".ic-time").text(moment().format("h:mm A"));
		wrapper.find(".ic-greeting h2").text(instacertify.greeting());
	}, 30000);

	instacertify.load_summary_cards();
	instacertify.load_project_cards();
};

/** KPI tile → filtered list. Used by Home summary cards and workspace HTML. */
instacertify.kpi_routes = function () {
	const today = frappe.datetime.get_today();
	const week_start = frappe.datetime.add_days(today, -6);
	const month_start = moment(today).startOf("month").format("YYYY-MM-DD");
	const deadline_end = frappe.datetime.add_days(today, 14);
	const amc_end = frappe.datetime.add_days(today, 31);
	return {
		"New Leads": { doctype: "Lead", filters: { status: "Lead" } },
		"Active Leads": {
			doctype: "Lead",
			filters: { status: ["in", ["Open", "Replied", "Opportunity"]] },
		},
		"Leads to Contact": {
			doctype: "Lead",
			filters: {
				status: ["not in", ["Converted", "Do Not Contact"]],
				// "between" leaves out leads with no contact date, so the list matches the count.
				ic_next_contact_date: ["between", ["2000-01-01", today]],
			},
		},
		"Leads This Week": { doctype: "Lead", filters: { creation: [">=", week_start] } },
		"Leads This Month": { doctype: "Lead", filters: { creation: [">=", month_start] } },
		"This Week": { doctype: "Lead", filters: { creation: [">=", week_start] } },
		"Last 7 Days": { doctype: "Lead", filters: { creation: [">=", week_start] } },
		"This Month": { doctype: "Lead", filters: { creation: [">=", month_start] } },
		"Last 30 Days": {
			doctype: "Lead",
			filters: { creation: [">=", frappe.datetime.add_days(today, -29)] },
		},
		"Quotations Sent": {
			doctype: "Quotation",
			filters: {
				ic_workflow_status: ["in", ["Shared with Customer", "Customer Review"]],
			},
		},
		"Awaiting Response": {
			doctype: "Quotation",
			filters: {
				ic_workflow_status: ["in", ["Shared with Customer", "Customer Review"]],
			},
		},
		"Quotations Accepted": {
			doctype: "Quotation",
			filters: { ic_workflow_status: "Accepted" },
		},
		"Active Projects": {
			doctype: "Project",
			filters: { status: ["not in", ["Completed", "Cancelled"]] },
		},
		"Pending Tasks": {
			doctype: "Task",
			filters: { status: ["in", ["Open", "Working"]] },
		},
		"Open Tickets": {
			doctype: "Helpdesk Ticket",
			filters: { status: ["in", ["Open", "In Progress", "Waiting on Customer"]] },
		},
		"Open Complaints": {
			doctype: "Helpdesk Ticket",
			filters: {
				status: ["in", ["Open", "In Progress", "Waiting on Customer"]],
				ticket_type: "Complaint",
			},
		},
		"Pending Documents": {
			doctype: "IC Document Request",
			filters: { status: ["in", ["Sent to Customer", "Partially Uploaded"]] },
		},
		"Testing Requests": {
			doctype: "IC Testing Request",
			filters: { status: ["not in", ["Report Shared with Customer"]] },
		},
		"Upcoming Deadlines": {
			doctype: "Project",
			filters: {
				status: ["not in", ["Completed", "Cancelled"]],
				ic_deadline: ["<=", deadline_end],
			},
		},
		"AMC Due Soon": {
			doctype: "Project",
			filters: {
				ic_requires_amc: 1,
				ic_amc_status: ["in", ["Scheduled", "Reminded"]],
				ic_amc_contact_date: ["<=", amc_end],
			},
		},
		"Samples Transit to Office": {
			doctype: "IC Sample Tracking",
			filters: { sample_location: "In Transit to Office" },
		},
		"Samples At Office": {
			doctype: "IC Sample Tracking",
			filters: { sample_location: "At Instacertify Office" },
		},
		"Samples Transit to Lab": {
			doctype: "IC Sample Tracking",
			filters: { sample_location: "In Transit to Lab" },
		},
		"Samples At Laboratory": {
			doctype: "IC Sample Tracking",
			filters: { sample_location: "At Laboratory" },
		},
		"Samples In Warehouse": {
			doctype: "IC Sample Tracking",
			filters: { sample_location: "At Instacertify Warehouse" },
		},
		"Samples In Storage": {
			doctype: "IC Sample Tracking",
			filters: { sample_location: ["in", ["At Instacertify Warehouse", "At Instacertify Storage"]] },
		},
		"Samples Returned to Client": {
			doctype: "IC Sample Tracking",
			filters: { sample_location: "Returned to Client" },
		},
		"Samples Discarded": {
			doctype: "IC Sample Tracking",
			filters: { sample_location: "Discarded" },
		},
	};
};

instacertify.open_kpi = function (label) {
	const route = (instacertify.kpi_routes() || {})[label];
	if (!route || !route.doctype) {
		frappe.show_alert({ message: __("No list linked for {0}", [label]), indicator: "orange" });
		return;
	}
	if (!frappe.model.can_read(route.doctype)) {
		frappe.show_alert({
			message: __("You do not have permission to open {0}", [route.doctype]),
			indicator: "red",
		});
		return;
	}
	frappe.route_options = route.filters || {};
	frappe.set_route("List", route.doctype);
};

instacertify.bind_summary_card_clicks = function (root) {
	const bindIn = (scope) => {
		if (!scope || !scope.querySelectorAll) return;
		scope.querySelectorAll(".ic-summary-card[data-kpi]").forEach((el) => {
			el.style.cursor = "pointer";
			el.onclick = function (e) {
				if (e.target && e.target.closest && e.target.closest("a")) return;
				e.preventDefault();
				const label = el.getAttribute("data-kpi");
				if (label) instacertify.open_kpi(label);
			};
		});
		scope.querySelectorAll("*").forEach((node) => {
			if (node.shadowRoot) bindIn(node.shadowRoot);
		});
	};
	bindIn(root && root.nodeType ? root : document);
};

// Global delegation (light DOM). Shadow blocks bind via onclick in their own script.
$(document).on("click.icKpiGlobal", ".ic-summary-card[data-kpi]", function (e) {
	if ($(e.target).closest("a").length) return;
	e.preventDefault();
	const label = $(this).attr("data-kpi");
	if (label) instacertify.open_kpi(label);
});

instacertify.load_summary_cards = function () {
	frappe.call({
		method: "instacertify.project.events.get_dashboard_counts",
		callback(r) {
			const d = r.message || {};
			const items = [
				["New Leads", d.new_leads],
				["Active Leads", d.active_leads],
				["Leads to Contact", d.leads_to_contact, true],
				["Quotations Sent", d.quotations_sent],
				["Awaiting Response", d.quotations_awaiting],
				["Quotations Accepted", d.quotations_accepted, true],
				["Active Projects", d.active_projects],
				["Pending Tasks", d.pending_tasks],
				["Open Tickets", d.open_tickets, true],
				["Pending Documents", d.pending_documents],
				["Testing Requests", d.testing_requests],
				["Upcoming Deadlines", d.upcoming_deadlines, true],
				["AMC Due Soon", d.amc_due_soon, true],
			];
			const $grid = $("#ic-summary-grid");
			if (!$grid.length) return;
			$grid.empty();
			items.forEach(([label, value, accent]) => {
				$grid.append(`
					<div class="ic-summary-card is-clickable ${accent ? "accent" : ""}" data-kpi="${frappe.utils.escape_html(label)}" title="${__("Click to open list")}">
						<div class="label">${__(label)}</div>
						<div class="value">${value ?? 0}</div>
					</div>
				`);
			});
			instacertify.bind_summary_card_clicks($grid);
		},
	});
};

instacertify.load_project_cards = function () {
	frappe.call({
		method: "instacertify.project.events.get_ongoing_project_cards",
		args: { limit: 12 },
		callback(r) {
			const $grid = $("#ic-project-grid");
			if (!$grid.length) return;
			const rows = r.message || [];
			if (!rows.length) {
				$grid.html(
					`<div class="ic-project-empty">${__("No ongoing projects yet.")} <a href="/app/project/new">${__("Create one")}</a></div>`
				);
				return;
			}
			$grid.html(rows.map((p) => instacertify.project_tile_html(p)).join(""));
			$grid.find(".ic-project-tile").on("click", function () {
				frappe.set_route("Form", "Project", $(this).data("name"));
			});
		},
	});
};

instacertify.project_tile_html = function (p) {
	const esc = frappe.utils.escape_html;
	const priority = p.priority || p.ic_priority || "Medium";
	const progress = Math.round(p.progress || 0);
	const urgency = p.urgency || "ok";
	const stage = p.stage || p.ic_project_stage || p.status || "Active";
	const deadline = p.deadline_label
		? p.deadline_label
		: p.deadline
			? frappe.datetime.str_to_user(p.deadline)
			: "No deadline";
	let due_txt = deadline;
	if (p.days_left != null) {
		if (p.days_left < 0) due_txt = __("{0}d overdue", [Math.abs(p.days_left)]);
		else if (p.days_left === 0) due_txt = __("Due today");
		else due_txt = __("{0}d left", [p.days_left]);
	}
	const pending = p.ic_pending_action || "";
	const assigned = p.assigned_name || "Unassigned";
	const count = p.assignee_count || (p.assignees || []).length || 0;
	const team_title = (p.assignees || [])
		.map((a) => `${a.full_name || a.user}${a.role_on_project === "Primary" ? " (Primary)" : ""}`)
		.join(", ");
	const initials = p.initials || "?";
	const avatars = (p.assignees || [])
		.slice(0, 4)
		.map((a, i) => {
			const name = a.full_name || a.user || "?";
			const ini = name
				.split(/\s+/)
				.filter(Boolean)
				.slice(0, 2)
				.map((w) => w[0])
				.join("")
				.toUpperCase();
			return `<span class="ic-project-avatar" style="z-index:${4 - i}" title="${esc(name)}">${esc(ini || "?")}</span>`;
		})
		.join("");
	const more =
		count > 4 ? `<span class="ic-project-avatar more">+${count - 4}</span>` : "";
	return `
		<article class="ic-project-tile priority-${esc(priority)} urgency-${esc(urgency)}" data-name="${esc(p.name)}" tabindex="0" role="button">
			<div class="ic-project-tile-glow"></div>
			<div class="ic-project-tile-top">
				<div class="ic-project-tile-mark">${esc(initials)}</div>
				<div class="ic-project-tile-badges">
					<span class="ic-badge ${esc(String(priority).toLowerCase())}">${esc(priority)}</span>
					<span class="ic-project-stage">${esc(stage)}</span>
				</div>
			</div>
			<h4 class="ic-project-tile-title">${esc(p.project_name || p.name)}</h4>
			<div class="ic-project-tile-customer">${esc(p.customer_name || p.customer || "No customer")}</div>
			<div class="ic-project-tile-progress">
				<div class="ic-project-ring" style="--ic-prog:${progress}">
					<span>${progress}%</span>
				</div>
				<div class="ic-project-tile-progress-meta">
					<div class="ic-project-tile-progress-label">${__("Progress")}</div>
					<div class="ic-progress"><span style="width:${progress}%"></span></div>
					${pending ? `<div class="ic-project-pending">${esc(pending)}</div>` : `<div class="ic-project-pending muted">${__("On track")}</div>`}
				</div>
			</div>
			<div class="ic-project-tile-foot">
				<div class="ic-project-tile-person" title="${esc(team_title || assigned)}">
					<span class="ic-project-avatars">${avatars}${more}</span>
					<span class="ic-project-person-label">${esc(assigned)}</span>
				</div>
				<div class="ic-project-tile-due urgency-${esc(urgency)}">${esc(due_txt)}</div>
			</div>
		</article>
	`;
};


instacertify.on_instacertify_home = function () {
	const route = (frappe.get_route && frappe.get_route()) || [];
	const joined = route.join("/").toLowerCase();
	return (
		joined.indexOf("instacertify-home") !== -1 ||
		joined.indexOf("instacertify home") !== -1 ||
		!!document.querySelector('[data-page-route="instacertify-home"]')
	);
};

/** Drop the old shortcut, number, link and chart tiles. The new cards stay. */
instacertify.remove_old_home_tiles = function () {
	if (!instacertify.on_instacertify_home()) return;
	const page = document.querySelector(
		'.page-container[data-page-route="instacertify-home"], #page-instacertify-home'
	);
	if (!page) return;
	const selector = [
		".widget.shortcut-widget-box",
		".widget.number-widget-box",
		".widget.links-widget-box",
		".widget.chart-widget",
		".widget.chart-widget-box",
		".widget.dashboard-widget-box",
		".widget.quick-list-widget-box",
		".widget.onboarding-widget",
		".widget.onboarding-widget-box",
	].join(",");
	const drop = (root) => {
		if (!root || !root.querySelectorAll) return;
		root.querySelectorAll(selector).forEach((el) => {
			const block = el.closest && el.closest(".ce-block");
			(block || el).remove();
		});
		root.querySelectorAll(".ce-header, .ic-summary-grid, .ic-summary-card, .ic-explore-panel, .ic-explore-grid, .ic-today").forEach((el) => {
			const text = (el.textContent || "").replace(/\s+/g, " ").trim();
			if (el.matches && el.matches(".ce-header") && text !== "Insights") return;
			const block = el.closest && el.closest(".ce-block");
			if (el.matches && el.matches(".ce-header")) {
				if (block) block.remove();
				return;
			}
			el.remove();
		});
		root.querySelectorAll("*").forEach((node) => {
			if (node.shadowRoot) drop(node.shadowRoot);
		});
	};
	drop(page);
};

// Inject greeting on Instacertify Home workspace
$(document).on("page-change", function () {
	const route = frappe.get_route();
	if (instacertify.on_instacertify_home()) {
		const sweep = (attempt) => {
			instacertify.remove_old_home_tiles();
			if (attempt < 8) setTimeout(() => sweep(attempt + 1), 250);
		};
		setTimeout(() => sweep(0), 50);
	}
	if (route[0] === "Workspaces" && (route[1] || "").includes("Instacertify")) {
		const bindOrInject = (attempt) => {
			// Home Dashboard custom block owns KPI tiles — only bind clicks.
			if (instacertify.has_home_root() || document.getElementById("ic-home-root")) {
				instacertify.bind_summary_card_clicks(document);
				return;
			}
			if (attempt < 6) {
				setTimeout(() => bindOrInject(attempt + 1), 250);
				return;
			}
			const $page = $(".workspace-body, .workspace-page, .page-body").first();
			instacertify.render_home_banner($page);
		};
		setTimeout(() => bindOrInject(0), 200);
	}
});

// Quotation form enhancements
instacertify.resolve_quotation_print_format = function (frm) {
	const t = (frm && frm.doc && frm.doc.ic_quotation_type) || "";
	if (t === "Testing") return "Instacertify Testing Quotation";
	if (t) return "Instacertify Consulting Quotation";
	return (frm && frm.meta && frm.meta.default_print_format) || "Instacertify Quotation";
};

instacertify.ensure_quotation_saved = function (frm, next) {
	if (!frm) return;
	if (frm.is_new() || frm.is_dirty()) {
		frm
			.save()
			.then(() => {
				if (typeof next === "function") next();
			})
			.catch(() => {
				frappe.msgprint(__("Please save the quotation first."));
			});
		return;
	}
	if (typeof next === "function") next();
};

instacertify.download_quotation_pdf_action = function (frm) {
	instacertify.ensure_quotation_saved(frm, () => {
		const fmt = instacertify.resolve_quotation_print_format(frm);
		frappe.show_alert({ message: __("Preparing the PDF…"), indicator: "blue" });
		const url = frappe.urllib.get_full_url(
			"/api/method/instacertify.utils.pdf.download_quotation_pdf?" +
				$.param({ name: frm.doc.name, print_format: fmt })
		);
		window.open(url, "_blank");
	});
};

instacertify.view_quotation_portal_action = function (frm) {
	instacertify.ensure_quotation_saved(frm, () => {
		frappe.call({
			method: "instacertify.quotation.events.get_customer_view_url",
			args: { quotation: frm.doc.name },
			callback(r) {
				const url = ((r && r.message) || {}).url;
				if (!url) {
					frappe.msgprint(__("Could not open the customer view."));
					return;
				}
				window.open(url, "_blank", "noopener");
			},
		});
	});
};

instacertify.share_quotation_with_customer_action = function (frm) {
	instacertify.ensure_quotation_saved(frm, () => {
		frappe.call({
			method: "instacertify.quotation.events.share_with_customer",
			args: { quotation: frm.doc.name },
			freeze: true,
			freeze_message: __("Generating customer link…"),
			callback(r) {
				const m = (r && r.message) || {};
				let url = (m.url || "").trim();
				const token = (m.token || "").trim();
				if (token) {
					const origin =
						(window.location && window.location.origin) ||
						(frappe.urllib && frappe.urllib.get_base_url && frappe.urllib.get_base_url()) ||
						"";
					const safe = origin + "/ic-quotation/" + encodeURIComponent(token);
					if (
						!url ||
						url === "undefined" ||
						url.indexOf("/app/") >= 0 ||
						url.indexOf("/desk/") >= 0 ||
						url.indexOf("ic-quotation") < 0
					) {
						url = safe;
					}
				}
				if (!url) {
					frappe.msgprint({
						title: __("Share link failed"),
						indicator: "red",
						message: __(
							"No customer link was returned. Save the quotation, run site Migrate/Update, then try Share again."
						),
					});
					return;
				}
				const customer = frm.doc.customer_name || frm.doc.party_name || "";
				const waText = encodeURIComponent(
					`Hello${customer ? " " + customer : ""},\nPlease review our quotation (${frm.doc.name}) here:\n${url}`
				);
				const waUrl = `https://wa.me/?text=${waText}`;
				const d = new frappe.ui.Dialog({
					title: __("Customer Share Link"),
					fields: [
						{
							fieldtype: "HTML",
							options: `
								<p>${__("Customer can open this secure link to review, download PDF, approve, or request revisions:")}</p>
								<div style="display:flex;gap:8px;align-items:center;margin:10px 0;">
									<input type="text" class="form-control ic-share-url-input" readonly value="${frappe.utils.escape_html(url)}" />
									<button type="button" class="btn btn-primary btn-sm ic-share-copy-btn">${__("Copy")}</button>
								</div>
								<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
									<a class="btn btn-default btn-sm" href="${frappe.utils.escape_html(url)}" target="_blank" rel="noopener">${__("Open Link")}</a>
									<a class="btn btn-default btn-sm" href="${waUrl}" target="_blank" rel="noopener">${__("Share via WhatsApp")}</a>
								</div>
							`,
						},
					],
				});
				d.show();
				d.$wrapper.find(".ic-share-copy-btn").on("click", () => {
					if (navigator.clipboard && navigator.clipboard.writeText) {
						navigator.clipboard.writeText(url).then(() => {
							frappe.show_alert({ message: __("Link copied to clipboard"), indicator: "green" });
						});
					}
				});
				if (navigator.clipboard && navigator.clipboard.writeText) {
					navigator.clipboard.writeText(url).then(() => {
						frappe.show_alert({ message: __("Link copied"), indicator: "green" });
					}).catch(() => {});
				}
				frm.reload_doc();
			},
			error() {
				frappe.msgprint({
					title: __("Share failed"),
					indicator: "red",
					message: __(
						"Could not generate the customer link. Save the quotation and try again. If it still fails, run Migrate/Update on the server."
					),
				});
			},
		});
	});
};

instacertify.set_df_if_changed = function (frm, fieldname, prop, val) {
	const field = frm && frm.fields_dict && frm.fields_dict[fieldname];
	if (!field || !field.df) return;
	if (field.df[prop] === val) return;
	frm.set_df_property(fieldname, prop, val);
};

frappe.ui.form.on("Quotation", {
	onload(frm) {
		instacertify.ensure_party_address_contact_fields();
	},
	refresh(frm) {
		instacertify.ensure_party_address_contact_fields();
		instacertify.apply_service_quote_mandatory(frm);
		instacertify.apply_quotation_naming_series(frm);
		instacertify.add_change_currency_button(frm, { fieldname: "currency" });
		if (frm.fields_dict.ic_section_assignees) {
			frm.set_df_property("ic_section_assignees", "label", __("Team"));
			const team = frm.get_field("ic_section_assignees");
			if (team && team.collapse) team.collapse(false);
		}
		if (frm.fields_dict.ic_assignees) {
			frm.add_custom_button(__("Assign Me"), () => {
				instacertify.add_me_as_assignee(frm, "ic_assignees");
			}, __("Actions"));
		}
		frm.add_custom_button(__("Upload Quote Format"), () => {
			instacertify.open_quote_format_upload({
				quotation_type: frm.doc.ic_quotation_type || "Consulting",
			});
		}, __("Library"));
		frm.add_custom_button(__("Quote Format Library"), () => {
			frappe.set_route("quote-format-library");
		}, __("Library"));
		frm.add_custom_button(__("Upload Lab / Scope"), () => {
			instacertify.open_laboratory_upload();
		}, __("Library"));

		if (!frm.is_new()) {
			instacertify.add_helpdesk_buttons(frm, {
				quotation: frm.doc.name,
				customer: frm.doc.quotation_to === "Customer" ? frm.doc.party_name : null,
				lead: frm.doc.quotation_to === "Lead" ? frm.doc.party_name : null,
				channel: "Internal",
				subject: `Quotation ${frm.doc.name}`,
			});
			instacertify.load_quotation_links(frm);
			if (frm.doc.quotation_to === "Lead" && frm.doc.party_name) {
				frm.add_custom_button(__("Open Lead"), () => {
					frappe.set_route("Form", "Lead", frm.doc.party_name);
				}, __("Links"));
			}
			if (frm.doc.quotation_to === "Customer" && frm.doc.party_name) {
				frm.add_custom_button(__("Open Customer"), () => {
					frappe.set_route("Form", "Customer", frm.doc.party_name);
				}, __("Links"));
			}
			frm.add_custom_button(__("Share with Customer"), () => {
				instacertify.share_quotation_with_customer_action(frm);
			}, __("Actions"));
			frm.add_custom_button(__("View quote"), () => {
				instacertify.view_quotation_portal_action(frm);
			}, __("Actions"));

			frm.add_custom_button(__("Print / PDF Options"), () => {
				instacertify.ensure_quotation_saved(frm, () => {
					frappe.show_alert({ message: __("Opening the print view…"), indicator: "blue" });
					frm.print_doc();
				});
			}, __("Actions"));

			frm.add_custom_button(__("Download PDF"), () => {
				instacertify.download_quotation_pdf_action(frm);
			}, __("Actions"));

			frm.add_custom_button(__("Arrange Sections…"), () => {
				instacertify.open_arrange_quotation_sections_dialog(frm);
			}, __("Print Sections"));
			frm.add_custom_button(__("Show All Print Sections"), () => {
				instacertify.set_all_quote_print_sections(frm, 1);
			}, __("Print Sections"));
			frm.add_custom_button(__("Hide All Print Sections"), () => {
				instacertify.set_all_quote_print_sections(frm, 0);
			}, __("Print Sections"));

			frm.add_custom_button(__("Save as Template"), () => {
				frappe.prompt(
					[
						{
							fieldname: "template_name",
							fieldtype: "Data",
							label: "Template Name",
							reqd: 1,
							default:
								frm.doc.ic_quotation_template ||
								frm.doc.ic_service_name ||
								frm.doc.ic_subject ||
								frm.doc.name,
						},
						{
							fieldname: "overwrite",
							fieldtype: "Check",
							label: "Overwrite if exists",
							default: 0,
						},
					],
					(values) => {
						frappe.call({
							method: "instacertify.quotation.events.save_quotation_as_template",
							args: {
								quotation: frm.doc.name,
								template_name: values.template_name,
								overwrite: values.overwrite ? 1 : 0,
							},
							freeze: true,
							callback(r) {
								frm.reload_doc();
								frappe.show_alert({
									message: __("Saved template: {0}", [r.message.template]),
									indicator: "green",
								});
							},
						});
					},
					__("Save Quotation as Template"),
					__("Save")
				);
			}, __("Actions"));

			frm.add_custom_button(__("Manage Templates"), () => {
				frappe.route_options = {
					quotation_type: frm.doc.ic_quotation_type || undefined,
				};
				frappe.set_route("quote-format-library");
			}, __("Actions"));

			if (frm.doc.ic_quotation_template) {
				frm.add_custom_button(__("Edit Template"), () => {
					frappe.set_route("Form", "IC Quotation Template", frm.doc.ic_quotation_template);
				}, __("Actions"));
			}

			frm.add_custom_button(__("New Template"), () => {
				frappe.new_doc("IC Quotation Template", {
					quotation_type:
						frm.doc.ic_quotation_type === "Service"
							? "Consulting"
							: frm.doc.ic_quotation_type || "Consulting",
					service_family: frm.doc.ic_service_family,
					service_name: frm.doc.ic_service_name,
				});
			}, __("Actions"));

			if (["Changes Requested", "Rejected / Lost"].includes(frm.doc.ic_workflow_status)) {
				if (frm.doc.ic_customer_remarks) {
					frm.set_intro(
						__("Customer remarks: {0}", [frm.doc.ic_customer_remarks]),
						"orange"
					);
				}
				frm.add_custom_button(__("Open for Revision"), () => {
					frappe.confirm(
						__(
							"Bump revision number and reopen this quotation for editing? Only the owner, managers, or admin can revise."
						),
						() => {
							frappe.call({
								method: "instacertify.quotation.events.open_quotation_for_revision",
								args: { quotation: frm.doc.name },
								freeze: true,
								callback(r) {
									frm.reload_doc();
									frappe.show_alert({
										message: __("Revision {0} ready to edit — then Share with Customer again", [
											r.message.ic_revision_number,
										]),
										indicator: "green",
									});
								},
							});
						}
					);
				}, __("Actions"));
			}

			if (frm.doc.ic_workflow_status === "Accepted") {
				frm.add_custom_button(__("Create Invoice"), () => {
					frappe.confirm(
						__(
							"Create Sales Invoice from this confirmed quotation as per payment terms? (No Sales Order will be created.)"
						),
						() => {
							frappe.call({
								method: "instacertify.quotation.events.create_invoice_from_quotation",
								args: { quotation: frm.doc.name, submit: 0 },
								freeze: true,
								freeze_message: __("Creating Invoice..."),
								callback(r) {
									if (!r.message || !r.message.invoice) return;
									frappe.show_alert({
										message: r.message.created
											? __("Invoice {0} created", [r.message.invoice])
											: __("Invoice {0} already exists", [r.message.invoice]),
										indicator: "green",
									});
									frappe.set_route("Form", "Sales Invoice", r.message.invoice);
								},
							});
						}
					);
				}, __("Actions"));

				frm.add_custom_button(__("Start Project & Docs"), () => {
					instacertify.open_quote_accepted_kickoff_dialog(frm);
				}, __("Actions"));

				if ((frm.doc.ic_test_items || []).length) {
					frm.add_custom_button(__("Create Testing Requests"), () => {
						frappe.call({
							method: "instacertify.testing.events.create_testing_requests_from_quotation",
							args: { quotation: frm.doc.name },
							freeze: true,
							callback(r) {
								const created = (r.message && r.message.created) || [];
								const existing = (r.message && r.message.existing) || [];
								frappe.msgprint({
									title: __("Testing Requests"),
									message: __(
										"Created: {0}<br>Already linked: {1}",
										[created.join(", ") || "—", existing.join(", ") || "—"]
									),
									indicator: "green",
								});
								if (created[0]) {
									frappe.set_route("Form", "IC Testing Request", created[0]);
								}
							},
						});
					}, __("Actions"));
				}

				// Make Invoice the primary action after acceptance
				frm.page.set_inner_btn_group_as_primary(__("Actions"));
			}

			// Hide Sales Order — Instacertify bills from Quotation directly
			instacertify.hide_sales_order_button(frm);
		}

		instacertify.setup_quotation_lab_queries(frm);
		instacertify.render_quotation_entry_guide(frm);
		instacertify.compact_new_quotation(frm);
		instacertify.render_customer_currency_banner(frm);
		if (frm.doc.ic_quotation_type) {
			instacertify.toggle_quotation_sections(frm);
		}
		instacertify.setup_quotation_template_filter(frm);
		frm.layout && frm.$wrapper && frm.$wrapper.addClass("ic-quotation-form");
	},

	ic_quotation_type(frm) {
		instacertify.toggle_quotation_sections(frm);
		instacertify.setup_quotation_template_filter(frm);
		instacertify.render_quotation_entry_guide(frm);
		instacertify.apply_quotation_naming_series(frm);
		if (frm.doc.ic_quotation_template && !frm._ic_skip_template_apply) {
			frm.set_value("ic_quotation_template", "");
		}
	},

	ic_quotation_template(frm) {
		instacertify.render_quotation_entry_guide(frm);
		if (!frm.doc.ic_quotation_template) return;
		if (frm._ic_skip_template_apply) return;
		instacertify.apply_quote_format_to_form(frm, frm.doc.ic_quotation_template);
	},
});

instacertify.ensure_party_address_contact_fields = function () {
	if (instacertify._party_fields_ready || instacertify._party_fields_ensuring) return;
	instacertify._party_fields_ensuring = true;
	frappe.call({
		method: "instacertify.setup.contact_billing.ensure_party_fields",
		callback() {
			instacertify._party_fields_ensuring = false;
			instacertify._party_fields_ready = true;
		},
		error() {
			instacertify._party_fields_ensuring = false;
		},
	});
};

instacertify.apply_service_quote_mandatory = function (frm) {
	// Service business: only Customer is mandatory — idempotent checks avoid 35+ DOM re-renders per refresh
	instacertify.set_df_if_changed(frm, "party_name", "reqd", 1);
	[
		"quotation_to",
		"ic_quotation_type",
		"ic_quotation_template",
		"ic_subject",
		"order_type",
		"shipping_rule",
		"taxes_and_charges",
		"tax_category",
		"payment_terms_template",
		"payment_schedule",
		"customer_address",
		"shipping_address_name",
		"company_address",
		"company_gstin",
		"place_of_supply",
		"gst_category",
		"billing_address_gstin",
		"contact_person",
		"contact_display",
		"contact_email",
		"contact_mobile",
		"customer_name",
		"address_display",
		"shipping_address",
		"company_contact_person",
		"tc_name",
		"ic_assignees",
		"ic_primary_assignee",
		"ic_payment_terms",
		"ic_quote_number",
		"naming_series",
	].forEach((f) => instacertify.set_df_if_changed(frm, f, "reqd", 0));
	if (frm.fields_dict.ic_quote_number) {
		frm.set_df_property("ic_quote_number", "read_only", 1);
		frm.set_df_property(
			"ic_quote_number",
			"description",
			__("Filled automatically from the naming series after save (e.g. QTN-SRV-00001).")
		);
		if (!frm.is_new() && frm.doc.name && !frm.doc.ic_quote_number) {
			frm.set_value("ic_quote_number", frm.doc.name);
		}
	}
	if (frm.fields_dict.items) {
		frm.set_df_property("items", "reqd", 0);
	}
	if (frm.fields_dict.ic_section_assignees) {
		frm.set_df_property("ic_section_assignees", "collapsible", 1);
	}
	if (!frm.doc.quotation_to) {
		frm.set_value("quotation_to", "Customer");
	}
	// Allow typing a free-text service name in Items (no Item master required)
	const grid = frm.fields_dict.items && frm.fields_dict.items.grid;
	if (grid) {
		grid.update_docfield_property("item_code", "reqd", 0);
		grid.update_docfield_property("item_name", "reqd", 0);
		grid.update_docfield_property(
			"item_name",
			"description",
			__("Free-text service / product — no inventory Item required. Price can be suggested from the lab library.")
		);
	}
};

instacertify.apply_quote_format_to_form = function (frm, template) {
	if (!template) return;
	frappe.call({
		method: "instacertify.quotation.events.get_quotation_template_payload",
		args: { template },
		freeze: true,
		freeze_message: __("Loading quote format…"),
		callback(r) {
			const payload = r.message || {};
			instacertify.fill_quotation_from_format_payload(frm, payload);
			frappe.show_alert({
				message: payload.message || __("Format applied — edit headings and values as needed"),
				indicator: "green",
			});
		},
	});
};

// Free-text service lines on Quotation Items — suggest price from lab purchase/scope library
frappe.ui.form.on("Quotation Item", {
	item_name(frm, cdt, cdn) {
		instacertify.suggest_quote_item_service_price(frm, cdt, cdn);
	},
	description(frm, cdt, cdn) {
		const row = locals[cdt][cdn];
		if (row && !row.item_code && !row.item_name && row.description) {
			frappe.model.set_value(cdt, cdn, "item_name", row.description);
		}
	},
	rate(frm, cdt, cdn) {
		instacertify.reflect_quote_line_amount(frm, cdt, cdn);
	},
	qty(frm, cdt, cdn) {
		instacertify.reflect_quote_line_amount(frm, cdt, cdn);
	},
	amount(frm, cdt, cdn) {
		instacertify.reflect_quote_line_amount(frm, cdt, cdn);
	},
});

/** Paint rate, line amount, and quote totals as soon as a figure changes. */
instacertify.reflect_quote_line_amount = function (frm, cdt, cdn) {
	if (!frm || frm.doctype !== "Quotation") return;
	clearTimeout(frm._ic_amt_timer);
	frm._ic_amt_timer = setTimeout(() => {
		try {
			if (frm.cscript && typeof frm.cscript.calculate_taxes_and_totals === "function") {
				frm.cscript.calculate_taxes_and_totals();
			}
		} catch (e) {
			/* core calculator already ran */
		}
		["total", "net_total", "grand_total", "rounded_total", "total_taxes_and_charges", "base_grand_total"].forEach(
			(fieldname) => {
				if (frm.fields_dict[fieldname]) frm.refresh_field(fieldname);
			}
		);
		if (cdt && cdn) {
			instacertify.refresh_grid_row_soft(frm, "items", cdn, ["qty", "rate", "amount"]);
		}
		if (typeof instacertify.refresh_quotation_cost_totals === "function") {
			instacertify.refresh_quotation_cost_totals(frm);
		}
	}, 30);
};

instacertify.suggest_quote_item_service_price = function (frm, cdt, cdn) {
	const row = locals[cdt][cdn];
	if (!row) return;
	const label = (row.item_name || row.description || "").trim();
	if (!label) return;
	// If an inventory item was picked, leave rate alone
	if (row.item_code && !String(row.item_code).startsWith("SVC-") && row.item_code !== "CUSTOMER-SERVICE") {
		return;
	}
	frappe.call({
		method: "instacertify.setup.service_quote.suggest_service_price",
		args: { label },
		callback(r) {
			const d = r.message || {};
			if (d.item_code) {
				frappe.model.set_value(cdt, cdn, "item_code", d.item_code);
			}
			if (!row.qty) frappe.model.set_value(cdt, cdn, "qty", 1);
			const offers = d.offers || [];
			if (offers.length > 1) {
				instacertify.open_quote_item_lab_price_picker(frm, cdt, cdn, offers, d);
			} else if (flt(d.suggested_selling_price) > 0) {
				frappe.model.set_value(cdt, cdn, "rate", d.suggested_selling_price);
				frappe.show_alert({
					message: __("Suggested price {0} from lab library", [
						format_currency(d.suggested_selling_price, d.currency || frm.doc.currency || "INR"),
					]),
					indicator: "green",
				});
			}
		},
	});
};

instacertify.open_quote_item_lab_price_picker = function (frm, cdt, cdn, offers, hint) {
	const rows_html = (offers || [])
		.map((o, idx) => {
			const buy = format_currency(o.purchase_price || 0, o.currency || "INR");
			const sell = format_currency(o.selling_price || 0, o.currency || "INR");
			return `<tr data-idx="${idx}" class="ic-lab-offer-row" style="cursor:pointer">
				<td><b>${frappe.utils.escape_html(o.laboratory_name || "")}</b></td>
				<td>${frappe.utils.escape_html(o.test_name || "")}</td>
				<td>${frappe.utils.escape_html(o.applicable_standard || "—")}</td>
				<td style="text-align:right;font-weight:700;color:#EA661E">${frappe.utils.escape_html(buy)}</td>
				<td style="text-align:right">${frappe.utils.escape_html(sell)}</td>
			</tr>`;
		})
		.join("");
	const d = new frappe.ui.Dialog({
		title: __("Suggest price from lab library"),
		size: "large",
		fields: [
			{
				fieldtype: "HTML",
				options: `<div class="text-muted" style="margin-bottom:8px">
					${__("Pick a lab scope offer — selling price is suggested onto this service line:")}
				</div>
				<table class="table table-bordered table-hover" style="margin:0">
					<thead><tr>
						<th>${__("Laboratory")}</th><th>${__("Test")}</th><th>${__("Standard")}</th>
						<th style="text-align:right">${__("Purchase")}</th>
						<th style="text-align:right">${__("Suggested Sell")}</th>
					</tr></thead>
					<tbody>${rows_html}</tbody>
				</table>`,
			},
		],
	});
	d.show();
	d.$wrapper.find(".ic-lab-offer-row").on("click", function () {
		const idx = cint($(this).data("idx"));
		const offer = offers[idx];
		if (!offer) return;
		d.hide();
		if (hint && hint.item_code) {
			frappe.model.set_value(cdt, cdn, "item_code", hint.item_code);
		}
		frappe.model.set_value(cdt, cdn, "rate", offer.selling_price || 0);
		frappe.show_alert({
			message: __("Suggested price {0} from {1}", [
				format_currency(offer.selling_price || 0, offer.currency || "INR"),
				offer.laboratory_name || __("lab library"),
			]),
			indicator: "green",
		});
	});
};

instacertify.fill_quotation_from_format_payload = function (frm, payload) {
	payload = payload || {};
	const fields = payload.fields || {};
	frm._ic_skip_template_apply = true;
	const chain = Promise.resolve();
	let p = chain;

	// Apply Print Section flags first (including explicit 0 = hide from customer quote + PDF)
	const showFields = instacertify.QUOTE_PRINT_SECTION_FIELDS || [];
	showFields.forEach((key) => {
		if (!(key in fields)) return;
		const val = cint(fields[key]);
		frm.doc[key] = val;
		if (frm.fields_dict && frm.fields_dict[key]) {
			p = p.then(() => {
				try {
					return Promise.resolve(frm.set_value(key, val)).catch(() => {
						frm.doc[key] = val;
					});
				} catch (e) {
					frm.doc[key] = val;
					return Promise.resolve();
				}
			});
		}
	});

	Object.keys(fields).forEach((key) => {
		if (showFields.includes(key)) return; // already applied
		// Skip unknown / not-yet-migrated fields.
		if (!frm.fields_dict || !frm.fields_dict[key]) {
			return;
		}
		try {
			if (frappe.meta && !frappe.meta.has_field(frm.doctype, key)) {
				return;
			}
		} catch (e) {
			return;
		}
		const val = fields[key];
		// Keep explicit 0 (unchecked section / numeric zero) — only skip blank subject
		if (val === undefined || val === null || val === "") {
			if (key === "ic_subject") return;
		}
		p = p.then(() => {
			try {
				const ret = frm.set_value(key, val);
				return Promise.resolve(ret).catch((e) => {
					console.warn("Instacertify: skip template field", key, e);
				});
			} catch (e) {
				console.warn("Instacertify: skip template field", key, e);
				return Promise.resolve();
			}
		});
	});
	return p
		.then(() => {
			if (frm.fields_dict.ic_cost_items) {
				frm.clear_table("ic_cost_items");
				(payload.cost_items || []).forEach((row) => {
					frm.add_child("ic_cost_items", row);
				});
				frm.refresh_field("ic_cost_items");
			}
			if (frm.fields_dict.ic_test_items) {
				frm.clear_table("ic_test_items");
				(payload.test_items || []).forEach((row) => {
					frm.add_child("ic_test_items", row);
				});
				frm.refresh_field("ic_test_items");
				(frm.doc.ic_test_items || []).forEach((row) => {
					if (row && row.name) {
						instacertify.recalc_test_row(frm, row.doctype, row.name);
					}
				});
				instacertify.refresh_quotation_cost_totals(frm);
			}
			instacertify.toggle_quotation_sections(frm);
			instacertify.apply_quotation_section_visibility(frm);
			instacertify.apply_quotation_naming_series(frm);
			instacertify.render_quotation_entry_guide(frm);
			instacertify.unlock_test_item_sample_fields(frm);
			instacertify.configure_test_item_price_columns(frm);
		})
		.finally(() => {
			frm._ic_skip_template_apply = false;
		});
};

instacertify.QUOTATION_TYPE_HELP = {
	Consulting: {
		title: "Consulting / Certification",
		steps: [
			"Quote type + library format are chosen first — edit title, standards, and headings below",
			"Add Test Lines (lab charges) when needed — Unit Price × samples = Total",
			"Enter commercials in Cost Items — both feed Final Costing",
			"Review payment terms → Share with Customer",
		],
	},
	Service: {
		title: "Service",
		steps: [
			"Confirm the library format title, timeline, and cost lines (all editable)",
			"Adjust commercials as needed",
			"Share with Customer when ready",
		],
	},
	Testing: {
		title: "Testing",
		steps: [
			"Format may prefill testing notes — open Test Lines for Laboratory & Lab Test Scope",
			"Charges fill from the lab library; adjust samples if needed",
			"Share with Customer when ready",
		],
	},
	Renewal: {
		title: "Renewal",
		steps: [
			"Confirm renewal format headings from the library",
			"Update validity / commercial lines",
			"Share with Customer",
		],
	},
	Other: {
		title: "Other",
		steps: ["Edit service basics from the format (or fill blank)", "Add cost lines", "Share when ready"],
	},
	"Multiple Products / Multiple Services": {
		title: "Multiple Products / Services",
		steps: [
			"Fill consulting and/or testing sections as needed",
			"Add product rows under Multi-Product lines",
			"Share when ready",
		],
	},
};

/** On a new quote, hide the document bookkeeping that is filled in after save. */
instacertify.compact_new_quotation = function (frm) {
	if (!frm || !frm.$wrapper) return;
	const creating = !!(frm.is_new && frm.is_new());
	[frm.$wrapper, frm.page && frm.page.wrapper].forEach((el) => {
		if (!el) return;
		(el.jquery ? el : $(el)).toggleClass("ic-quote-creating", creating);
	});
	["naming_series", "ic_quote_number", "ic_revision_number", "ic_post_accept_action"].forEach((name) => {
		if (frm.fields_dict[name]) frm.set_df_property(name, "hidden", creating ? 1 : 0);
	});
	["ic_quotation_type", "ic_quotation_template", "ic_service_family", "ic_workflow_status"].forEach((name) => {
		if (frm.fields_dict[name]) frm.set_df_property(name, "description", "");
	});
	if (!creating) return;
	instacertify.apply_quotation_naming_series(frm);
	const section = frm.layout && (frm.layout.sections || []).find((s) => s.df && s.df.fieldname === "ic_section_identity");
	if (section && section.collapse && !section.is_collapsed()) {
		if (!section.df.collapsible && section.head) {
			section.df.collapsible = 1;
			section.head.addClass("collapsible");
			if (section.indicator) section.indicator.show();
			section.head.attr("tabindex", 0);
			if (!section._ic_collapse_bound) {
				section._ic_collapse_bound = true;
				section.head.on("click", () => section.collapse());
			}
		}
		section.collapse(true);
	}
};

instacertify.render_quotation_entry_guide = function (frm) {
	const wrap = frm.fields_dict.ic_entry_guide && frm.fields_dict.ic_entry_guide.$wrapper;
	if (!wrap || !wrap.length) return;
	const t = frm.doc.ic_quotation_type;
	const type_chips = [
		["Consulting", "Certification / consulting quote"],
		["Testing", "Lab tests & commercials"],
		["Renewal", "Certificate renewal"],
		["Other", "Custom"],
	]
		.map(([key, hint]) => {
			const active = t === key ? "active" : "";
			const slug = ({ Consulting: "consulting", Testing: "testing", Renewal: "renewal", Other: "other" })[key] || "other";
			return `<button type="button" class="ic-quote-type-chip cat-${slug} ${active}" data-type="${frappe.utils.escape_html(key)}">
				<span class="ic-quote-type-swatch" aria-hidden="true"></span>
				<span class="ic-quote-type-name">${frappe.utils.escape_html(key)}</span>
				<span class="ic-quote-type-hint">${frappe.utils.escape_html(hint)}</span>
			</button>`;
		})
		.join("");

	wrap.html(`<div class="ic-quote-entry ic-quote-entry-compact"><div class="ic-quote-type-grid">${type_chips}</div></div>`);

	wrap.find(".ic-quote-type-chip").on("click", function () {
		const type = $(this).data("type");
		if (!type || type === frm.doc.ic_quotation_type) return;
		frm.set_value("ic_quotation_type", type);
	});
};

instacertify.setup_quotation_lab_queries = function (frm) {
	frm.set_query("laboratory", "ic_test_items", () => ({
		filters: { status: "Active" },
		query: "instacertify.laboratory.api.laboratory_link_query",
	}));
};

instacertify.setup_quotation_template_filter = function (frm) {
	frm.set_query("ic_quotation_template", () => {
		const t = frm.doc.ic_quotation_type;
		const filters = { is_active: 1 };
		if (t === "Consulting" || t === "Service") {
			filters.quotation_type = ["in", ["Consulting", "Service"]];
		} else if (t) {
			filters.quotation_type = t;
		}
		return { filters };
	});
};

instacertify.QUOTE_SHOW_COLORS = {
	ic_show_about: ["#0073ea", "#ffffff"],
	ic_show_applicable_standards: ["#00c875", "#ffffff"],
	ic_show_process: ["#a25ddc", "#ffffff"],
	ic_show_validity: ["#fdab3d", "#323338"],
	ic_show_sample_required: ["#ff642e", "#ffffff"],
	ic_show_documents_required: ["#579bfc", "#ffffff"],
	ic_show_timelines: ["#037f4c", "#ffffff"],
	ic_show_deliverables: ["#9cd326", "#323338"],
	ic_show_commercials: ["#00c875", "#ffffff"],
	ic_show_total: ["#2259a8", "#ffffff"],
	ic_show_payment_terms: ["#ffcb00", "#323338"],
	ic_show_banking: ["#66ccff", "#323338"],
	ic_show_cancellation: ["#e2445c", "#ffffff"],
	ic_show_force_majeure: ["#7f5347", "#ffffff"],
	ic_show_confidentiality: ["#784bd1", "#ffffff"],
	ic_show_terms: ["#323338", "#ffffff"],
	ic_show_sample_handling: ["#ff158a", "#ffffff"],
};

instacertify.quote_section_rows = function (testing) {
	return [
		{ key: "about", show: "show_about", label: "label_about", labelTesting: "label_about_testing", placeholder: "ABOUT", name: __("About") },
		{ key: "applicable_standards", show: "show_applicable_standards", label: "label_standard", labelTesting: "label_applicable_standards", placeholder: "Applicable Standards", name: __("Applicable Standards") },
		{ key: "process", show: "show_process", label: "label_process", placeholder: "Process", name: __("Process") },
		{ key: "validity", show: "show_validity", label: "label_validity", placeholder: "Validity", name: __("Validity") },
		{ key: "sample_required", show: "show_sample_required", label: "label_sample_required", labelTesting: "label_samples_requirements", placeholder: "Sample Required", name: __("Sample Required") },
		{ key: "documents_required", show: "show_documents_required", label: "label_documents_required", placeholder: "Documents Required", name: __("Documents Required") },
		{ key: "timelines", show: "show_timelines", label: "label_timelines", labelTesting: "label_timeline", placeholder: "Timeline", name: __("Timeline") },
		{ key: "deliverables", show: "show_deliverables", label: "label_deliverable", placeholder: "Deliverables", name: __("Deliverables") },
		{
			key: "commercials",
			show: "show_commercials",
			label: "label_commercials",
			placeholder: "Commercials",
			name: __("Commercials"),
			columns: [
				{ field: "label_particulars_col", placeholder: "Particulars" },
				{ field: "label_charges_col", placeholder: "Charges" },
			],
		},
		{ key: "payment_terms", show: "show_payment_terms", label: "label_payment_terms", labelTesting: "label_payment_term", placeholder: "Payment Terms", name: __("Payment Terms") },
		{ key: "banking", show: "show_banking", label: "label_banking", placeholder: "Our Banking Details", name: __("Banking Details") },
		{ key: "cancellation", show: "show_cancellation", label: "label_cancellation", placeholder: "Cancellation & Refund Policy", name: __("Cancellation & Refund") },
		{ key: "force_majeure", show: "show_force_majeure", label: "label_force_majeure", placeholder: "Force Majeure", name: __("Force Majeure") },
		{ key: "confidentiality", show: "show_confidentiality", label: "label_confidentiality", placeholder: "Confidentiality & Data Protection", name: __("Confidentiality") },
		{ key: "terms", show: "show_terms", label: "label_terms", placeholder: "Terms and Conditions", name: __("Terms and Conditions") },
		{ key: "sample_handling", show: "show_sample_handling", label: "label_sample_handling", placeholder: "Sample handling & disposal policy", name: __("Sample Handling") },
	].map((row) => {
		const label = testing && row.labelTesting ? row.labelTesting : row.label;
		return Object.assign({}, row, { labelField: label });
	});
};

instacertify.quote_default_section_keys = function (quotationType) {
	const testing = ["Testing", "Multiple Products / Multiple Services"].includes(quotationType);
	if (testing) {
		return [
			"about",
			"applicable_standards",
			"sample_required",
			"commercials",
			"deliverables",
			"timelines",
			"payment_terms",
			"sample_handling",
			"banking",
			"cancellation",
			"force_majeure",
			"confidentiality",
			"terms",
			"process",
			"validity",
			"documents_required",
		];
	}
	return [
		"about",
		"applicable_standards",
		"process",
		"validity",
		"commercials",
		"payment_terms",
		"timelines",
		"sample_required",
		"documents_required",
		"banking",
		"cancellation",
		"force_majeure",
		"confidentiality",
		"terms",
		"sample_handling",
		"deliverables",
	];
};

instacertify.ordered_quote_sections = function (frm, rows, orderField, quotationType) {
	const known = {};
	rows.forEach((row) => {
		known[row.key] = row;
	});
	let order = String((frm.doc && frm.doc[orderField]) || "")
		.split(",")
		.map((part) => part.trim())
		.filter((key) => known[key]);
	if (!order.length) order = instacertify.quote_default_section_keys(quotationType);
	instacertify.quote_default_section_keys(quotationType).forEach((key) => {
		if (!order.includes(key)) order.push(key);
	});
	return order.map((key) => known[key]).filter(Boolean);
};

instacertify.write_quote_text_field = function (frm, fieldname, value, commit) {
	if (!frm || !fieldname) return;
	frm.doc[fieldname] = value;
	const ctrl = frm.fields_dict && frm.fields_dict[fieldname];
	if (ctrl && ctrl.$input && ctrl.$input.get(0) !== document.activeElement) {
		ctrl.$input.val(value);
	}
	frm.dirty();
	if (!commit || !ctrl) return;
	Promise.resolve(frappe.model.set_value(frm.doctype, frm.docname, fieldname, value)).catch(() => {
		frm.doc[fieldname] = value;
	});
};

/**
 * Print Sections list: drag to set PDF order, type each printed heading, Show or Hide.
 * Used on Quotation (ic_ fields) and on the Quote Format Library template.
 */
instacertify.paint_print_section_board = function (frm, opts) {
	opts = opts || {};
	if (!frm || !frm.fields_dict) return;
	const prefix = opts.prefix == null ? "ic_" : opts.prefix;
	const sectionName = opts.section || prefix + "section_print_sections";
	const orderField = opts.orderField || prefix + "section_order";
	const typeField = opts.typeField || prefix + "quotation_type";
	const section = frm.fields_dict[sectionName];
	if (!section || !section.wrapper) return;
	section.wrapper.addClass("ic-monday-checks");
	const testing = ["Testing", "Multiple Products / Multiple Services"].includes(frm.doc[typeField]);
	const rows = instacertify.quote_section_rows(testing);
	const ordered = instacertify.ordered_quote_sections(frm, rows, orderField, frm.doc[typeField]);
	let board = section.wrapper.find(".ic-section-board");
	if (!board.length) {
		board = $('<div class="ic-section-board"></div>');
		const body = section.wrapper.find(".section-body").first();
		if (body.length) body.prepend(board);
		else section.wrapper.append(board);
	}
	const active = document.activeElement;
	if (active && board.get(0).contains(active) && active.tagName === "INPUT" && !opts.force) return;

	const field = (name) => prefix + name;
	const esc = (value) => frappe.utils.escape_html(value || "");
	const shown = (name) => {
		const key = field(name);
		return frm.doc[key] == null || cint(frm.doc[key]) === 1;
	};
	const headingValue = (labelName) => {
		const key = field(labelName);
		return frm.doc[key] || "";
	};

	const rowHtml = (row, idx) => {
		const on = shown(row.show);
		const colors = instacertify.QUOTE_SHOW_COLORS || {};
		const tone = colors[field(row.show)] || colors["ic_" + row.show] || ["#579bfc", "#ffffff"];
		const columns = (row.columns || [])
			.map(
				(col) => `<label class="ic-sec-col">
					<span>${esc(col.placeholder)}</span>
					<input type="text" data-label="${esc(field(col.field))}" value="${esc(headingValue(col.field))}" placeholder="${esc(__(col.placeholder))}" autocomplete="off" />
				</label>`
			)
			.join("");
		return `<div class="ic-sec-row ${on ? "is-on" : "is-off"}" draggable="false" data-key="${esc(row.key)}" style="--chip:${tone[0]};--ink:${tone[1]}">
			<button type="button" class="ic-sec-handle" draggable="true" title="${__("Drag to change the PDF order")}">⋮⋮</button>
			<span class="ic-sec-num">${idx + 1}</span>
			<label class="ic-sec-heading">
				<span>${esc(row.name)}</span>
				<input type="text" data-label="${esc(field(row.labelField))}" value="${esc(headingValue(row.labelField))}" placeholder="${esc(__(row.placeholder))}" autocomplete="off" />
			</label>
			${columns}
			<button type="button" class="ic-monday-chip ic-sec-toggle ${on ? "is-on" : "is-off"}" data-field="${esc(field(row.show))}">
				<span class="ic-monday-state">${on ? __("Show") : __("Hide")}</span>
			</button>
		</div>`;
	};

	let html = `<p class="ic-sec-help">${__(
		"Drag a row to set the order on the PDF. Type the heading that prints. Show keeps the section on the quote; Hide takes it off."
	)}</p>`;
	if (testing) {
		html += `<div class="ic-sec-row is-fixed">
			<span class="ic-sec-handle ic-sec-handle-fixed" title="${__("Subject stays at the top of a testing quote")}">•</span>
			<span class="ic-sec-num"> </span>
			<label class="ic-sec-heading">
				<span>${__("Subject")}</span>
				<input type="text" data-label="${esc(field("label_subject"))}" value="${esc(headingValue("label_subject"))}" placeholder="${esc(__("Subject"))}" autocomplete="off" />
			</label>
		</div>`;
	}
	html += ordered.map(rowHtml).join("");
	const totalOn = frm.doc[field("show_total")] == null || cint(frm.doc[field("show_total")]) === 1;
	html += `<div class="ic-sec-row is-fixed ${totalOn ? "is-on" : "is-off"}">
		<span class="ic-sec-handle ic-sec-handle-fixed">•</span>
		<span class="ic-sec-num"> </span>
		<div class="ic-sec-heading"><span>${__("Total / Final Costing")}</span><div class="ic-sec-note">${__(
			"Stays with Commercials. Hide this when a line is optional and the quote should not show a grand total."
		)}</div></div>
		<button type="button" class="ic-monday-chip ic-sec-toggle ${totalOn ? "is-on" : "is-off"}" data-field="${esc(field("show_total"))}">
			<span class="ic-monday-state">${totalOn ? __("Show") : __("Hide")}</span>
		</button>
	</div>`;
	board.html(html);

	const writeInput = (input, commit) => {
		const key = input.getAttribute("data-label");
		if (!key) return;
		instacertify.write_quote_text_field(frm, key, input.value, commit);
	};
	board.find("input[data-label]").on("input", function () {
		writeInput(this, false);
	});
	board.find("input[data-label]").on("change", function () {
		writeInput(this, true);
	});
	board.find(".ic-sec-toggle").on("click", function () {
		const key = this.getAttribute("data-field");
		const on = frm.doc[key] == null || cint(frm.doc[key]) === 1;
		const next = on ? 0 : 1;
		frm.doc[key] = next;
		const done = () => {
			if (prefix === "ic_" && typeof instacertify.apply_quotation_section_visibility === "function") {
				instacertify.toggle_quotation_sections(frm);
				instacertify.apply_quotation_section_visibility(frm);
			}
			instacertify.paint_print_section_board(frm, Object.assign({}, opts, { force: true }));
		};
		if (frm.fields_dict[key]) {
			Promise.resolve(frm.set_value(key, next)).then(done, done);
		} else {
			frm.dirty();
			done();
		}
	});

	let dragKey = "";
	board.find(".ic-sec-handle[draggable='true']").on("dragstart", function (evt) {
		dragKey = $(this).closest(".ic-sec-row").attr("data-key") || "";
		evt.originalEvent.dataTransfer.effectAllowed = "move";
		evt.originalEvent.dataTransfer.setData("text/plain", dragKey);
		$(this).closest(".ic-sec-row").addClass("is-dragging");
	});
	board.on("dragend", ".ic-sec-row", function () {
		$(this).removeClass("is-dragging");
	});
	board.on("dragover", ".ic-sec-row[data-key]", function (evt) {
		evt.preventDefault();
		evt.originalEvent.dataTransfer.dropEffect = "move";
		board.find(".ic-sec-row").removeClass("is-drop");
		$(this).addClass("is-drop");
	});
	board.on("drop", ".ic-sec-row[data-key]", function (evt) {
		evt.preventDefault();
		const target = $(this).attr("data-key");
		const source = dragKey || evt.originalEvent.dataTransfer.getData("text/plain");
		board.find(".ic-sec-row").removeClass("is-drop is-dragging");
		if (!source || !target || source === target) return;
		const keys = ordered.map((row) => row.key);
		const from = keys.indexOf(source);
		const to = keys.indexOf(target);
		if (from < 0 || to < 0) return;
		keys.splice(from, 1);
		keys.splice(to, 0, source);
		const value = keys.join(",");
		frm.doc[orderField] = value;
		const refresh = () => instacertify.paint_print_section_board(frm, Object.assign({}, opts, { force: true }));
		const keep = () => {
			frm.dirty();
			refresh();
		};
		if (frm.fields_dict[orderField]) {
			Promise.resolve(frappe.model.set_value(frm.doctype, frm.docname, orderField, value)).then(keep, keep);
		} else {
			keep();
		}
	});
};

instacertify.paint_quote_show_board = function (frm) {
	instacertify.paint_print_section_board(frm, { prefix: "ic_" });
};

instacertify.QUOTE_PRINT_SECTION_FIELDS = [
	"ic_show_about",
	"ic_show_applicable_standards",
	"ic_show_process",
	"ic_show_validity",
	"ic_show_sample_required",
	"ic_show_documents_required",
	"ic_show_timelines",
	"ic_show_deliverables",
	"ic_show_commercials",
	"ic_show_total",
	"ic_show_payment_terms",
	"ic_show_banking",
	"ic_show_cancellation",
	"ic_show_force_majeure",
	"ic_show_confidentiality",
	"ic_show_terms",
	"ic_show_sample_handling",
];

instacertify.set_all_quote_print_sections = function (frm, value) {
	(instacertify.QUOTE_PRINT_SECTION_FIELDS || []).forEach((f) => {
		if (frm.fields_dict[f]) {
			frm.set_value(f, value);
		}
	});
	instacertify.apply_quotation_section_visibility(frm);
	frappe.show_alert({
		message: value
			? __("All print sections set to Show")
			: __("All print sections set to Hide"),
		indicator: value ? "green" : "orange",
	});
};

/** Dialog: include/exclude sections + change Print/PDF sequence (1st, 2nd, 3rd…). */
instacertify.open_quote_print_sections_dialog = function (frm) {
	instacertify.open_arrange_quotation_sections_dialog(frm);
};

instacertify.open_arrange_quotation_sections_dialog = function (frm) {
	if (!frm) return;
	const catalog = [
		{ key: "about", show_field: "ic_show_about", label: __("About / Narrative") },
		{ key: "applicable_standards", show_field: "ic_show_applicable_standards", label: __("Applicable Standards") },
		{ key: "process", show_field: "ic_show_process", label: __("Process Steps") },
		{ key: "validity", show_field: "ic_show_validity", label: __("Validity") },
		{ key: "sample_required", show_field: "ic_show_sample_required", label: __("Sample Required") },
		{ key: "documents_required", show_field: "ic_show_documents_required", label: __("Documents Required") },
		{ key: "timelines", show_field: "ic_show_timelines", label: __("Estimated Timelines") },
		{ key: "deliverables", show_field: "ic_show_deliverables", label: __("Deliverables") },
		{ key: "commercials", show_field: "ic_show_commercials", label: __("Commercials / Test Lines") },
		{ key: "payment_terms", show_field: "ic_show_payment_terms", label: __("Payment Terms") },
		{ key: "banking", show_field: "ic_show_banking", label: __("Banking Details") },
		{ key: "cancellation", show_field: "ic_show_cancellation", label: __("Cancellation & Refund") },
		{ key: "force_majeure", show_field: "ic_show_force_majeure", label: __("Force Majeure") },
		{ key: "confidentiality", show_field: "ic_show_confidentiality", label: __("Confidentiality") },
		{ key: "terms", show_field: "ic_show_terms", label: __("Terms and Conditions") },
		{ key: "sample_handling", show_field: "ic_show_sample_handling", label: __("Sample Handling Policy") },
	];
	const defaultsByType =
		["Testing", "Multiple Products / Multiple Services"].includes(frm.doc.ic_quotation_type)
			? [
					"about",
					"applicable_standards",
					"sample_required",
					"commercials",
					"deliverables",
					"timelines",
					"payment_terms",
					"sample_handling",
					"banking",
					"cancellation",
					"force_majeure",
					"confidentiality",
					"terms",
					"process",
					"validity",
					"documents_required",
			  ]
			: [
					"about",
					"applicable_standards",
					"process",
					"validity",
					"commercials",
					"payment_terms",
					"timelines",
					"sample_required",
					"documents_required",
					"banking",
					"cancellation",
					"force_majeure",
					"confidentiality",
					"terms",
					"sample_handling",
					"deliverables",
			  ];
	let order = (frm.doc.ic_section_order || "")
		.split(",")
		.map((s) => s.trim())
		.filter(Boolean);
	if (!order.length) order = defaultsByType.slice();
	defaultsByType.forEach((k) => {
		if (!order.includes(k)) order.push(k);
	});
	order = order.filter((k) => catalog.some((c) => c.key === k));

	const byKey = {};
	catalog.forEach((c) => {
		byKey[c.key] = c;
	});

	const state = order.map((key) => {
		const c = byKey[key];
		const show = frm.doc[c.show_field];
		return {
			key,
			label: c.label,
			show_field: c.show_field,
			include: show == null ? 1 : cint(show),
		};
	});

	const d = new frappe.ui.Dialog({
		title: __("Arrange Quotation Sections"),
		size: "large",
		fields: [
			{
				fieldtype: "HTML",
				fieldname: "help",
				options: `<p class="text-muted" style="margin:0 0 10px;">${__(
					"Uncheck <b>Include</b> to hide a section on this quote (form + Print/PDF). Example: untick Validity, Payment Terms, or Estimated Timelines. Use ↑ ↓ for print order."
				)}</p>
				<label style="display:flex;align-items:center;gap:8px;margin:0 0 12px;padding:8px 10px;border:1px solid var(--border-color,#d0d7de);border-radius:6px;background:#f8fafc;cursor:pointer;">
					<input type="checkbox" class="ic-show-total-opt" ${frm.doc.ic_show_total == null || cint(frm.doc.ic_show_total) === 1 ? "checked" : ""}/>
					<span><b>${__("Show Total / Final Costing")}</b> — ${__(
						"Leave unchecked for optional line choices. Quote will not include a Final Costing or Grand Total section."
					)}</span>
				</label>
				<div class="ic-section-arrange-list" style="max-height:420px;overflow:auto;"></div>`,
			},
		],
		primary_action_label: __("Apply"),
		primary_action() {
			const keys = state.map((r) => r.key);
			const showTotal = d.$wrapper.find(".ic-show-total-opt").is(":checked") ? 1 : 0;
			const chain = Promise.resolve();
			let p = chain;
			if (frm.fields_dict.ic_section_order) {
				p = p.then(() =>
					Promise.resolve(frm.set_value("ic_section_order", keys.join(","))).catch(() => {
						frm.doc.ic_section_order = keys.join(",");
					})
				);
			} else {
				frm.doc.ic_section_order = keys.join(",");
			}
			if (frm.fields_dict.ic_show_total) {
				p = p.then(() =>
					Promise.resolve(frm.set_value("ic_show_total", showTotal)).catch(() => {
						frm.doc.ic_show_total = showTotal;
					})
				);
			} else {
				frm.doc.ic_show_total = showTotal;
			}
			state.forEach((row) => {
				if (!frm.fields_dict[row.show_field]) {
					frm.doc[row.show_field] = cint(row.include);
					return;
				}
				p = p.then(() =>
					Promise.resolve(frm.set_value(row.show_field, cint(row.include))).catch(() => {
						frm.doc[row.show_field] = cint(row.include);
					})
				);
			});
			p.then(() => {
				instacertify.toggle_quotation_sections(frm);
				instacertify.apply_quotation_section_visibility(frm);
				d.hide();
				frappe.show_alert({
					message: __("Sections updated — Save, then Print / Share"),
					indicator: "green",
				});
			});
		},
	});

	function applyIncludeLive(row) {
		if (!row || !row.show_field) return;
		const val = cint(row.include);
		frm.doc[row.show_field] = val;
		if (frm.fields_dict[row.show_field]) {
			Promise.resolve(frm.set_value(row.show_field, val)).catch(() => {
				frm.doc[row.show_field] = val;
			});
		}
		instacertify.apply_quotation_section_visibility(frm);
	}

	function applyShowTotalLive() {
		const val = d.$wrapper.find(".ic-show-total-opt").is(":checked") ? 1 : 0;
		frm.doc.ic_show_total = val;
		if (frm.fields_dict.ic_show_total) {
			Promise.resolve(frm.set_value("ic_show_total", val)).catch(() => {
				frm.doc.ic_show_total = val;
			});
		}
		instacertify.toggle_quotation_sections(frm);
		instacertify.apply_quotation_section_visibility(frm);
	}

	function render() {
		const $list = d.$wrapper.find(".ic-section-arrange-list");
		if (!$list.length) return;
		const highlight = new Set(["validity", "payment_terms", "timelines"]);
		const rows = state
			.map((row, idx) => {
				const hi = highlight.has(row.key)
					? "border-color:#EA661E;background:#fff8f3;"
					: "border-color:var(--border-color,#d0d7de);background:#fff;";
				return `<div class="ic-section-arrange-row" data-idx="${idx}" style="
					display:flex;align-items:center;gap:10px;padding:8px 10px;margin:4px 0;
					border:1px solid;border-radius:6px;${hi}">
					<span style="width:28px;text-align:center;color:#667;font-weight:600;">${idx + 1}</span>
					<label style="flex:1;margin:0;display:flex;align-items:center;gap:8px;cursor:pointer;">
						<input type="checkbox" class="ic-sec-include" ${row.include ? "checked" : ""}/>
						<span><b>${__("Include")}</b> — ${frappe.utils.escape_html(row.label)}</span>
					</label>
					<button type="button" class="btn btn-xs btn-default ic-sec-up" title="${__("Move up")}">↑</button>
					<button type="button" class="btn btn-xs btn-default ic-sec-down" title="${__("Move down")}">↓</button>
				</div>`;
			})
			.join("");
		$list.html(rows);
		$list.find(".ic-sec-include").on("change", function () {
			const idx = cint($(this).closest(".ic-section-arrange-row").data("idx"));
			state[idx].include = $(this).is(":checked") ? 1 : 0;
			applyIncludeLive(state[idx]);
		});
		$list.find(".ic-sec-up").on("click", function () {
			const idx = cint($(this).closest(".ic-section-arrange-row").data("idx"));
			if (idx <= 0) return;
			const tmp = state[idx - 1];
			state[idx - 1] = state[idx];
			state[idx] = tmp;
			render();
		});
		$list.find(".ic-sec-down").on("click", function () {
			const idx = cint($(this).closest(".ic-section-arrange-row").data("idx"));
			if (idx >= state.length - 1) return;
			const tmp = state[idx + 1];
			state[idx + 1] = state[idx];
			state[idx] = tmp;
			render();
		});
	}

	d.show();
	setTimeout(() => {
		render();
		d.$wrapper.find(".ic-show-total-opt").off("change.icTotal").on("change.icTotal", applyShowTotalLive);
	}, 50);
};

/** Move a print field onto a visible section so its depends_on cannot hide it. */
instacertify.park_quote_field = function (frm, fieldname, afterName, show) {
	const field = frm.fields_dict && frm.fields_dict[fieldname];
	if (!field || !field.$wrapper || !field.$wrapper.length) return;
	if (!show) {
		field.$wrapper.addClass("hide").hide();
		return;
	}
	if (field.df) {
		field.df.hidden = 0;
		field.df.depends_on = "";
	}
	try {
		frm.set_df_property(fieldname, "hidden", 0);
		frm.set_df_property(fieldname, "depends_on", "");
	} catch (e) {
		/* ignore */
	}
	field.$wrapper.removeClass("hide").show();
	const after = afterName && frm.fields_dict[afterName];
	if (after && after.$wrapper && after.$wrapper.length && after.$wrapper.is(":visible")) {
		field.$wrapper.insertAfter(after.$wrapper);
	}
};

/** Hide form fields for sections unchecked in Arrange / Print Sections. */
instacertify.apply_quotation_section_visibility = function (frm) {
	if (!frm || !frm.fields_dict) return;
	const isOn = (f) => frm.doc[f] == null || cint(frm.doc[f]) === 1;
	const map = {
		ic_show_about: [
			"ic_section_about",
			"ic_about_service",
			"ic_about_testing",
			"ic_scope_of_work",
		],
		ic_show_applicable_standards: [
			"ic_applicable_standard",
			"ic_standard_narrative",
			"ic_applicable_standards_text",
		],
		ic_show_process: ["ic_process_steps"],
		ic_show_validity: ["ic_validity_text", "ic_validity_days", "ic_label_validity"],
		ic_show_sample_required: ["ic_sample_required", "ic_samples_note"],
		ic_show_documents_required: ["ic_documents_required"],
		ic_show_timelines: [
			"ic_estimated_timeline",
			"ic_timeline_details",
			"ic_section_docs_timeline",
			"ic_label_timelines",
			"ic_label_timeline",
		],
		ic_show_deliverables: ["ic_deliverables"],
		ic_show_commercials: [
			"ic_section_test_lines",
			"ic_test_items",
			"ic_section_costing",
			"ic_cost_items",
			"ic_commercials_notes",
		],
		ic_show_payment_terms: [
			"ic_payment_terms",
			"ic_label_payment_terms",
			"ic_label_payment_term",
		],
		ic_show_banking: ["ic_bank_account"],
		ic_show_cancellation: ["ic_cancellation_policy"],
		ic_show_force_majeure: ["ic_force_majeure"],
		ic_show_confidentiality: ["ic_confidentiality"],
		ic_show_terms: ["ic_terms_and_conditions"],
		ic_show_sample_handling: ["ic_sample_handling_policy"],
	};

	const hideField = (fname, show) => {
		if (!frm.fields_dict[fname]) return;
		try {
			frm.set_df_property(fname, "hidden", show ? 0 : 1);
		} catch (e) {
			/* ignore */
		}
		frm.toggle_display(fname, !!show);
		// Also hide the wrapper so depends_on cannot force it back open
		try {
			const $w = frm.fields_dict[fname].$wrapper;
			if ($w && $w.length) {
				if (show) $w.removeClass("hide").show();
				else $w.addClass("hide").hide();
			}
			const section = frm.fields_dict[fname].section;
			if (section && section.wrapper) {
				// leave section wrapper alone unless this IS a section break
			}
		} catch (e) {
			/* ignore */
		}
	};

	Object.keys(map).forEach((showField) => {
		if (!frm.fields_dict[showField] && frm.doc[showField] == null) return;
		const on = isOn(showField);
		(map[showField] || []).forEach((f) => hideField(f, on));
	});

	// Final Costing strip: Commercials on + Show Total on + no Do Not Sum lines
	const hasDoNotSum = (frm.doc.ic_cost_items || []).some((r) => cint(r.exclude_from_total));
	const showTotals =
		isOn("ic_show_commercials") && isOn("ic_show_total") && !hasDoNotSum;
	[
		"ic_section_cost_totals",
		"ic_commercial_value",
		"ic_passthrough_value",
		"ic_total_quoted_value",
	].forEach((f) => hideField(f, showTotals));

	// Scope section: visible if about OR deliverables still included
	if (frm.fields_dict.ic_section_scope) {
		hideField("ic_section_scope", isOn("ic_show_about") || isOn("ic_show_deliverables"));
	}

	// Policies section: show if any related block is on
	if (frm.fields_dict.ic_section_policies) {
		const any =
			isOn("ic_show_payment_terms") ||
			isOn("ic_show_cancellation") ||
			isOn("ic_show_confidentiality") ||
			isOn("ic_show_banking");
		hideField("ic_section_policies", any);
	}

	// Terms section
	if (frm.fields_dict.ic_section_terms) {
		hideField(
			"ic_section_terms",
			isOn("ic_show_terms") || isOn("ic_show_force_majeure")
		);
	}

	// Testing quotes keep only the printable timeline in this section.
	if (frm.doc.ic_quotation_type === "Testing") {
		["ic_service_name", "ic_certification_type", "ic_applicable_standard", "ic_column_break_svc"].forEach(
			(f) => hideField(f, false)
		);
		hideField("ic_section_service", isOn("ic_show_timelines") || isOn("ic_show_validity"));
		instacertify.label_testing_timeline_section(frm);
		if (frm.fields_dict.ic_estimated_timeline) {
			frm.set_df_property("ic_estimated_timeline", "read_only", 0);
			frm.set_df_property("ic_estimated_timeline", "label", __("Estimated Testing Timeline"));
		}
		const open =
			"eval:in_list(['Consulting','Renewal','Service','Other','Testing','Multiple Products / Multiple Services'], doc.ic_quotation_type)";
		["ic_section_about", "ic_section_docs_timeline", "ic_section_scope"].forEach((name) => {
			if (frm.fields_dict[name]) frm.set_df_property(name, "depends_on", open);
		});
		hideField(
			"ic_section_about",
			isOn("ic_show_about") || isOn("ic_show_process") || isOn("ic_show_applicable_standards")
		);
		if (frm.fields_dict.ic_process_steps) {
			frm.set_df_property("ic_process_steps", "read_only", 0);
		}
		if (frm.fields_dict.ic_section_about) {
			frm.set_df_property(
				"ic_section_about",
				"label",
				isOn("ic_show_about") ? __("About") : __("Process")
			);
		}
		hideField(
			"ic_section_docs_timeline",
			isOn("ic_show_validity") ||
				isOn("ic_show_documents_required") ||
				isOn("ic_show_sample_required") ||
				isOn("ic_show_timelines")
		);
		[
			["ic_validity_text", "ic_show_validity", __("Validity")],
			["ic_documents_required", "ic_show_documents_required", __("Documents Required")],
			["ic_sample_required", "ic_show_sample_required", __("Sample Required")],
			["ic_timeline_details", "ic_show_timelines", __("Timeline text")],
			["ic_deliverables", "ic_show_deliverables", __("Deliverables")],
			["ic_scope_of_work", "ic_show_about", __("About / scope")],
		].forEach(([name, flag, label]) => {
			hideField(name, isOn(flag));
			if (frm.fields_dict[name]) {
				frm.set_df_property(name, "read_only", 0);
				frm.set_df_property(name, "label", label);
			}
		});
		hideField("ic_section_scope", isOn("ic_show_deliverables") || isOn("ic_show_about"));
		if (frm.fields_dict.ic_sample_required) {
			frm.set_df_property(
				"ic_sample_required",
				"description",
				__(
					"Edit this box. Suggested sample text is filled in from the test lines. The PDF prints only this box."
				)
			);
		}
		if (frm.fields_dict.ic_samples_note) {
			frm.set_df_property(
				"ic_samples_note",
				"description",
				__("Optional note under the sample text. Edit or clear it. The PDF prints it once.")
			);
		}
	}
	const aboutOn = isOn("ic_show_about");
	instacertify.park_quote_field(frm, "ic_about_service", "ic_section_about", aboutOn);
	instacertify.park_quote_field(frm, "ic_scope_of_work", "ic_about_service", aboutOn);
	instacertify.park_quote_field(frm, "ic_about_testing", "ic_scope_of_work", aboutOn);
	instacertify.park_quote_field(
		frm,
		"ic_applicable_standards_text",
		"ic_standard_narrative",
		isOn("ic_show_applicable_standards")
	);
	instacertify.park_quote_field(
		frm,
		"ic_sample_handling_policy",
		"ic_confidentiality",
		isOn("ic_show_sample_handling")
	);
	instacertify.park_quote_field(frm, "ic_gst_note", "ic_payment_terms", isOn("ic_show_payment_terms"));
	instacertify.paint_quote_section_headings(frm);
	instacertify.paint_quote_sample_box(frm);
};

instacertify.quote_heading_visible = function (frm, fieldname) {
	const field = frm.fields_dict && frm.fields_dict[fieldname];
	if (!field || !field.$wrapper || !field.$wrapper.length) return false;
	const node = field.$wrapper.get(0);
	if (node.classList.contains("hide")) return false;
	return getComputedStyle(node).display !== "none";
};

instacertify.paint_quote_section_headings = function (frm) {
	if (!frm || !frm.fields_dict) return;
	const testing = frm.doc.ic_quotation_type === "Testing";
	const rows = [
		["ic_subject", "ic_label_subject", "Subject"],
		["ic_about_testing", "ic_label_about_testing", "ABOUT"],
		["ic_about_service", "ic_label_about", "ABOUT"],
		["ic_applicable_standards_text", "ic_label_applicable_standards", "Applicable Standards"],
		["ic_standard_narrative", "ic_label_standard", "Standard Applicable"],
		["ic_process_steps", "ic_label_process", "Process"],
		["ic_validity_text", "ic_label_validity", "Validity"],
		["ic_sample_required", testing ? "ic_label_samples_requirements" : "ic_label_sample_required", "Sample Required"],
		["ic_documents_required", "ic_label_documents_required", "Documents Required"],
		["ic_estimated_timeline", testing ? "ic_label_timeline" : "ic_label_timelines", "Timeline"],
		["ic_deliverables", "ic_label_deliverable", "Deliverables"],
		["ic_payment_terms", testing ? "ic_label_payment_term" : "ic_label_payment_terms", "Payment Terms"],
		["ic_sample_handling_policy", "ic_label_sample_handling", "Sample handling & disposal policy"],
		["ic_bank_account", "ic_label_banking", "Our Banking Details"],
		["ic_cancellation_policy", "ic_label_cancellation", "Cancellation & Refund Policy"],
		["ic_confidentiality", "ic_label_confidentiality", "Confidentiality & Data Protection"],
		["ic_force_majeure", "ic_label_force_majeure", "Force Majeure"],
		["ic_terms_and_conditions", "ic_label_terms", "Terms and Conditions"],
		["ic_section_test_lines", "ic_label_commercials", "Commercials"],
	];
	rows.forEach(([anchor, labelField, placeholder]) => {
		const field = frm.fields_dict[anchor];
		if (!field || !field.$wrapper) return;
		const show = instacertify.quote_heading_visible(frm, anchor);
		let box = field.$wrapper.find(".ic-quote-heading");
		if (!show) {
			box.remove();
			return;
		}
		if (!box.length) {
			box = $(
				`<label class="ic-quote-heading"><span>${__("Printed heading")}</span><input type="text" autocomplete="off" /></label>`
			);
			const body = field.$wrapper.children(".section-body");
			if (body.length) body.prepend(box);
			else field.$wrapper.prepend(box);
			box.find("input").on("input change", function (evt) {
				const key = this.closest(".ic-quote-heading").getAttribute("data-label");
				const value = this.value;
				if (!key) return;
				frm.doc[key] = value;
				const hidden = frm.fields_dict[key];
				if (hidden && hidden.$input && hidden.$input.get(0) !== document.activeElement) {
					hidden.$input.val(value);
				}
				frm.dirty();
				if (evt.type === "change") {
					frappe.model.set_value(frm.doctype, frm.docname, key, value || "");
				}
			});
		}
		box.attr("data-label", labelField);
		const input = box.find("input").get(0);
		box.find("span").text(__("Printed heading"));
		input.setAttribute("placeholder", __(placeholder));
		if (document.activeElement !== input) {
			input.value = frm.doc[labelField] || "";
		}
	});
};

/** Plain text of a Text Editor value, for comparing the sample box with the suggestion. */
instacertify.quote_plain_text = function (value) {
	const node = document.createElement("div");
	node.innerHTML = String(value || "");
	return (node.textContent || "").replace(/\s+/g, " ").trim();
};

/**
 * Put the test-line sample sentence into the Sample Required box.
 * The PDF prints that box only, so the suggestion and a hand-typed line
 * are never both on the page. A sentence the user has edited is left as-is.
 */
instacertify.paint_quote_sample_box = function (frm) {
	if (!frm || !frm.fields_dict || frm.doc.ic_quotation_type !== "Testing") return;
	if (cint(frm.doc.docstatus) === 1) return;
	if (frm._ic_sample_box_writing) return;
	const field = frm.fields_dict.ic_sample_required;
	if (!field || !field.$wrapper) return;
	const active = document.activeElement;
	if (active && field.$wrapper.get(0).contains(active)) return;
	const lines = [];
	(frm.doc.ic_test_items || []).forEach((row) => {
		let text = (row.sample_requirement || "").trim();
		if (!text) text = instacertify.quote_sample_requirement_text(row.number_of_samples);
		const title = String(row.applicable_standard || row.test_name || "").trim();
		lines.push(title ? title + ": " + text : text);
	});
	if (!lines.length) return;
	const autoPlain = lines.join(" ");
	const savedPlain = instacertify.quote_plain_text(frm.doc.ic_sample_required);
	const last = field.$wrapper.attr("data-auto-sample") || "";
	field.$wrapper.attr("data-auto-sample", autoPlain);
	if (savedPlain && savedPlain !== last) return;
	if (savedPlain === autoPlain) return;
	const html = lines
		.map((line) => "<p>" + frappe.utils.escape_html(line) + "</p>")
		.join("");
	if ((frm.doc.ic_sample_required || "") === html) return;
	frm._ic_sample_writes = frm._ic_sample_writes || {};
	frm._ic_sample_writes[autoPlain] = (frm._ic_sample_writes[autoPlain] || 0) + 1;
	if (frm._ic_sample_writes[autoPlain] > 2) return;
	frm._ic_sample_box_writing = true;
	const release = () => {
		frm._ic_sample_box_writing = false;
	};
	Promise.resolve(
		frappe.model.set_value(frm.doctype, frm.docname, "ic_sample_required", html)
	).then(release, release);
};

instacertify.hide_sales_order_button = function (frm) {
	const hide = () => {
		frm.remove_custom_button(__("Sales Order"), __("Create"));
		frm.page &&
			frm.page.btn_secondary &&
			frm.page.btn_secondary.find('.inner-group-button:contains("Sales Order")').remove();
	};
	hide();
	setTimeout(hide, 300);
	setTimeout(hide, 800);
};

/**
 * Unlock every quotation content field for editing.
 * Banking details (account number / IFSC / UPI) stay on IC Bank Account —
 * only the bank account Link is choosable on the quote.
 * Does not force-show fields — section visibility stays with toggle_quotation_sections.
 */
instacertify.unlock_quotation_content_fields = function (frm) {
	if (!frm || !frm.fields_dict) return;

	const keep_read_only = new Set([
		"ic_quote_number",
		"ic_primary_assignee",
		"ic_share_token",
		"ic_shared_on",
		"ic_customer_remarks",
		"ic_qr_code",
		"ic_commercial_value",
		"ic_passthrough_value",
		"ic_total_quoted_value",
		"naming_series",
		"amended_from",
	]);

	Object.keys(frm.fields_dict).forEach((fieldname) => {
		const df = frm.fields_dict[fieldname].df;
		if (!df) return;
		const ft = df.fieldtype;
		if (
			[
				"Section Break",
				"Column Break",
				"Tab Break",
				"HTML",
				"Heading",
				"Button",
				"Fold",
			].includes(ft)
		) {
			return;
		}
		if (keep_read_only.has(fieldname)) return;
		instacertify.set_df_if_changed(frm, fieldname, "read_only", 0);
	});

	[
		"ic_label_about",
		"ic_label_standard",
		"ic_label_process",
		"ic_label_validity",
		"ic_label_commercials",
		"ic_label_particulars_col",
		"ic_label_charges_col",
		"ic_label_payment_terms",
		"ic_label_timelines",
		"ic_label_sample_required",
		"ic_label_documents_required",
		"ic_label_banking",
		"ic_label_cancellation",
		"ic_label_force_majeure",
		"ic_label_confidentiality",
		"ic_label_subject",
		"ic_label_about_testing",
		"ic_label_applicable_standards",
		"ic_label_samples_requirements",
		"ic_label_deliverable",
		"ic_label_timeline",
		"ic_label_payment_term",
		"ic_label_sample_handling",
		"ic_label_terms",
		"ic_about_service",
		"ic_standard_narrative",
		"ic_process_steps",
		"ic_validity_text",
		"ic_timeline_details",
		"ic_sample_required",
		"ic_documents_required",
		"ic_commercials_notes",
		"ic_scope_of_work",
		"ic_deliverables",
		"ic_estimated_timeline",
		"ic_subject",
		"ic_about_testing",
		"ic_applicable_standards_text",
		"ic_samples_note",
		"ic_gst_note",
		"ic_sample_handling_policy",
		"ic_payment_terms",
		"ic_cancellation_policy",
		"ic_confidentiality",
		"ic_terms_and_conditions",
		"ic_force_majeure",
		"ic_service_name",
		"ic_service_family",
		"ic_certification_type",
		"ic_applicable_standard",
		"ic_validity_days",
		"ic_cost_items",
		"ic_test_items",
	].forEach((f) => instacertify.set_df_if_changed(frm, f, "read_only", 0));

	// Content fields: label is body text only — print section bar is the heading (don't repeat)
	const contentLabels = [
		["ic_payment_terms", __("Payment terms text"), __("Printed under the Payment Terms heading — do not repeat the heading here.")],
		["ic_cancellation_policy", __("Cancellation policy text"), __("Printed under Cancellation heading — no need to repeat the title.")],
		["ic_confidentiality", __("Confidentiality text"), __("Printed under Confidentiality heading — body only.")],
		["ic_terms_and_conditions", __("Terms text"), __("Printed under Terms and Conditions — do not repeat the heading.")],
		["ic_force_majeure", __("Force majeure text"), __("Printed under Force Majeure heading — body only.")],
		["ic_sample_required", __("Sample required text"), __("Printed under Sample Required — body only, no repeated heading.")],
		["ic_deliverables", __("Deliverables text"), __("Printed under Deliverables heading — body only.")],
		["ic_documents_required", __("Documents required text"), __("Printed under Documents Required — body only.")],
		["ic_timeline_details", __("Timeline details"), __("Printed under Timelines — body only.")],
		["ic_sample_handling_policy", __("Sample handling text"), __("Printed under Sample handling heading — body only.")],
		["ic_about_service", __("About / narrative text"), __("Printed under About heading — body only.")],
		["ic_about_testing", __("About testing text"), __("Printed under About heading — body only.")],
		["ic_scope_of_work", __("Scope text"), __("Printed under About / scope — body only.")],
	];
	contentLabels.forEach(([f, label, desc]) => {
		if (!frm.fields_dict[f]) return;
		frm.set_df_property(f, "label", label);
		frm.set_df_property(f, "description", desc);
	});

	(instacertify.QUOTE_PRINT_SECTION_FIELDS || []).forEach((f) => {
		if (!frm.fields_dict[f]) return;
		frm.set_df_property(f, "read_only", 0);
		if (frm.doc[f] == null) frm.doc[f] = 1;
	});

	// Test lines — unlock sample + overrideable lab info (keep Total Price calculated)
	instacertify.unlock_test_item_sample_fields(frm);
	const test_grid = frm.fields_dict.ic_test_items && frm.fields_dict.ic_test_items.grid;
	if (test_grid) {
		[
			"sample_type",
			"testing_timeline",
			"description",
			"product_name",
			"test_name",
			"applicable_standard",
			"purchase_price",
			"suggested_selling_price",
			"laboratory",
			"laboratory_location",
			"laboratory_accreditation",
		].forEach((f) => {
			test_grid.update_docfield_property(f, "read_only", 0);
		});
		test_grid.update_docfield_property("testing_charges", "read_only", 1);
	}

	const cost_grid = frm.fields_dict.ic_cost_items && frm.fields_dict.ic_cost_items.grid;
	if (cost_grid) {
		[
			"cost_component",
			"particulars",
			"description",
			"amount",
			"qty",
			"charges_display",
			"exclude_from_total",
			"line_label",
			"currency",
			"payment_destination",
			"revenue_treatment",
			"is_passthrough",
		].forEach((f) => {
			try {
				cost_grid.update_docfield_property(f, "read_only", 0);
			} catch (e) {}
		});
		try {
			cost_grid.update_docfield_property("charges_display", "hidden", 0);
			cost_grid.update_docfield_property("exclude_from_total", "hidden", 0);
			cost_grid.update_docfield_property("line_label", "hidden", 0);
		} catch (e) {}
	}
};

instacertify.label_testing_timeline_section = function (frm) {
	const section = (frm.layout && frm.layout.sections || []).find(
		(row) => row.df && row.df.fieldname === "ic_section_service"
	);
	if (!section) return;
	section.df.label = __("Timeline");
	if (section.set_label) section.set_label(__("Timeline"));
	const columns = section.wrapper && section.wrapper.find(".form-column");
	if (columns && columns.length > 1) {
		columns.first().hide();
		columns.last().css({ width: "100%", maxWidth: "100%" });
	}
};

instacertify.toggle_quotation_sections = function (frm) {
	const t = frm.doc.ic_quotation_type;
	const consultingLike = ["Consulting", "Renewal", "Service", "Other", "Multiple Products / Multiple Services"];
	const isConsulting = consultingLike.includes(t);
	const isTesting = ["Testing", "Multiple Products / Multiple Services"].includes(t);
	const showTestLines = isTesting || isConsulting;
	const sectionOn = (f) => frm.doc[f] == null || cint(frm.doc[f]) === 1;
	// These sections hold the text that prints. Keep them on the form whenever
	// that part of the quotation is included, including Testing quotes.
	frm.toggle_display(
		"ic_section_about",
		sectionOn("ic_show_about") ||
			sectionOn("ic_show_process") ||
			sectionOn("ic_show_applicable_standards")
	);
	frm.toggle_display(
		"ic_section_docs_timeline",
		sectionOn("ic_show_validity") ||
			sectionOn("ic_show_sample_required") ||
			sectionOn("ic_show_documents_required") ||
			sectionOn("ic_show_timelines")
	);
	frm.toggle_display(
		"ic_section_scope",
		sectionOn("ic_show_about") ||
			sectionOn("ic_show_deliverables") ||
			sectionOn("ic_show_commercials")
	);
	if (frm.fields_dict.ic_section_service) {
		frm.set_df_property(
			"ic_section_service",
			"depends_on",
			"eval:in_list(['Consulting','Renewal','Service','Other','Testing','Multiple Products / Multiple Services'], doc.ic_quotation_type)"
		);
	}
	// Testing quotes print ic_estimated_timeline. That field lives in this section,
	// which used to open only for consulting, so the timeline could not be edited.
	const showTimeline = sectionOn("ic_show_timelines");
	frm.toggle_display(
		"ic_section_service",
		isConsulting || (isTesting && showTimeline)
	);
	["ic_service_name", "ic_certification_type", "ic_applicable_standard", "ic_column_break_svc"].forEach(
		(f) => {
			if (frm.fields_dict[f]) frm.toggle_display(f, isConsulting);
		}
	);
	if (frm.fields_dict.ic_estimated_timeline) {
		frm.set_df_property("ic_estimated_timeline", "read_only", 0);
		frm.set_df_property(
			"ic_estimated_timeline",
			"label",
			isTesting && !isConsulting
				? __("Estimated Testing Timeline")
				: __("Estimated Certification Timeline")
		);
		frm.set_df_property(
			"ic_estimated_timeline",
			"description",
			isTesting
				? __("Edit this box. The PDF prints only this text.")
				: __("Edit this box. The PDF prints only this text.")
		);
	}
	if (isTesting && !isConsulting) instacertify.label_testing_timeline_section(frm);
	// Testing narrative only for Testing; Test Lines (lab charges) for Testing + Consulting
	frm.toggle_display("ic_section_testing", isTesting);
	["ic_section_test_lines", "ic_test_items"].forEach((f) =>
		frm.toggle_display(f, showTestLines && sectionOn("ic_show_commercials"))
	);
	frm.toggle_display("ic_section_products", t === "Multiple Products / Multiple Services");

	[
		"ic_section_costing",
		"ic_cost_items",
		"ic_commercials_notes",
	].forEach((f) => {
		if (frm.fields_dict[f]) frm.toggle_display(f, sectionOn("ic_show_commercials"));
	});
	[
		"ic_section_cost_totals",
		"ic_commercial_value",
		"ic_passthrough_value",
		"ic_total_quoted_value",
	].forEach((f) => {
		if (frm.fields_dict[f]) {
			const hasDoNotSum = (frm.doc.ic_cost_items || []).some((r) =>
				cint(r.exclude_from_total)
			);
			frm.toggle_display(
				f,
				sectionOn("ic_show_commercials") &&
					sectionOn("ic_show_total") &&
					!hasDoNotSum
			);
		}
	});
	// Do NOT force-show policies/terms/bank here — apply_quotation_section_visibility owns that
	// (force-show was merging unchecked sections back into the form).

	// Prefill / narrative fields — fully editable on every quote (except banking details)
	instacertify.unlock_quotation_content_fields(frm);

	if (frm.fields_dict.ic_bank_account) {
		frm.set_query("ic_bank_account", () => ({
			filters: { is_active: 1 },
		}));
		frm.set_df_property(
			"ic_bank_account",
			"label",
			__("Bank Account for this Quote")
		);
		frm.set_df_property(
			"ic_bank_account",
			"description",
			__(
				"Select which bank account prints on the PDF. Account number, IFSC, and UPI come from IC Bank Account and are not edited on the quote."
			)
		);
		// Banking details themselves stay locked — only the account Link is choosable
		frm.set_df_property("ic_bank_account", "read_only", 0);
	}
	if (frm.fields_dict.ic_section_costing) {
		const hasDoNotSum = (frm.doc.ic_cost_items || []).some((r) => cint(r.exclude_from_total));
		const hideTotals = hasDoNotSum || !sectionOn("ic_show_total");
		frm.set_df_property(
			"ic_section_costing",
			"label",
			hideTotals
				? __("Commercials / Other Charges")
				: isTesting
					? __("Commercials / Other Charges (with Test Lines → Final Costing)")
					: __("Cost Breakdown / Commercials")
		);
	}
	if (frm.fields_dict.ic_section_testing) {
		frm.set_df_property("ic_section_testing", "label", __("Testing Details"));
	}
	if (frm.fields_dict.ic_section_test_lines) {
		frm.set_df_property(
			"ic_section_test_lines",
			"label",
			__("Test Lines — Laboratory, Scope & Charges")
		);
	}
	if (frm.fields_dict.ic_test_items) {
		frm.set_df_property(
			"ic_test_items",
			"description",
			__(
				"Lab → Test → Standard fills Unit Price. Edit No. of Samples — Total Price = Unit Price × samples. Purchase Price is internal only (not printed)."
			)
		);
	}
	instacertify.unlock_test_item_sample_fields(frm);
	instacertify.configure_test_item_price_columns(frm);
	if (frm.fields_dict.ic_section_cost_totals) {
		frm.set_df_property(
			"ic_section_cost_totals",
			"label",
			isTesting || showTestLines
				? __("Final Costing (Test Lines + Commercials)")
				: __("Final Costing")
		);
	}
	if (frm.fields_dict.ic_cost_items) {
		const hasDoNotSum = (frm.doc.ic_cost_items || []).some((r) => cint(r.exclude_from_total));
		const hideTotals = hasDoNotSum || !sectionOn("ic_show_total");
		frm.set_df_property(
			"ic_cost_items",
			"description",
			hideTotals
				? __(
						"Optional / selectable lines — no grand total on this quote. Unit Price or Custom Value. Default currency {0}.",
						[frm.doc.currency || "INR"]
				  )
				: showTestLines
					? __(
							"Customisable commercials. Unit Price or Custom Value (text). Do Not Sum = no grand total on quote. Default currency {0}.",
							[frm.doc.currency || "INR"]
					  )
					: __(
							"Unit Price or Custom Value (text). Do Not Sum = no grand total on quote. Default currency {0}.",
							[frm.doc.currency || "INR"]
					  )
		);
	}
	instacertify.sync_quote_cost_currency(frm);
	instacertify.render_customer_currency_banner(frm);
	instacertify.renumber_quotation_section_headers(frm);
	if (frm.fields_dict.ic_section_policies) {
		frm.set_df_property(
			"ic_section_policies",
			"label",
			__("Payment, Cancellation & Confidentiality")
		);
	}
	if (frm.fields_dict.ic_section_terms) {
		frm.set_df_property("ic_section_terms", "label", __("Terms & Force Majeure"));
	}
	if (isTesting) {
		["ic_samples_note", "ic_gst_note", "ic_sample_handling_policy"].forEach((f) => {
			if (frm.fields_dict[f]) {
				frm.toggle_display(f, true);
				frm.set_df_property(f, "read_only", 0);
			}
		});
	}
	// Consulting Sample Required narrative — always editable
	if (frm.fields_dict.ic_sample_required) {
		frm.set_df_property("ic_sample_required", "read_only", 0);
	}
	// Print section toggles — always editable; uncheck to hide that row on PDF
	if (frm.fields_dict.ic_section_print_sections) {
		frm.toggle_display("ic_section_print_sections", true);
		frm.set_df_property("ic_section_print_sections", "collapsible", 0);
		frm.set_df_property(
			"ic_section_print_sections",
			"label",
			__("Print Sections — Uncheck to Hide on PDF")
		);
		frm.set_df_property(
			"ic_section_print_sections",
			"description",
			__(
				"Drag a row to set the PDF order. Type each heading, including About and Commercials. Show keeps the section; Hide takes it off."
			)
		);
	}
	[
		["ic_show_validity", __("Show Validity")],
		["ic_show_payment_terms", __("Show Payment Terms")],
		["ic_show_timelines", __("Show Estimated Timelines")],
	].forEach(([f, label]) => {
		if (frm.fields_dict[f]) frm.set_df_property(f, "label", label);
	});
	[
		"ic_show_about",
		"ic_show_applicable_standards",
		"ic_show_process",
		"ic_show_validity",
		"ic_show_sample_required",
		"ic_show_documents_required",
		"ic_show_timelines",
		"ic_show_deliverables",
		"ic_show_commercials",
		"ic_show_payment_terms",
		"ic_show_banking",
		"ic_show_cancellation",
		"ic_show_force_majeure",
		"ic_show_confidentiality",
		"ic_show_terms",
		"ic_show_sample_handling",
	].forEach((f) => {
		if (frm.fields_dict[f]) {
			frm.toggle_display(f, true);
			frm.set_df_property(f, "read_only", 0);
			if (frm.doc[f] == null) {
				frm.doc[f] = 1;
			}
		}
	});
	instacertify.apply_quotation_section_visibility(frm);
	instacertify.paint_quote_show_board(frm);
	if (t === "Testing") {
		frm.meta.default_print_format = "Instacertify Testing Quotation";
	} else if (["Consulting", "Renewal", "Service", "Other"].includes(t)) {
		frm.meta.default_print_format = "Instacertify Consulting Quotation";
	} else {
		frm.meta.default_print_format = "Instacertify Quotation";
	}
	frm.set_df_property("ic_subject", "reqd", 0);
};

frappe.ui.form.on("IC Quotation Test Item", {
	form_render(frm, cdt, cdn) {
		instacertify.load_quote_test_library_options(frm, cdt, cdn);
		instacertify.load_lab_scope_options(frm, cdt, cdn);
		instacertify.unlock_test_item_sample_fields(frm);
		instacertify.configure_test_item_price_columns(frm);
		const row = locals[cdt][cdn];
		if (row && !cint(row.number_of_samples)) {
			frappe.model.set_value(cdt, cdn, "number_of_samples", 1);
		}
		const fill = row && !(row.sample_requirement || "").trim();
		Promise.resolve(
			fill ? instacertify.sync_quote_sample_requirement(cdt, cdn, true) : null
		).then(() => instacertify.paint_quote_sample_box(frm));
		if (row && !(row.currency || "").trim() && frm.doc.currency) {
			frappe.model.set_value(cdt, cdn, "currency", frm.doc.currency);
		}
		instacertify.recalc_test_row(frm, cdt, cdn);
	},
	product_name(frm, cdt, cdn) {},
	laboratory(frm, cdt, cdn) {
		const row = locals[cdt][cdn];
		frappe.model.set_value(cdt, cdn, "lab_test_scope", "");
		frappe.model.set_value(cdt, cdn, "lab_scope_row", "");
		frappe.model.set_value(cdt, cdn, "lab_offer", "");
		frappe.model.set_value(cdt, cdn, "test_name", "");
		frappe.model.set_value(cdt, cdn, "applicable_standard", "");
		frappe.model.set_value(cdt, cdn, "description", "");
		frappe.model.set_value(cdt, cdn, "purchase_price", 0);
		frappe.model.set_value(cdt, cdn, "suggested_selling_price", 0);
		frappe.model.set_value(cdt, cdn, "per_unit_charges", 0);
		frappe.model.set_value(cdt, cdn, "testing_charges", 0);
		frappe.model.set_value(cdt, cdn, "laboratory_accreditation", "");
		if (!row.laboratory) {
			frappe.model.set_value(cdt, cdn, "lab_initials", "");
			instacertify.set_grid_autocomplete(frm, cdt, cdn, "test_name", []);
			instacertify.set_grid_autocomplete(frm, cdt, cdn, "applicable_standard", []);
			return;
		}
		frappe.call({
			method: "instacertify.laboratory.api.get_laboratory_summary",
			args: { laboratory: row.laboratory },
			callback(r) {
				const d = r.message || {};
				if (d.accreditation_summary) {
					frappe.model.set_value(cdt, cdn, "laboratory_accreditation", d.accreditation_summary);
				}
			},
		});
		frappe.db.get_value("IC Laboratory", row.laboratory, ["lab_initials", "laboratory_name"], (v) => {
			if (v && v.lab_initials) {
				frappe.model.set_value(cdt, cdn, "lab_initials", v.lab_initials);
			}
		});
		instacertify.load_lab_scope_options(frm, cdt, cdn);
		instacertify.load_quote_test_library_options(frm, cdt, cdn, { open_test_picker: true });
	},
	test_name(frm, cdt, cdn) {
		const row = locals[cdt][cdn];
		frappe.model.set_value(cdt, cdn, "lab_offer", "");
		frappe.model.set_value(cdt, cdn, "applicable_standard", "");
		frappe.model.set_value(cdt, cdn, "purchase_price", 0);
		frappe.model.set_value(cdt, cdn, "suggested_selling_price", 0);
		frappe.model.set_value(cdt, cdn, "per_unit_charges", 0);
		if (!row.test_name) {
			instacertify.load_quote_test_library_options(frm, cdt, cdn);
			return;
		}
		instacertify.load_quote_test_library_options(frm, cdt, cdn);
		instacertify.open_standard_picker_or_autofill(frm, cdt, cdn);
	},
	applicable_standard(frm, cdt, cdn) {
		frappe.model.set_value(cdt, cdn, "lab_offer", "");
		instacertify.apply_lab_scoped_pricing(frm, cdt, cdn);
	},
	lab_offer(frm, cdt, cdn) {
		instacertify.apply_quote_test_lab_offer(frm, cdt, cdn);
	},
	lab_test_scope(frm, cdt, cdn) {
		instacertify.apply_lab_test_scope(frm, cdt, cdn);
	},
	number_of_samples(frm, cdt, cdn) {
		Promise.resolve(instacertify.sync_quote_sample_requirement(cdt, cdn)).then(() => {
			instacertify.paint_quote_sample_box(frm);
		});
		instacertify.recalc_test_row(frm, cdt, cdn);
	},
	sample_requirement(frm, cdt, cdn) {
		setTimeout(() => instacertify.paint_quote_sample_box(frm), 0);
	},
	suggested_selling_price(frm, cdt, cdn) {
		const row = locals[cdt][cdn];
		frappe.model.set_value(cdt, cdn, "per_unit_charges", row.suggested_selling_price || 0).then(() => {
			instacertify.recalc_test_row(frm, cdt, cdn);
		});
	},
	per_unit_charges(frm, cdt, cdn) {
		instacertify.recalc_test_row(frm, cdt, cdn);
	},
	purchase_price(frm, cdt, cdn) {},
	currency(frm, cdt, cdn) {
		instacertify.refresh_quote_line_currency(frm, "ic_test_items");
	},
});

/** Unlock No. of Samples + Sample Required on Quotation (ic_test_items) and Template (test_items). */
instacertify.unlock_test_item_sample_fields = function (frm) {
	if (!frm || !frm.fields_dict) return;
	const grids = [];
	if (frm.fields_dict.ic_test_items && frm.fields_dict.ic_test_items.grid) {
		grids.push(frm.fields_dict.ic_test_items.grid);
	}
	if (frm.fields_dict.test_items && frm.fields_dict.test_items.grid) {
		grids.push(frm.fields_dict.test_items.grid);
	}
	grids.forEach((grid) => {
		try {
			grid.update_docfield_property("number_of_samples", "read_only", 0);
			grid.update_docfield_property("number_of_samples", "hidden", 0);
			grid.update_docfield_property("number_of_samples", "in_list_view", 1);
			grid.update_docfield_property("number_of_samples", "bold", 1);
			grid.update_docfield_property(
				"number_of_samples",
				"description",
				__(
					"Editable — Total Price = Unit Price × No. of Samples. Also updates Sample Required print text."
				)
			);
			grid.update_docfield_property("sample_requirement", "read_only", 0);
			grid.update_docfield_property("sample_requirement", "hidden", 0);
			grid.update_docfield_property("sample_requirement", "in_list_view", 1);
			grid.update_docfield_property("sample_requirement", "label", __("Sample Required"));
			grid.update_docfield_property(
				"sample_requirement",
				"description",
				__(
					"Prints under Samples Requirements. Change this text and it stays — it is not put back on save."
				)
			);
		} catch (e) {
			/* ignore */
		}
	});
};

/** Grid columns: hide Purchase from list; show Unit Price + Total; keep both editable in form. */
instacertify.configure_test_item_price_columns = function (frm) {
	if (!frm || !frm.fields_dict) return;
	const grids = [];
	if (frm.fields_dict.ic_test_items && frm.fields_dict.ic_test_items.grid) {
		grids.push(frm.fields_dict.ic_test_items.grid);
	}
	if (frm.fields_dict.test_items && frm.fields_dict.test_items.grid) {
		grids.push(frm.fields_dict.test_items.grid);
	}
	grids.forEach((grid) => {
		try {
			// Purchase = internal only (expand row to edit; not in grid list; never printed)
			grid.update_docfield_property("purchase_price", "in_list_view", 0);
			grid.update_docfield_property("purchase_price", "read_only", 0);
			grid.update_docfield_property("purchase_price", "label", __("Purchase Price (internal)"));
			// Customer unit price — editable, shown in grid + print as Price
			grid.update_docfield_property("suggested_selling_price", "in_list_view", 1);
			grid.update_docfield_property("suggested_selling_price", "read_only", 0);
			grid.update_docfield_property("suggested_selling_price", "bold", 1);
			grid.update_docfield_property("suggested_selling_price", "label", __("Unit Price"));
			grid.update_docfield_property("suggested_selling_price", "columns", 2);
			grid.update_docfield_property("testing_charges", "read_only", 1);
			grid.update_docfield_property("testing_charges", "in_list_view", 1);
			grid.update_docfield_property("testing_charges", "label", __("Total Price"));
			grid.update_docfield_property("testing_charges", "bold", 1);
			grid.update_docfield_property("per_unit_charges", "hidden", 1);
			grid.update_docfield_property("currency", "hidden", 0);
			grid.update_docfield_property("currency", "in_list_view", 1);
			grid.update_docfield_property("currency", "columns", 1);
			// Keep Currency before Unit Price in the editable grid when possible
			try {
				const df = grid.docfields || [];
				const cur = df.find((d) => d.fieldname === "currency");
				const price = df.find((d) => d.fieldname === "suggested_selling_price");
				if (cur && price && cur.idx > price.idx) {
					const tmp = cur.idx;
					cur.idx = price.idx;
					price.idx = tmp;
				}
			} catch (e) {
				/* ignore */
			}
		} catch (e) {
			/* ignore */
		}
	});
};

instacertify.recalc_test_row = function (frm, cdt, cdn) {
	const row = locals[cdt] && locals[cdt][cdn];
	if (!row || row._ic_recalc_busy) return;
	row._ic_recalc_busy = true;
	try {
		let units = cint(row.number_of_samples);
		if (!units || units < 1) {
			units = 1;
			row.number_of_samples = 1;
		}
		let rate = row.suggested_selling_price;
		if (rate == null || rate === "") {
			rate = row.per_unit_charges;
		}
		rate = flt(rate);
		const total = rate * units;
		row.per_unit_charges = rate;
		row.testing_charges = total;
		if (row.suggested_selling_price == null || row.suggested_selling_price === "") {
			row.suggested_selling_price = rate;
		}
		// Soft-refresh this row only — full table refresh jumps the grid/icons
		if (frm && frm.fields_dict) {
			const field =
				(frm.fields_dict.ic_test_items && "ic_test_items") ||
				(frm.fields_dict.test_items && "test_items");
			if (field) {
				instacertify.refresh_grid_row_soft(frm, field, cdn, [
					"number_of_samples",
					"per_unit_charges",
					"suggested_selling_price",
					"testing_charges",
					"currency",
					"sample_requirement",
				]);
			}
			instacertify.refresh_quotation_cost_totals(frm);
		}
	} finally {
		row._ic_recalc_busy = false;
	}
};

/** When any Do Not Sum line exists, turn off Show Total and hide Final Costing UI. */
instacertify.sync_show_total_from_do_not_sum = function (frm) {
	if (!frm || !frm.doc) return;
	const hasDoNotSum = (frm.doc.ic_cost_items || []).some((r) => cint(r.exclude_from_total));
	if (hasDoNotSum && (frm.doc.ic_show_total == null || cint(frm.doc.ic_show_total) === 1)) {
		frm.doc.ic_show_total = 0;
		if (frm.fields_dict.ic_show_total) {
			Promise.resolve(frm.set_value("ic_show_total", 0)).catch(() => {
				frm.doc.ic_show_total = 0;
			});
		}
	}
	if (typeof instacertify.apply_quotation_section_visibility === "function") {
		instacertify.apply_quotation_section_visibility(frm);
	}
	if (typeof instacertify.toggle_quotation_sections === "function") {
		instacertify.toggle_quotation_sections(frm);
	}
};

instacertify.refresh_quotation_cost_totals = function (frm) {
	if (!frm || !frm.doc) return;
	instacertify.sync_show_total_from_do_not_sum(frm);
	const byCur = {};
	const add = (cur, amt) => {
		const c = (cur || frm.doc.currency || "INR").trim() || "INR";
		byCur[c] = (byCur[c] || 0) + flt(amt);
	};
	(frm.doc.ic_test_items || []).forEach((row) => {
		add(row.currency, row.testing_charges);
	});
	let commercial = 0;
	let passthrough = 0;
	(frm.doc.ic_cost_items || []).forEach((row) => {
		if (cint(row.exclude_from_total)) return;
		const custom = (row.charges_display || "").trim();
		const qty = cint(row.qty) || 1;
		const live = flt(row.amount) * qty;
		const stored = row.total_amount != null && row.total_amount !== "" ? flt(row.total_amount) : live;
		const amount = Math.abs(stored - live) > 0.009 ? live : stored || live;
		if (custom && !flt(row.amount) && !amount) return;
		add(row.currency, amount);
		const treatment = (row.revenue_treatment || "").trim();
		let isPass = false;
		if (treatment === "Do Not Count as Revenue") isPass = true;
		else if (treatment === "Counted Revenue") isPass = false;
		else {
			isPass =
				cint(row.is_passthrough) ||
				[
					"Payable Directly to Government",
					"Payable Directly to Laboratory",
					"Payable to Third Party",
				].includes(row.payment_destination);
		}
		if (isPass) passthrough += amount;
		else commercial += amount;
	});
	let testing = 0;
	(frm.doc.ic_test_items || []).forEach((row) => {
		testing += flt(row.testing_charges);
	});
	if (frm.fields_dict.ic_commercial_value) {
		frm.doc.ic_commercial_value = commercial + testing;
		frm.refresh_field("ic_commercial_value");
	}
	if (frm.fields_dict.ic_passthrough_value) {
		frm.doc.ic_passthrough_value = passthrough;
		frm.refresh_field("ic_passthrough_value");
	}
	if (frm.fields_dict.ic_total_quoted_value) {
		frm.doc.ic_total_quoted_value = commercial + testing + passthrough;
		frm.refresh_field("ic_total_quoted_value");
		const keys = Object.keys(byCur);
		if (keys.length > 1) {
			const parts = keys.map((c) => `${c}: ${format_currency(byCur[c], c)}`);
			instacertify.set_df_if_changed(
				frm,
				"ic_total_quoted_value",
				"description",
				__("Mixed currencies — Print totals by currency: {0}", [parts.join(" · ")])
			);
		} else {
			instacertify.set_df_if_changed(
				frm,
				"ic_total_quoted_value",
				"description",
				__("Total Quoted Value (Final Costing). Do Not Sum / Custom text lines are excluded.")
			);
		}
	}
	frm._ic_totals_by_currency = byCur;
	if (typeof instacertify.render_customer_currency_banner === "function") {
		instacertify.render_customer_currency_banner(frm);
	}
};

/**
 * Soft-refresh one grid row (or specific cells) without rebuilding the whole table.
 * Full frm.refresh_field(table) reflows the grid and makes icons/layout jump.
 */
instacertify.refresh_grid_row_soft = function (frm, tableField, cdn, fieldnames) {
	if (!frm || !frm.fields_dict || !frm.fields_dict[tableField]) return;
	const grid = frm.fields_dict[tableField].grid;
	if (!grid) {
		frm.refresh_field(tableField);
		return;
	}
	const grow =
		(cdn && grid.grid_rows_by_docname && grid.grid_rows_by_docname[cdn]) || null;
	const rows = grow ? [grow] : grid.grid_rows || [];
	const fields = fieldnames && fieldnames.length ? fieldnames : null;
	let touched = false;
	rows.forEach((row) => {
		if (!row) return;
		try {
			if (fields) {
				fields.forEach((fn) => {
					if (typeof row.refresh_field === "function") {
						row.refresh_field(fn);
						touched = true;
					}
				});
			} else if (typeof row.refresh === "function") {
				row.refresh();
				touched = true;
			}
		} catch (e) {
			/* ignore */
		}
	});
	if (!touched) {
		frm.refresh_field(tableField);
	}
};

/** Soft-refresh all rows in a child table (currency / amounts) without full grid rebuild. */
instacertify.refresh_grid_soft = function (frm, tableField, fieldnames) {
	instacertify.refresh_grid_row_soft(frm, tableField, null, fieldnames);
};

/** Refresh amount symbols after a row currency change (Currency options="currency"). */
instacertify.refresh_quote_line_currency = function (frm, tableField) {
	if (!frm || !frm.fields_dict || !frm.fields_dict[tableField]) return;
	const moneyFields =
		tableField === "ic_cost_items"
			? ["currency", "amount", "total_amount", "charges_display", "qty"]
			: [
					"currency",
					"testing_charges",
					"suggested_selling_price",
					"per_unit_charges",
					"number_of_samples",
			  ];
	instacertify.refresh_grid_soft(frm, tableField, moneyFields);
	if (typeof instacertify.render_customer_currency_banner === "function") {
		instacertify.render_customer_currency_banner(frm);
	}
	if (typeof instacertify.refresh_quotation_cost_totals === "function") {
		instacertify.refresh_quotation_cost_totals(frm);
	}
};

/** Auto Sample Required text from No. of Samples (editable afterwards). */
instacertify.quote_sample_requirement_text = function (n) {
	const count = Math.max(cint(n) || 1, 1);
	const unit = count === 1 ? "sample" : "samples";
	return (
		count +
		" complete functional product " +
		unit +
		", including all necessary accessories, cables, and power supply components."
	);
};

instacertify.sync_quote_sample_requirement = function (cdt, cdn, force) {
	const row = locals[cdt][cdn];
	if (!row) return;
	let n = cint(row.number_of_samples);
	if (!n || n < 1) {
		n = 1;
		frappe.model.set_value(cdt, cdn, "number_of_samples", 1);
	}
	const auto = instacertify.quote_sample_requirement_text(n);
	const cur = (row.sample_requirement || "").trim();
	// Fill when blank, or refresh only while the text is still the untouched default.
	if ((force || !cur || instacertify.is_auto_sample_requirement(cur)) && cur !== auto) {
		return frappe.model.set_value(cdt, cdn, "sample_requirement", auto);
	}
	return Promise.resolve();
};

instacertify.is_auto_sample_requirement = function (text) {
	return /^\d+ complete functional product samples?, including all necessary accessories, cables, and power supply components\.$/i.test(
		(text || "").trim()
	);
};

instacertify.set_grid_autocomplete = function (frm, cdt, cdn, fieldname, values) {
	const list = (values || []).filter(Boolean);
	const grid = frm.fields_dict.ic_test_items && frm.fields_dict.ic_test_items.grid;
	if (!grid) return;
	grid.update_docfield_property(fieldname, "options", list.join("\n"));
	const grid_row = grid.grid_rows_by_docname && grid.grid_rows_by_docname[cdn];
	if (!grid_row) return;
	const apply = (ctrl) => {
		if (!ctrl) return;
		if (ctrl.df) ctrl.df.options = list.join("\n");
		if (ctrl.set_data) ctrl.set_data(list);
		else if (ctrl.awesomplete) ctrl.awesomplete.list = list;
	};
	if (grid_row.on_grid_fields_dict) apply(grid_row.on_grid_fields_dict[fieldname]);
	if (grid_row.grid_form && grid_row.grid_form.fields_dict) {
		apply(grid_row.grid_form.fields_dict[fieldname]);
	}
};

instacertify.load_quote_test_library_options = function (frm, cdt, cdn, opts) {
	opts = opts || {};
	const row = locals[cdt][cdn] || {};
	const lab = row.laboratory || "";
	frappe.call({
		method: "instacertify.laboratory.api.get_test_name_options",
		args: { applicable_standard: "", laboratory: lab },
		callback(r) {
			const optsList = (r.message || []).map((o) => o.value || o).filter(Boolean);
			instacertify.set_grid_autocomplete(frm, cdt, cdn, "test_name", optsList);
			if (opts.open_test_picker && lab) {
				instacertify.open_quote_test_name_picker(frm, cdt, cdn, optsList);
			}
		},
	});
	frappe.call({
		method: "instacertify.laboratory.api.get_standard_options",
		args: { test_name: row.test_name || "", laboratory: lab },
		callback(r) {
			const optsList = (r.message || []).map((o) => o.value || o).filter(Boolean);
			instacertify.set_grid_autocomplete(frm, cdt, cdn, "applicable_standard", optsList);
		},
	});
};

instacertify.open_quote_test_name_picker = function (frm, cdt, cdn, tests) {
	const row = locals[cdt][cdn];
	if (!row || !row.laboratory) return;
	const list = (tests || []).filter(Boolean);
	if (!list.length) {
		frappe.show_alert({
			message: __("This lab has no active tests in scope. Add tests on the Laboratory."),
			indicator: "orange",
		});
		return;
	}
	// Always show picker (even for one test) so nothing silent-autofills without a choice
	const rows_html = list
		.map(
			(name, idx) =>
				`<tr data-idx="${idx}" class="ic-lab-test-pick-row" style="cursor:pointer">
					<td><b>${frappe.utils.escape_html(name)}</b></td>
				</tr>`
		)
		.join("");
	const d = new frappe.ui.Dialog({
		title: __("Select Test Name (lab scope)"),
		fields: [
			{
				fieldtype: "HTML",
				options: `<p class="text-muted">${__(
					"Only tests in this lab's accreditation scope are listed. Click a row, or type in Test Name for suggestions."
				)}</p>
				<div style="max-height:360px;overflow:auto">
				<table class="table table-bordered table-hover" style="margin:0">
					<thead><tr><th>${__("Test Name")}</th></tr></thead>
					<tbody>${rows_html}</tbody>
				</table></div>`,
			},
		],
	});
	d.show();
	d.$wrapper.find(".ic-lab-test-pick-row").on("click", function () {
		const idx = cint($(this).data("idx"));
		const name = list[idx];
		d.hide();
		if (name) frappe.model.set_value(cdt, cdn, "test_name", name);
	});
};

instacertify.open_standard_picker_or_autofill = function (frm, cdt, cdn) {
	const row = locals[cdt][cdn];
	if (!row || !row.laboratory || !row.test_name) return;
	frappe.call({
		method: "instacertify.laboratory.api.get_standards_for_test",
		args: { test_name: row.test_name, laboratory: row.laboratory },
		callback(r) {
			const opts = (r.message || []).filter((o) => o && o.value && !o.is_other);
			const values = opts.map((o) => o.value);
			instacertify.set_grid_autocomplete(frm, cdt, cdn, "applicable_standard", values);
			if (!values.length) {
				frappe.show_alert({
					message: __("No standard in this lab's scope for that test."),
					indicator: "orange",
				});
				return;
			}
			if (values.length === 1) {
				frappe.model.set_value(cdt, cdn, "applicable_standard", values[0]).then(() => {
					instacertify.apply_lab_scoped_pricing(frm, cdt, cdn);
				});
				return;
			}
			const rows_html = values
				.map(
					(name, idx) =>
						`<tr data-idx="${idx}" class="ic-lab-std-pick-row" style="cursor:pointer">
							<td><b>${frappe.utils.escape_html(name)}</b></td>
						</tr>`
				)
				.join("");
			const d = new frappe.ui.Dialog({
				title: __("Select Standard (lab scope)"),
				fields: [
					{
						fieldtype: "HTML",
						options: `<p class="text-muted">${__(
							"Standards this lab offers for the selected test. Click to select."
						)}</p>
						<div style="max-height:360px;overflow:auto">
						<table class="table table-bordered table-hover" style="margin:0">
							<thead><tr><th>${__("Standard")}</th></tr></thead>
							<tbody>${rows_html}</tbody>
						</table></div>`,
					},
				],
			});
			d.show();
			d.$wrapper.find(".ic-lab-std-pick-row").on("click", function () {
				const idx = cint($(this).data("idx"));
				const name = values[idx];
				d.hide();
				if (name) {
					frappe.model.set_value(cdt, cdn, "applicable_standard", name).then(() => {
						instacertify.apply_lab_scoped_pricing(frm, cdt, cdn);
					});
				}
			});
		},
	});
};

instacertify.maybe_autofill_single_standard = function (frm, cdt, cdn) {
	instacertify.open_standard_picker_or_autofill(frm, cdt, cdn);
};

instacertify.apply_lab_scoped_pricing = function (frm, cdt, cdn) {
	const row = locals[cdt][cdn];
	if (!row || !row.laboratory || !row.test_name) return;
	frappe.call({
		method: "instacertify.laboratory.api.resolve_lab_test_pricing",
		args: {
			laboratory: row.laboratory,
			test_name: row.test_name,
			applicable_standard: row.applicable_standard || "",
		},
		callback(r) {
			const s = r.message;
			if (!s) {
				frappe.show_alert({
					message: __(
						"This test/standard is not in the selected lab's scope. Pick another from the lab library."
					),
					indicator: "orange",
				});
				return;
			}
			if (s.scope_row) frappe.model.set_value(cdt, cdn, "lab_scope_row", s.scope_row);
			if (s.lab_initials) frappe.model.set_value(cdt, cdn, "lab_initials", s.lab_initials);
			if (s.description && !row.description) {
				frappe.model.set_value(cdt, cdn, "description", s.description);
			}
			if (s.applicable_standard && !row.applicable_standard) {
				frappe.model.set_value(cdt, cdn, "applicable_standard", s.applicable_standard);
			}
			frappe.model.set_value(cdt, cdn, "purchase_price", s.purchase_price || 0);
			frappe.model.set_value(cdt, cdn, "suggested_selling_price", s.selling_price || 0);
			frappe.model.set_value(cdt, cdn, "per_unit_charges", s.selling_price || 0).then(() => {
				instacertify.recalc_test_row(frm, cdt, cdn);
			});
			if (s.currency) frappe.model.set_value(cdt, cdn, "currency", s.currency);
			if (s.label) frappe.model.set_value(cdt, cdn, "lab_test_scope", s.label);
			if (!cint(row.number_of_samples)) {
				frappe.model.set_value(cdt, cdn, "number_of_samples", 1);
			}
			instacertify.sync_quote_sample_requirement(cdt, cdn);
			frappe.show_alert({
				message: __("Prices from {0}: buy {1} · sell {2}", [
					s.lab_initials || s.laboratory_name || row.laboratory,
					format_currency(s.purchase_price || 0, s.currency || "INR"),
					format_currency(s.selling_price || 0, s.currency || "INR"),
				]),
				indicator: "green",
			});
		},
	});
};

instacertify.load_quote_test_lab_offers = function (frm, cdt, cdn, opts) {
	opts = opts || {};
	const row = locals[cdt][cdn];
	if (!row) return;
	const grid = frm.fields_dict.ic_test_items && frm.fields_dict.ic_test_items.grid;
	if (!row.applicable_standard && !row.test_name) {
		if (grid) grid.update_docfield_property("lab_offer", "options", "");
		return;
	}
	frappe.call({
		method: "instacertify.laboratory.api.get_labs_for_standard",
		args: {
			applicable_standard: row.applicable_standard || "",
			test_name: row.test_name || "",
		},
		callback(r) {
			const offers = r.message || [];
			frm._ic_quote_lab_offers = frm._ic_quote_lab_offers || {};
			frm._ic_quote_lab_offers[cdn] = offers;
			if (grid) {
				grid.update_docfield_property(
					"lab_offer",
					"options",
					offers.map((o) => o.value).join("\n")
				);
			}
			if (opts.open_picker && offers.length) {
				instacertify.open_quote_test_lab_picker(frm, cdt, cdn, offers);
			} else if (opts.open_picker && !offers.length) {
				frappe.show_alert({
					message: __(
						"No Active labs list this test/standard yet. Check the Laboratory Library."
					),
					indicator: "orange",
				});
			}
		},
	});
};

instacertify.open_quote_test_lab_picker = function (frm, cdt, cdn, offers) {
	const rows_html = offers
		.map((o, idx) => {
			const buy = format_currency(o.purchase_price || 0, o.currency || "INR");
			const sell = format_currency(o.selling_price || 0, o.currency || "INR");
			return `<tr data-idx="${idx}" class="ic-lab-offer-row" style="cursor:pointer">
				<td><b>${frappe.utils.escape_html(o.laboratory_name || "")}</b></td>
				<td>${frappe.utils.escape_html(o.location || "—")}</td>
				<td>${frappe.utils.escape_html(o.test_name || "")}</td>
				<td>${frappe.utils.escape_html(o.applicable_standard || "—")}</td>
				<td style="text-align:right;font-weight:700;color:#EA661E">${frappe.utils.escape_html(buy)}</td>
				<td style="text-align:right">${frappe.utils.escape_html(sell)}</td>
			</tr>`;
		})
		.join("");
	const d = new frappe.ui.Dialog({
		title: __("Choose lab — suggest price from lab library"),
		size: "extra-large",
		fields: [
			{
				fieldtype: "HTML",
				options: `<div class="text-muted" style="margin-bottom:8px">
					${__("Labs offering this standard/test. Selling price is suggested onto the quote line:")}
				</div>
				<table class="table table-bordered table-hover" style="margin:0">
					<thead><tr>
						<th>${__("Laboratory")}</th><th>${__("Location")}</th>
						<th>${__("Test")}</th><th>${__("Standard")}</th>
						<th style="text-align:right">${__("Lab Purchase")}</th>
						<th style="text-align:right">${__("Suggested Sell")}</th>
					</tr></thead>
					<tbody>${rows_html}</tbody>
				</table>`,
			},
		],
	});
	d.show();
	d.$wrapper.find(".ic-lab-offer-row").on("click", function () {
		const idx = cint($(this).data("idx"));
		const offer = offers[idx];
		if (!offer) return;
		d.hide();
		frappe.model.set_value(cdt, cdn, "lab_offer", offer.value).then(() => {
			instacertify.apply_quote_test_lab_offer(frm, cdt, cdn, offer);
		});
	});
};

instacertify.apply_quote_test_lab_offer = function (frm, cdt, cdn, offer) {
	const row = locals[cdt][cdn];
	if (!row) return;
	const apply = (s) => {
		if (!s) return;
		if (s.laboratory) frappe.model.set_value(cdt, cdn, "laboratory", s.laboratory);
		if (s.lab_initials) frappe.model.set_value(cdt, cdn, "lab_initials", s.lab_initials);
		if (s.test_name) frappe.model.set_value(cdt, cdn, "test_name", s.test_name);
		if (s.applicable_standard) {
			frappe.model.set_value(cdt, cdn, "applicable_standard", s.applicable_standard);
		}
		if (s.description) frappe.model.set_value(cdt, cdn, "description", s.description);
		if (s.scope_row) frappe.model.set_value(cdt, cdn, "lab_scope_row", s.scope_row);
		if (s.label || s.scope_label) {
			frappe.model.set_value(cdt, cdn, "lab_test_scope", s.label || s.scope_label);
		}
		frappe.model.set_value(cdt, cdn, "purchase_price", s.purchase_price || 0);
		frappe.model.set_value(cdt, cdn, "suggested_selling_price", s.selling_price || 0);
		frappe.model.set_value(cdt, cdn, "per_unit_charges", s.selling_price || 0).then(() => {
			instacertify.recalc_test_row(frm, cdt, cdn);
		});
		if (s.currency) frappe.model.set_value(cdt, cdn, "currency", s.currency);
		frappe.show_alert({
			message: __("Suggested selling price {0} from lab library", [
				format_currency(s.selling_price || 0, s.currency || "INR"),
			]),
			indicator: "green",
		});
	};
	if (offer) {
		apply(offer);
		return;
	}
	if (!row.lab_offer) return;
	frappe.call({
		method: "instacertify.laboratory.api.get_lab_offer_details",
		args: {
			lab_offer: row.lab_offer,
			applicable_standard: row.applicable_standard,
			test_name: row.test_name,
			laboratory: row.laboratory,
			scope_row: row.lab_scope_row,
		},
		callback(r) {
			apply(r.message);
		},
	});
};

instacertify.set_lab_scope_autocomplete = function (frm, options) {
	const grid = frm.fields_dict.ic_test_items && frm.fields_dict.ic_test_items.grid;
	if (!grid) return;
	const opt_str = (options || []).map((o) => o.value || o).join("\n");
	grid.update_docfield_property("lab_test_scope", "options", opt_str);
};

instacertify.load_lab_scope_options = function (frm, cdt, cdn) {
	const row = locals[cdt][cdn];
	if (!row || !row.laboratory) {
		instacertify.set_lab_scope_autocomplete(frm, []);
		return;
	}
	frappe.call({
		method: "instacertify.laboratory.api.get_lab_test_scope_options",
		args: { laboratory: row.laboratory },
		callback(r) {
			const opts = r.message || [];
			frm._ic_lab_scopes = frm._ic_lab_scopes || {};
			frm._ic_lab_scopes[row.laboratory] = opts;
			instacertify.set_lab_scope_autocomplete(frm, opts);
		},
	});
};

instacertify.apply_lab_test_scope = function (frm, cdt, cdn) {
	const row = locals[cdt][cdn];
	if (!row.laboratory || !row.lab_test_scope) return;
	frappe.call({
		method: "instacertify.laboratory.api.get_lab_test_scope_details",
		args: {
			laboratory: row.laboratory,
			scope_key: row.lab_test_scope,
			scope_row: row.lab_scope_row,
		},
		callback(r) {
			const s = r.message;
			if (!s) {
				frappe.show_alert({
					message: __("No matching test in this lab library. Check Lab Test / Pricing."),
					indicator: "orange",
				});
				return;
			}
			frappe.model.set_value(cdt, cdn, "lab_scope_row", s.name);
			frappe.model.set_value(cdt, cdn, "test_name", s.test_name);
			if (s.applicable_standard) {
				frappe.model.set_value(cdt, cdn, "applicable_standard", s.applicable_standard);
			}
			if (s.description) {
				frappe.model.set_value(cdt, cdn, "description", s.description);
			}
			frappe.model.set_value(cdt, cdn, "purchase_price", s.purchase_price || 0);
			frappe.model.set_value(cdt, cdn, "suggested_selling_price", s.selling_price);
			frappe.model.set_value(cdt, cdn, "per_unit_charges", s.selling_price).then(() => {
				instacertify.recalc_test_row(frm, cdt, cdn);
			});
			if (s.currency) {
				frappe.model.set_value(cdt, cdn, "currency", s.currency);
			}
			if (s.label && row.lab_test_scope !== s.label) {
				frappe.model.set_value(cdt, cdn, "lab_test_scope", s.label);
			}
		},
	});
};

// Prompt: type first → then Quote Format Library dropdown → editable form
frappe.ui.form.on("Quotation", {
	onload(frm) {
		instacertify.setup_quotation_template_filter(frm);
		frm.$wrapper && frm.$wrapper.addClass("ic-quotation-form");
		instacertify.maybe_prompt_or_apply_quote_format(frm);
	},
	refresh(frm) {
		if (frm.is_new()) {
			instacertify.maybe_prompt_or_apply_quote_format(frm);
		}
	},
});

instacertify.maybe_prompt_or_apply_quote_format = function (frm) {
	if (!frm || !frm.is_new()) return;

	// Pending payload from list-view "New Quotation" picker
	const pending = instacertify._pending_quote_format;
	if (pending && !frm._ic_format_applied_on_load) {
		frm._ic_format_applied_on_load = true;
		frm._ic_type_format_prompted = true;
		instacertify._pending_quote_format = null;
		setTimeout(() => {
			if (pending.skip) {
				frm.set_value("ic_quotation_type", pending.quotation_type || "Consulting");
				instacertify.apply_quotation_naming_series(frm);
				instacertify.toggle_quotation_sections(frm);
				instacertify.render_quotation_entry_guide(frm);
				return;
			}
			instacertify
				.fill_quotation_from_format_payload(frm, pending.payload || {})
				.then(() => {
					frappe.show_alert({
						message: __(
							"Format applied. Edit headings, values, and commercials on the form as needed."
						),
						indicator: "green",
					});
				});
		}, 200);
		return;
	}

	if (frm.doc.ic_quotation_template && frm.doc.ic_quotation_type) {
		if (!frm._ic_format_applied_on_load) {
			frm._ic_format_applied_on_load = true;
			frm._ic_type_format_prompted = true;
			setTimeout(() => {
				instacertify.apply_quote_format_to_form(frm, frm.doc.ic_quotation_template);
			}, 300);
		}
		return;
	}

	if (!frm.doc.ic_quotation_type && !frm._ic_type_format_prompted) {
		frm._ic_type_format_prompted = true;
		setTimeout(() => instacertify.open_new_quotation_type_format_dialog(frm), 150);
	}
};

/** Open type → format picker, then create a new Quotation (preferred entry from list). */
instacertify.start_new_quotation = function () {
	instacertify.open_new_quotation_type_format_dialog(null);
};

instacertify.open_new_quotation_type_format_dialog = function (frm) {
	// Four major library categories — each can have many templates
	const TYPE_OPTIONS = [
		{ value: "Consulting", label: __("Consulting"), hint: __("Certification & consultancy packs") },
		{ value: "Testing", label: __("Testing"), hint: __("Lab tests & commercials") },
		{ value: "Renewal", label: __("Renewal"), hint: __("Certificate / licence renewals") },
		{ value: "Other", label: __("Other"), hint: __("Custom / miscellaneous quotes") },
	];

	let format_map = {};
	const standalone = !frm;

	const d = new frappe.ui.Dialog({
		title: __("New Quotation"),
		size: "large",
		static: false,
		fields: [
			{
				fieldname: "ic_quotation_type",
				fieldtype: "Select",
				label: __("Major Category"),
				options: TYPE_OPTIONS.map((t) => t.value).join("\n"),
				reqd: 0,
				default: "Consulting",
				hidden: 1,
			},
			{
				fieldtype: "HTML",
				fieldname: "type_chips",
				options: `<div class="ic-new-quote-type-chips">${TYPE_OPTIONS.map(
					(t) => {
						const slug = ({
							Consulting: "consulting",
							Testing: "testing",
							Renewal: "renewal",
							Other: "other",
						})[t.value] || "other";
						return `<button type="button" class="ic-new-quote-type-chip cat-${slug}" data-type="${frappe.utils.escape_html(
							t.value
						)}">
							<span class="ic-new-quote-type-swatch" aria-hidden="true"></span>
							<span class="ic-new-quote-type-name">${frappe.utils.escape_html(t.label)}</span>
							<span class="ic-new-quote-type-hint">${frappe.utils.escape_html(t.hint)}</span>
						</button>`;
					}
				).join("")}</div>`,
			},
			{
				fieldname: "ic_quotation_template",
				fieldtype: "Select",
				label: __("Template (from library)"),
				options: "",
				reqd: 0,
			},
			{
				fieldtype: "HTML",
				fieldname: "format_hint",
				options: `<div class="ic-new-quote-format-hint text-muted"></div>`,
			},
			{
				fieldname: "skip_format",
				fieldtype: "Check",
				label: __("Start blank without a library format"),
				default: 0,
			},
		],
		primary_action_label: __("Start Quotation"),
		primary_action(values) {
			const skip = cint(values.skip_format) || !values.ic_quotation_template;
			const qtype = values.ic_quotation_type || "Consulting";

			const finish_standalone = (pending) => {
				instacertify._pending_quote_format = pending;
				d.hide();
				frappe.new_doc("Quotation", {
					ic_quotation_type: qtype,
					ic_quotation_template: skip ? "" : values.ic_quotation_template || "",
				});
			};

			if (standalone) {
				if (skip || !values.ic_quotation_template) {
					finish_standalone({ skip: 1, quotation_type: qtype });
					return;
				}
				frappe.call({
					method: "instacertify.quotation.events.get_quotation_template_payload",
					args: { template: values.ic_quotation_template },
					freeze: true,
					freeze_message: __("Loading quote format…"),
					callback(r) {
						finish_standalone({
							skip: 0,
							quotation_type: qtype,
							payload: r.message || {},
						});
					},
				});
				return;
			}

			frm._ic_skip_template_apply = true;
			frm.set_value("ic_quotation_type", qtype).then(() => {
				instacertify.apply_quotation_naming_series(frm);
				instacertify.toggle_quotation_sections(frm);
				if (skip || !values.ic_quotation_template) {
					frm._ic_skip_template_apply = false;
					d.hide();
					setTimeout(() => {
						instacertify.render_quotation_entry_guide(frm);
						frm.scroll_to_field("party_name");
					}, 200);
					return;
				}
				frappe.call({
					method: "instacertify.quotation.events.get_quotation_template_payload",
					args: { template: values.ic_quotation_template },
					freeze: true,
					freeze_message: __("Loading quote format…"),
					callback(r) {
						const payload = r.message || {};
						instacertify
							.fill_quotation_from_format_payload(frm, payload)
							.finally(() => {
								frm._ic_skip_template_apply = false;
								d.hide();
								frappe.show_alert({
									message: __(
										"Format applied. Edit headings, values, and commercials on the form as needed."
									),
									indicator: "green",
								});
								setTimeout(() => {
									instacertify.render_quotation_entry_guide(frm);
									frm.scroll_to_field("party_name") ||
										frm.scroll_to_field("ic_service_name") ||
										frm.scroll_to_field("ic_subject") ||
										frm.scroll_to_field("ic_quotation_type");
								}, 250);
							});
					},
					error() {
						frm._ic_skip_template_apply = false;
					},
				});
			});
		},
	});

	function set_chip_active(type) {
		d.$wrapper.find(".ic-new-quote-type-chip").each(function () {
			$(this).toggleClass("active", $(this).data("type") === type);
		});
	}

	instacertify._quote_formats_cache = instacertify._quote_formats_cache || {};
	function render_formats(formats) {
		format_map = {};
		formats.forEach((f) => {
			format_map[f.name] = f;
		});
		const $hint = d.$wrapper.find(".ic-new-quote-format-hint");
		const $sel = d.fields_dict.ic_quotation_template.$input;
		if ($sel && $sel.length) {
			$sel.empty();
			$hint.empty();
			if (formats.length) {
				$sel.append(`<option value="">${__("— Select a format (optional) —")}</option>`);
				formats.forEach((f) => {
					$sel.append(
						`<option value="${frappe.utils.escape_html(f.name)}">${frappe.utils.escape_html(
							f.label
						)}</option>`
					);
				});
			} else {
				$sel.append(`<option value="">${__("No formats for this type — will start blank")}</option>`);
			}
		}
		d.set_value("ic_quotation_template", "");
	}

	function load_formats(type) {
		const cached = instacertify._quote_formats_cache[type];
		if (cached && Date.now() - cached.ts < 60000) {
			render_formats(cached.formats);
			return;
		}
		const $hint = d.$wrapper.find(".ic-new-quote-format-hint");
		$hint.text(__("Loading formats…"));
		frappe.call({
			method: "instacertify.quotation.events.list_quote_formats_for_type",
			args: { quotation_type: type },
			callback(r) {
				const formats = (r.message && r.message.formats) || [];
				instacertify._quote_formats_cache[type] = { ts: Date.now(), formats };
				render_formats(formats);
			},
		});
	}

	d.fields_dict.ic_quotation_type.df.onchange = () => {
		const t = d.get_value("ic_quotation_type");
		set_chip_active(t);
		d.set_value("ic_quotation_template", "");
		load_formats(t);
	};

	d.fields_dict.ic_quotation_template.df.onchange = () => {
		const name = d.get_value("ic_quotation_template");
		if (name && cint(d.get_value("skip_format"))) {
			d.set_value("skip_format", 0);
		}
		const f = format_map[name];
		const $hint = d.$wrapper.find(".ic-new-quote-format-hint");
		if (f) {
			const note = f.template_notes
				? frappe.utils.escape_html(String(f.template_notes).slice(0, 180))
				: "";
			$hint.html(
				`<strong>${frappe.utils.escape_html(f.display_name || f.template_name || f.name)}</strong>` +
					(f.service_family ? ` · ${frappe.utils.escape_html(f.service_family)}` : "") +
					(note ? `<div class="text-muted" style="margin-top:4px;">${note}</div>` : "")
			);
		} else {
			$hint.empty();
		}
	};

	d.fields_dict.skip_format.df.onchange = () => {
		const skip = cint(d.get_value("skip_format"));
		if (skip && d.get_value("ic_quotation_template")) {
			d.set_value("ic_quotation_template", "");
		}
	};

	d.show();
	setTimeout(() => {
		d.$wrapper.find(".ic-new-quote-type-chip").on("click", function () {
			const type = $(this).data("type");
			d.set_value("ic_quotation_type", type);
		});
		set_chip_active(d.get_value("ic_quotation_type") || "Consulting");
		load_formats(d.get_value("ic_quotation_type") || "Consulting");
	}, 50);
};

// List: primary New Quotation opens type → format picker first
frappe.listview_settings["Quotation"] = frappe.listview_settings["Quotation"] || {};
(function () {
	const prev_onload = frappe.listview_settings["Quotation"].onload;
	frappe.listview_settings["Quotation"].onload = function (listview) {
		if (prev_onload) prev_onload(listview);
		listview.page.set_primary_action(__("New Quotation"), () => {
			instacertify.start_new_quotation();
		});
		instacertify.add_list_excel_button(listview);
	};
})();

frappe.listview_settings["Customer"] = frappe.listview_settings["Customer"] || {};
(function () {
	const prev_customer_onload = frappe.listview_settings["Customer"].onload;
	frappe.listview_settings["Customer"].onload = function (listview) {
		if (typeof prev_customer_onload === "function") prev_customer_onload(listview);
		instacertify.add_list_excel_button(listview);
	};
})();

// Customer Related Data tab — unified Customer Hub + Data Drive + clean actions
frappe.ui.form.on("Customer", {
	refresh(frm) {
		const setDf = instacertify.set_df_if_changed || ((f, fn, p, v) => f.set_df_property(fn, p, v));
		// Website Link + Login ID + Password must stay visible on Customer
		[
			"ic_section_login",
			"ic_website_link",
			"ic_customer_user_id",
			"ic_column_login",
			"ic_customer_password",
			"ic_login_notes",
			"ic_section_more_portals",
			"ic_portal_credentials",
		].forEach((fn) => {
			if (frm.fields_dict[fn]) setDf(frm, fn, "hidden", 0);
		});
		if (frm.fields_dict.ic_section_login) {
			setDf(frm, "ic_section_login", "label", __("Customer Login Credentials"));
		}
		if (frm.fields_dict.ic_website_link) {
			setDf(frm, "ic_website_link", "label", __("Website Link"));
		}
		if (frm.fields_dict.ic_customer_user_id) {
			setDf(frm, "ic_customer_user_id", "label", __("Login ID"));
		}
		if (frm.fields_dict.ic_customer_password) {
			setDf(frm, "ic_customer_password", "label", __("Password"));
		}
		if (!frm.doc.name || frm.is_new()) return;
		if (frm.fields_dict.ic_section_files) {
			setDf(frm, "ic_section_files", "label", __("Customer Data Drive"));
		}

		// Clean grouped Create actions (every core workflow 1 click away)
		frm.add_custom_button(
			__("Quotation"),
			() => {
				if (typeof instacertify.open_new_quotation_dialog === "function") {
					instacertify.open_new_quotation_dialog({ customer: frm.doc.name });
				} else {
					frappe.new_doc("Quotation", {
						quotation_to: "Customer",
						party_name: frm.doc.name,
					});
				}
			},
			__("Create")
		);
		frm.add_custom_button(
			__("Collect Documents"),
			() => {
				instacertify.open_collect_documents_dialog({
					customer: frm.doc.name,
					on_done: () => instacertify.load_customer_related(frm),
				});
			},
			__("Create")
		);
		frm.add_custom_button(
			__("Project"),
			() => {
				frappe.new_doc("Project", {
					customer: frm.doc.name,
				});
			},
			__("Create")
		);
		frm.add_custom_button(
			__("Testing & Samples"),
			() => {
				frappe.route_options = { customer: frm.doc.name };
				frappe.set_route("testing-samples");
			},
			__("Create")
		);

		instacertify.add_helpdesk_buttons(frm, {
			customer: frm.doc.name,
			contact_person: frm.doc.customer_name,
			channel: "Internal",
		});

		// Grouped navigation / maintenance actions instead of loose top-bar clutter
		frm.add_custom_button(
			__("Open Data Drive"),
			() => {
				frm.scroll_to_field("ic_customer_files_html");
			},
			__("Actions")
		);
		frm.add_custom_button(
			__("Upload to Data Drive"),
			() => {
				instacertify.upload_to_customer_drive(frm);
			},
			__("Actions")
		);
		frm.add_custom_button(
			__("Login Credentials"),
			() => {
				frm.scroll_to_field(
					frm.fields_dict.ic_website_link ? "ic_website_link" : "ic_section_login"
				);
			},
			__("Actions")
		);
		if (frm.fields_dict.ic_country) {
			frm.add_custom_button(
				__("Country & Currency"),
				() => {
					frm.scroll_to_field("ic_country");
				},
				__("Actions")
			);
		}
		frm.add_custom_button(
			__("Sync Team Access"),
			() => {
				frappe.call({
					method: "instacertify.crm.customer_permissions.sync_customer_team",
					args: { customer: frm.doc.name },
					freeze: true,
					callback(r) {
						frm.reload_doc();
						const users = (r.message && r.message.users) || [];
						frappe.msgprint({
							title: __("Customer Team Access"),
							message: __(
								"Team members who can see all Customer Data: {0}",
								[users.join(", ") || __("none")]
							),
							indicator: "green",
						});
					},
				});
			},
			__("Actions")
		);

		instacertify.load_customer_related(frm);
	},
});

instacertify.show_document_share_dialog = function (payload, title) {
	const m = payload || {};
	const url = m.url || m.share_url || "";
	if (!url) return;
	const waText = encodeURIComponent(
		`Hello, please upload the requested certification documents and complete your details using this secure Instacertify link${
			title ? ` (${title})` : ""
		}:\n${url}`
	);
	const dlg = new frappe.ui.Dialog({
		title: __("Customer Document Collection Link"),
		fields: [
			{
				fieldtype: "HTML",
				options: `
					<p class="text-muted" style="margin-bottom:10px;">${__(
						"Share this secure link with the customer. Uploaded documents and filled data sync automatically to the Customer Data Drive."
					)}</p>
					<div class="ic-share-link-box">
						<a href="${frappe.utils.escape_html(url)}" target="_blank" rel="noopener">${frappe.utils.escape_html(url)}</a>
					</div>
					<div class="ic-share-link-actions">
						<button type="button" class="btn btn-primary btn-sm ic-dl-copy">${__("Copy Link")}</button>
						<a class="btn btn-default btn-sm" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener">${__(
							"Share via WhatsApp"
						)}</a>
						<a class="btn btn-default btn-sm" href="${frappe.utils.escape_html(url)}" target="_blank" rel="noopener">${__(
							"Open Portal"
						)}</a>
						${
							m.document_request
								? `<button type="button" class="btn btn-default btn-sm ic-dl-open-sheet">${__(
										"Open Sheet"
								  )}</button>`
								: ""
						}
					</div>
				`,
			},
		],
	});
	dlg.$body.find(".ic-dl-copy").on("click", () => {
		if (navigator.clipboard && navigator.clipboard.writeText) {
			navigator.clipboard.writeText(url).then(() => {
				frappe.show_alert({ message: __("Share link copied"), indicator: "green" });
			});
		} else if (frappe.utils.copy_to_clipboard) {
			frappe.utils.copy_to_clipboard(url);
		}
	});
	dlg.$body.find(".ic-dl-open-sheet").on("click", () => {
		dlg.hide();
		if (m.document_request) {
			frappe.set_route("Form", "IC Document Request", m.document_request);
		}
	});
	if (navigator.clipboard && navigator.clipboard.writeText) {
		navigator.clipboard.writeText(url).catch(() => {});
	}
	dlg.show();
};

instacertify.open_collect_documents_dialog = function (opts) {
	const cfg = opts || {};
	const d = new frappe.ui.Dialog({
		title: __("Collect Documents from Customer"),
		fields: [
			{
				fieldname: "customer",
				fieldtype: "Link",
				options: "Customer",
				label: __("Customer"),
				default: cfg.customer || "",
				reqd: 1,
				read_only: cfg.customer ? 1 : 0,
			},
			{
				fieldname: "template",
				fieldtype: "Link",
				options: "IC Document Checklist Template",
				label: __("Certification Checklist Template"),
				description: __("Pick a pre-formatted pack (BIS CRS, ISI, TEC, WPC, EPR, LMPC, BEE, Testing…)"),
				get_query() {
					return { filters: { is_active: 1 } };
				},
				change() {
					const tmpl = d.get_value("template");
					if (!tmpl) {
						d.fields_dict.preview_html.$wrapper.html("");
						return;
					}
					if (!d.get_value("title")) {
						d.set_value("title", __("Documents — {0}", [tmpl]));
					}
					frappe.call({
						method: "instacertify.documents.api.preview_checklist_template",
						args: { template: tmpl },
						callback(r) {
							const p = r.message || {};
							const items = p.items || [];
							const uploads = items.filter((x) => x.entry_type !== "Fill Field").length;
							const fills = items.filter((x) => x.entry_type === "Fill Field").length;
							const preview = items
								.slice(0, 6)
								.map(
									(x) =>
										`<li><span class="ic-doclib-badge ${
											x.entry_type === "Fill Field" ? "is-fill" : "is-upload"
										}">${frappe.utils.escape_html(
											x.entry_type === "Fill Field" ? __("Fill") : __("Upload")
										)}</span> ${frappe.utils.escape_html(x.document_name || "")}${
											x.is_mandatory ? " *" : ""
										}</li>`
								)
								.join("");
							d.fields_dict.preview_html.$wrapper.html(`
								<div class="ic-doc-dlg-preview">
									<div class="ic-doc-dlg-preview-head">
										<b>${frappe.utils.escape_html(p.display_name || tmpl)}</b>
										<span>${__("{0} uploads · {1} fill fields", [uploads, fills])}</span>
									</div>
									<ul class="ic-doclib-preview">${preview}</ul>
									${
										items.length > 6
											? `<div class="text-muted" style="font-size:11.5px;margin-top:4px;">${__(
													"+{0} more items included",
													[items.length - 6]
											  )}</div>`
											: ""
									}
								</div>
							`);
						},
					});
				},
			},
			{
				fieldname: "preview_html",
				fieldtype: "HTML",
			},
			{
				fieldname: "project",
				fieldtype: "Link",
				options: "Project",
				label: __("Project (optional)"),
				default: cfg.project || "",
				get_query() {
					const c = d.get_value("customer");
					return c ? { filters: { customer: c } } : {};
				},
			},
			{
				fieldname: "title",
				fieldtype: "Data",
				label: __("Sheet Title"),
			},
			{
				fieldname: "share",
				fieldtype: "Check",
				label: __("Generate customer portal share link immediately"),
				default: 1,
			},
		],
		primary_action_label: __("Create & Share"),
		primary_action(values) {
			if (!values.customer) {
				frappe.msgprint(__("Customer is mandatory"));
				return;
			}
			frappe.call({
				method: "instacertify.documents.api.create_document_request_for_customer",
				args: {
					customer: values.customer,
					title: values.title,
					template: values.template,
					project: values.project,
					share: values.share ? 1 : 0,
				},
				freeze: true,
				freeze_message: __("Creating document collection sheet…"),
				callback(r) {
					d.hide();
					const m = r.message || {};
					if (typeof cfg.on_done === "function") cfg.on_done(m);
					if (m.url || m.share_url) {
						instacertify.show_document_share_dialog(m, values.title || values.template || "");
					} else if (m.document_request) {
						frappe.set_route("Form", "IC Document Request", m.document_request);
					}
				},
			});
		},
		secondary_action_label: __("Browse Full Library"),
		secondary_action() {
			d.hide();
			frappe.route_options = { customer: d.get_value("customer") || cfg.customer || "" };
			frappe.set_route("document-collection-library");
		},
	});
	d.show();
};

instacertify.upload_to_customer_drive = function (frm) {
	if (!frm || !frm.doc || !frm.doc.name) return;
	frappe.call({
		method: "instacertify.crm.events.ensure_customer_drive_folder",
		args: { customer: frm.doc.name },
		callback(r) {
			const folder = r.message || "Home/Attachments";
			new frappe.ui.FileUploader({
				doctype: frm.doctype,
				docname: frm.doc.name,
				frm: frm,
				folder: folder,
				allow_web_link: false,
				allow_google_drive: false,
				upload_notes: instacertify.get_attach_upload_notes
					? instacertify.get_attach_upload_notes()
					: __("Upload from this device or File Library (internal drive)."),
				on_success() {
					frappe.show_alert({ message: __("Saved to Customer Data Drive"), indicator: "green" });
					instacertify.load_customer_related(frm);
				},
			});
		},
	});
};

instacertify.load_customer_related = function (frm) {
	frappe.call({
		method: "instacertify.crm.events.get_customer_history",
		args: { customer: frm.doc.name },
		callback(r) {
			const d = r.message || {};
			frm.set_df_property("ic_history_html", "options", ic_render_customer_related(d));
			ic_bind_customer_related_actions(frm, d);
			if (frm.fields_dict.ic_customer_files_html) {
				frm.set_df_property(
					"ic_customer_files_html",
					"options",
					ic_render_customer_files(frm, d)
				);
				ic_bind_customer_file_actions(frm);
			}
		},
	});
};

instacertify.render_lead_reminder_banner = function (frm) {
	if (!frm || !frm.doc || frm.is_new()) {
		try {
			frm.dashboard && frm.dashboard.clear_headline();
		} catch (e) {
			/* ignore */
		}
		return;
	}

	// Avoid stacking duplicate headlines when multiple refresh handlers fire.
	if (frm.__ic_lead_reminder_painting) return;
	frm.__ic_lead_reminder_painting = true;

	const due = frm.doc.ic_next_contact_date;
	const today = frappe.datetime.get_today();
	let urgency = "blue";
	let when = __("No next contact date set");
	if (due) {
		if (due < today) {
			urgency = "red";
			when = __("Overdue — was {0}", [frappe.datetime.str_to_user(due)]);
		} else if (due === today) {
			urgency = "orange";
			when = __("Call today");
		} else {
			urgency = "blue";
			when = __("Next contact {0}", [frappe.datetime.str_to_user(due)]);
		}
	}

	const person = frm.doc.ic_party_name || frm.doc.lead_name || frm.doc.company_name || frm.doc.name;
	const phone = frm.doc.mobile_no || frm.doc.phone || frm.doc.ic_alternate_phone || "";
	let withUser = frm.doc.ic_assigned_salesperson || frm.doc.lead_owner || "";
	try {
		if (withUser && frappe.user_info) {
			const info = frappe.user_info(withUser);
			if (info && info.fullname) withUser = info.fullname;
		}
	} catch (e) {
		/* keep id */
	}

	const intro = `
		<div class="ic-lead-form-reminder ${urgency === "red" ? "overdue" : urgency === "orange" ? "today" : ""}">
			<div class="ic-lead-form-reminder-title">${__("Lead reminder")} · ${frappe.utils.escape_html(when)}</div>
			<div class="ic-lead-form-reminder-line">
				${frappe.utils.escape_html(person)}
				${phone ? " · " + frappe.utils.escape_html(phone) : ""}
				${withUser ? " · " + frappe.utils.escape_html(withUser) : ""}
			</div>
		</div>
	`;

	try {
		if (frm.dashboard) {
			frm.dashboard.clear_headline();
			frm.dashboard.set_headline(intro, urgency, true);
		} else if (frm.set_intro) {
			frm.set_intro(intro, urgency);
		}
	} catch (e) {
		console.warn("ic lead reminder", e);
	} finally {
		setTimeout(() => {
			frm.__ic_lead_reminder_painting = false;
		}, 400);
	}
};

instacertify.load_lead_related = function (frm) {
	if (!frm.fields_dict.ic_history_html) return;
	frappe.call({
		method: "instacertify.crm.events.get_lead_history",
		args: { lead: frm.doc.name },
		callback(r) {
			frm.set_df_property("ic_history_html", "options", ic_render_lead_related(r.message || {}));
		},
	});
};

instacertify.load_quotation_links = function (frm) {
	if (!frm.fields_dict.ic_links_html) return;
	frappe.call({
		method: "instacertify.crm.events.get_quotation_links",
		args: { quotation: frm.doc.name },
		callback(r) {
			frm.set_df_property("ic_links_html", "options", ic_render_quotation_links(r.message || {}));
		},
	});
};

function ic_render_lead_related(d) {
	const lead = (d.lead && d.lead.name) || "";
	const cards = `
		<div class="ic-summary-grid">
			<div class="ic-summary-card"><div class="label">${__("Quotations")}</div><div class="value">${(d.quotations || []).length}</div></div>
			<div class="ic-summary-card accent"><div class="label">${__("Open Quotes")}</div><div class="value">${(d.open_quotations || []).length}</div></div>
			<div class="ic-summary-card"><div class="label">${__("Accepted")}</div><div class="value">${(d.accepted_quotations || []).length}</div></div>
			<div class="ic-summary-card"><div class="label">${__("Opportunities")}</div><div class="value">${(d.opportunities || []).length}</div></div>
			<div class="ic-summary-card"><div class="label">${__("Projects")}</div><div class="value">${(d.projects || []).length}</div></div>
			<div class="ic-summary-card accent"><div class="label">${__("Tickets")}</div><div class="value">${(d.tickets || []).length}</div></div>
		</div>
		<p class="ic-related-hint text-muted">${__("Quotations created from this lead, plus customer journey after conversion.")}</p>
	`;
	const quote_rows = (d.quotations || []).map((q) => [
		ic_doc_link("Quotation", q.name),
		ic_status_pill(q.ic_workflow_status || q.status),
		ic_esc(q.ic_quotation_type || "—"),
		ic_fmt_money(q.grand_total, q.currency),
		ic_esc(q.transaction_date || "—"),
	]);
	const opp_rows = (d.opportunities || []).map((o) => [
		ic_doc_link("Opportunity", o.name, o.title || o.name),
		ic_status_pill(o.status),
		ic_fmt_money(o.opportunity_amount, o.currency),
		ic_esc(o.transaction_date || "—"),
	]);
	const project_rows = (d.projects || []).map((p) => [
		ic_doc_link("Project", p.name, p.project_name || p.name),
		ic_status_pill(p.status),
		ic_esc(p.ic_project_stage || "—"),
		p.ic_quotation ? ic_doc_link("Quotation", p.ic_quotation) : "—",
	]);
	const customer_block = d.customer
		? `<p>${__("Converted Customer")}: ${ic_doc_link("Customer", d.customer.name, d.customer.customer_name || d.customer.name)}</p>`
		: `<p class="text-muted">${__("Not converted to Customer yet.")}</p>`;

	return `
		<div class="ic-customer-related">
			${cards}
			${customer_block}
			${ic_related_section(
				__("Quotations"),
				ic_table([__("Quotation"), __("Status"), __("Type"), __("Amount"), __("Date")], quote_rows),
				__("No quotations yet — use Create → Create Quotation"),
				lead ? ic_list_link("Quotation", null, __("View all"), { party_name: lead, quotation_to: "Lead" }) : ""
			)}
			${ic_related_section(
				__("Opportunities"),
				ic_table([__("Opportunity"), __("Status"), __("Amount"), __("Date")], opp_rows),
				__("No opportunities")
			)}
			${ic_related_section(
				__("Projects (after conversion)"),
				ic_table([__("Project"), __("Status"), __("Stage"), __("Quotation")], project_rows),
				__("No projects yet")
			)}
		</div>
	`;
}

function ic_render_quotation_links(d) {
	const q = d.quotation || {};
	const partyBits = [];
	if (d.lead) {
		partyBits.push(
			`${__("Lead")}: ${ic_doc_link("Lead", d.lead.name, d.lead.ic_party_name || d.lead.company_name || d.lead.name)} ${ic_status_pill(d.lead.ic_pipeline_stage || d.lead.status)}`
		);
	}
	if (d.customer) {
		partyBits.push(
			`${__("Customer")}: ${ic_doc_link("Customer", d.customer.name, d.customer.customer_name || d.customer.name)}`
		);
	}
	if (d.opportunity) {
		partyBits.push(`${__("Opportunity")}: ${ic_doc_link("Opportunity", d.opportunity)}`);
	}
	if (d.parent_quotation) {
		partyBits.push(`${__("Revision of")}: ${ic_doc_link("Quotation", d.parent_quotation)}`);
	}

	const cards = `
		<div class="ic-summary-grid">
			<div class="ic-summary-card"><div class="label">${__("Projects")}</div><div class="value">${(d.projects || []).length}</div></div>
			<div class="ic-summary-card"><div class="label">${__("Invoices")}</div><div class="value">${(d.invoices || []).length}</div></div>
			<div class="ic-summary-card accent"><div class="label">${__("Testing")}</div><div class="value">${(d.testing_requests || []).length}</div></div>
			<div class="ic-summary-card"><div class="label">${__("Documents")}</div><div class="value">${(d.documents || []).length}</div></div>
		</div>
		<div class="ic-related-party">${partyBits.join(" · ") || `<span class="text-muted">${__("No party linked")}</span>`}</div>
	`;

	const project_rows = (d.projects || []).map((p) => [
		ic_doc_link("Project", p.name, p.project_name || p.name),
		ic_status_pill(p.status),
		ic_esc(p.ic_project_stage || "—"),
		ic_esc(p.ic_deadline || "—"),
	]);
	const invoice_rows = (d.invoices || []).map((i) => [
		ic_doc_link("Sales Invoice", i.name),
		ic_status_pill(i.status),
		ic_fmt_money(i.grand_total, i.currency),
		ic_esc(i.posting_date || "—"),
	]);
	const testing_rows = (d.testing_requests || []).map((t) => [
		ic_doc_link("IC Testing Request", t.name, t.title || t.name),
		ic_status_pill(t.status),
		t.project ? ic_doc_link("Project", t.project) : "—",
		ic_esc(t.product || "—"),
	]);
	const doc_rows = (d.documents || []).map((x) => [
		ic_doc_link("IC Document Request", x.name, x.title || x.name),
		ic_status_pill(x.status),
		x.project ? ic_doc_link("Project", x.project) : "—",
	]);

	return `
		<div class="ic-customer-related">
			${cards}
			${ic_related_section(__("Projects"), ic_table([__("Project"), __("Status"), __("Stage"), __("Deadline")], project_rows), __("No projects from this quotation yet"))}
			${ic_related_section(__("Sales Invoices"), ic_table([__("Invoice"), __("Status"), __("Amount"), __("Date")], invoice_rows), __("No invoices yet"))}
			${ic_related_section(__("Testing Requests"), ic_table([__("Request"), __("Status"), __("Project"), __("Product")], testing_rows), __("No testing requests"))}
			${ic_related_section(__("Document Collection / Customer Data Sheets"), ic_table([__("Sheet"), __("Status"), __("Project")], doc_rows), __("No document collection sheets"))}
		</div>
	`;
}

function ic_file_rows(files) {
	return (files || []).map((f) => [
		`<a href="${frappe.utils.escape_html(f.file_url || "#")}" target="_blank" rel="noopener">${ic_esc(
			f.file_name || f.name
		)}</a>`,
		ic_esc(f.source || f.project || f.attached_to_name || "—"),
		ic_esc((f.creation || "").toString().slice(0, 10) || "—"),
	]);
}

function ic_file_ext_badge(name) {
	const raw = String(name || "").trim();
	const dot = raw.lastIndexOf(".");
	if (dot < 0) return "FILE";
	const ext = raw.slice(dot + 1).toUpperCase().slice(0, 4);
	return ext || "FILE";
}

function ic_render_customer_files(frm, d) {
	const drive = d.data_drive || {};
	const files = drive.files || [];
	const counts = drive.counts || {};
	const total = drive.total || files.length || 0;
	const categories = drive.categories || [
		"Uploaded",
		"Collected Data",
		"Projects",
		"Quotes",
		"Invoices",
		"Testing",
		"Samples",
		"Documents",
		"Contracts",
		"Support",
		"Records",
	];

	const chips = [
		`<button type="button" class="ic-drive-chip active" data-cat="all">${__("All")} <span class="ic-drive-chip-n">${total}</span></button>`,
	]
		.concat(
			categories
				.filter((c) => counts[c])
				.map(
					(c) =>
						`<button type="button" class="ic-drive-chip" data-cat="${frappe.utils.escape_html(
							c
						)}">${frappe.utils.escape_html(c)} <span class="ic-drive-chip-n">${counts[c]}</span></button>`
				)
		)
		.join("");

	const rows = files
		.map((f) => {
			const cat = f.category || "Other";
			const srcDt = f.source_doctype || f.source || "";
			const srcName = f.source_name || f.project || "";
			const srcLink =
				srcDt && srcName && srcDt !== "Customer"
					? ic_doc_link(srcDt, srcName)
					: srcDt === "Customer"
						? `<span class="text-muted">${__("Direct upload")}</span>`
						: ic_esc(srcDt || "—");
			const date = (f.creation || "").toString().slice(0, 10) || "—";
			const url = frappe.utils.escape_html(f.file_url || "#");
			const rawName = f.label || f.file_name || f.name || "";
			const label = ic_esc(rawName);
			const ext = ic_file_ext_badge(f.file_name || rawName);
			const shareCell = ic_drive_share_cell(f);
			const searchKey = `${rawName} ${cat} ${srcDt} ${srcName} ${date}`.toLowerCase();
			return `<tr class="ic-drive-row" data-cat="${frappe.utils.escape_html(cat)}"
				data-search="${frappe.utils.escape_html(searchKey)}"
				data-file-url="${frappe.utils.escape_html(f.file_url || "")}"
				data-file-name="${frappe.utils.escape_html(f.file_name || f.label || "")}"
				data-source-doctype="${frappe.utils.escape_html(srcDt)}"
				data-source-name="${frappe.utils.escape_html(srcName)}"
				data-title="${frappe.utils.escape_html(rawName)}">
				<td class="ic-drive-file">
					<span class="ic-drive-ext">${ic_esc(ext)}</span>
					<a href="${url}" target="_blank" rel="noopener">${label}</a>
				</td>
				<td><span class="ic-drive-cat">${ic_esc(cat)}</span></td>
				<td>${srcLink}</td>
				<td class="ic-drive-date">${ic_esc(date)}</td>
				<td class="ic-drive-share">${shareCell}</td>
			</tr>`;
		})
		.join("");

	const table = files.length
		? `<div class="ic-related-table-wrap ic-drive-table-wrap"><table class="ic-related-table ic-drive-table">
			<thead><tr>
				<th>${__("File")}</th><th>${__("Folder")}</th><th>${__("Source")}</th><th>${__("Date")}</th><th>${__("Share Report")}</th>
			</tr></thead>
			<tbody>${rows}</tbody>
		</table></div>`
		: `<div class="ic-drive-empty">${__(
				"No files yet. Upload directly here, collect documents via a checklist link, or sync related records."
			)}</div>`;

	return `
		<div class="ic-customer-drive" data-customer="${frappe.utils.escape_html(frm.doc.name)}">
			<div class="ic-drive-header">
				<div>
					<div class="ic-drive-title">${__("Customer Data Drive")} <span class="ic-drive-total-pill">${total}</span></div>
					<div class="ic-drive-sub">${__(
						"Central vault for portal document uploads, collected data sheets, test reports, sample PODs, contracts, and invoices."
					)}</div>
				</div>
				<div class="ic-drive-actions">
					<input type="search" class="form-control ic-drive-search" placeholder="${__("Search files…")}" />
					<button type="button" class="btn btn-default btn-sm ic-drive-sync">${__("Sync Related")}</button>
					<button type="button" class="btn btn-primary btn-sm ic-drive-upload">${__("+ Upload File")}</button>
				</div>
			</div>
			<div class="ic-drive-chips">${chips}</div>
			${table}
		</div>
	`;
}

function ic_drive_share_cell(f) {
	if (!f.shareable) {
		return `<span class="text-muted">—</span>`;
	}
	if (f.share_url && f.access_code) {
		return `
			<div class="ic-report-share-meta">
				<button type="button" class="btn btn-xs btn-default ic-copy-share-link" data-url="${frappe.utils.escape_html(
					f.share_url
				)}">${__("Copy link")}</button>
				<span class="ic-report-code" title="${__("Customer access code")}">${__("Code")}: <b>${ic_esc(
			f.access_code
		)}</b></span>
				<button type="button" class="btn btn-xs btn-link ic-reshare-report">${__("New code")}</button>
			</div>`;
	}
	return `<button type="button" class="btn btn-xs btn-primary ic-share-report">${__(
		"Share report"
	)}</button>`;
}

function ic_bind_customer_file_actions(frm) {
	const $wrap = frm.fields_dict.ic_customer_files_html
		? $(frm.fields_dict.ic_customer_files_html.wrapper)
		: $();

	const apply_drive_filter = () => {
		const cat = $wrap.find(".ic-drive-chip.active").data("cat") || "all";
		const q = ($wrap.find(".ic-drive-search").val() || "").toLowerCase().trim();
		$wrap.find(".ic-drive-row").each(function () {
			const rowCat = $(this).data("cat");
			const hay = ($(this).attr("data-search") || "").toLowerCase();
			const okCat = cat === "all" || rowCat === cat;
			const okQ = !q || hay.includes(q);
			$(this).toggle(okCat && okQ);
		});
	};

	$wrap.find(".ic-drive-chip").off("click").on("click", function () {
		$wrap.find(".ic-drive-chip").removeClass("active");
		$(this).addClass("active");
		apply_drive_filter();
	});

	$wrap.find(".ic-drive-search").off("input").on("input", apply_drive_filter);

	$wrap.find(".ic-drive-sync").off("click").on("click", () => {
		frappe.confirm(
			__(
				"Save all related files (projects, quotes, invoices, testing, documents, support) onto this customer's Data Drive? Duplicates are skipped."
			),
			() => {
				frappe.call({
					method: "instacertify.crm.events.sync_customer_data_drive",
					args: { customer: frm.doc.name },
					freeze: true,
					freeze_message: __("Syncing Data Drive…"),
					callback(r) {
						const m = r.message || {};
						frappe.show_alert({
							message: __(
								"Data Drive: saved {0} file(s), skipped {1}. Indexed {2}.",
								[m.copied || 0, m.skipped || 0, m.total_indexed || 0]
							),
							indicator: m.copied ? "green" : "orange",
						});
						instacertify.load_customer_related(frm);
					},
				});
			}
		);
	});

	// Back-compat buttons if old markup still cached
	$wrap.find(".ic-import-project-files").off("click").on("click", () => {
		$wrap.find(".ic-drive-sync").trigger("click");
	});

	$wrap.find(".ic-drive-upload, .ic-upload-customer-file").off("click").on("click", () => {
		frappe.call({
			method: "instacertify.crm.events.ensure_customer_drive_folder",
			args: { customer: frm.doc.name },
			callback(r) {
				const folder = (r.message || "Home/Attachments");
				new frappe.ui.FileUploader({
					doctype: frm.doctype,
					docname: frm.doc.name,
					frm: frm,
					folder: folder,
					allow_web_link: false,
					allow_google_drive: false,
					upload_notes: instacertify.get_attach_upload_notes
						? instacertify.get_attach_upload_notes()
						: __("Upload from this device or File Library (internal drive)."),
					on_success() {
						frappe.show_alert({ message: __("Saved to Customer Data Drive"), indicator: "green" });
						instacertify.load_customer_related(frm);
					},
				});
			},
		});
	});

	const share_report = ($row, rotate) => {
		const file_url = $row.data("file-url");
		if (!file_url) {
			frappe.msgprint(__("No file URL on this row"));
			return;
		}
		frappe.call({
			method: "instacertify.crm.report_share.create_customer_report_share",
			args: {
				customer: frm.doc.name,
				file_url,
				file_name: $row.data("file-name") || "",
				source_doctype: $row.data("source-doctype") || "",
				source_name: $row.data("source-name") || "",
				title: $row.data("title") || "",
				rotate_code: rotate ? 1 : 0,
			},
			freeze: true,
			callback(r) {
				const m = r.message || {};
				frappe.msgprint({
					title: __("Report shared with customer"),
					indicator: "green",
					message: `
						<p>${__("Send both the link and the 8-digit code to the customer.")}</p>
						<p><b>${__("Share link")}</b><br>
							<a href="${frappe.utils.escape_html(m.share_url || "#")}" target="_blank" rel="noopener">${frappe.utils.escape_html(
						m.share_url || ""
					)}</a>
							<button class="btn btn-xs btn-default ic-msg-copy-link" style="margin-left:8px">${__("Copy")}</button>
						</p>
						<p><b>${__("Access code")}</b>: <code style="font-size:1.2em;letter-spacing:0.12em">${frappe.utils.escape_html(
							m.access_code || ""
						)}</code>
							<button class="btn btn-xs btn-default ic-msg-copy-code" style="margin-left:8px">${__("Copy")}</button>
						</p>
						<p class="text-muted">${__(
							"The customer opens the link, enters this code, then can view or download the PDF."
						)}</p>`,
				});
				setTimeout(() => {
					$(".ic-msg-copy-link")
						.off("click")
						.on("click", () => {
							if (m.share_url && navigator.clipboard) navigator.clipboard.writeText(m.share_url);
							frappe.show_alert({ message: __("Link copied"), indicator: "green" });
						});
					$(".ic-msg-copy-code")
						.off("click")
						.on("click", () => {
							if (m.access_code && navigator.clipboard) navigator.clipboard.writeText(m.access_code);
							frappe.show_alert({ message: __("Code copied"), indicator: "green" });
						});
				}, 50);
				instacertify.load_customer_related(frm);
			},
		});
	};

	$wrap.find(".ic-share-report").off("click").on("click", function () {
		share_report($(this).closest("tr"), false);
	});
	$wrap.find(".ic-reshare-report").off("click").on("click", function () {
		frappe.confirm(__("Generate a new 8-digit code and share link for this report?"), () => {
			share_report($(this).closest("tr"), true);
		});
	});
	$wrap.find(".ic-copy-share-link").off("click").on("click", function () {
		const url = $(this).data("url");
		if (url && navigator.clipboard) {
			navigator.clipboard.writeText(url);
			frappe.show_alert({ message: __("Share link copied"), indicator: "green" });
		}
	});
}

function ic_esc(v) {
	return frappe.utils.escape_html(v == null ? "" : String(v));
}

function ic_fmt_money(amount, currency) {
	try {
		return format_currency(amount || 0, currency);
	} catch (e) {
		return String(amount || 0);
	}
}

function ic_doc_link(doctype, name, label) {
	const route = `/app/${frappe.router.slug(doctype)}/${encodeURIComponent(name)}`;
	return `<a href="${route}" class="ic-doc-link">${ic_esc(label || name)}</a>`;
}

function ic_list_link(doctype, customer, label, extra_params) {
	const params = new URLSearchParams(extra_params || { customer });
	const route = `/app/${frappe.router.slug(doctype)}?${params.toString()}`;
	return `<a href="${route}" class="ic-view-all">${ic_esc(label || __("View all"))}</a>`;
}

function ic_status_pill(status) {
	if (!status) return '<span class="text-muted">—</span>';
	const s = String(status).toLowerCase();
	let tone = "is-neutral";
	if (
		/accept|approv|complet|paid|deliver|signed|ready|uploaded|shared with customer|available|active|closed/.test(
			s
		) &&
		!/unpaid|not |pending|partial|reject|overdue|cancel/.test(s)
	) {
		tone = "is-ok";
	} else if (/reject|overdue|cancel|lost|discard|fail|replacement/.test(s)) {
		tone = "is-danger";
	} else if (/progress|review|testing|sent|shared|transit|open|submitted|working/.test(s)) {
		tone = "is-info";
	} else if (/pending|partial|draft|await|hold|wait|revision|change/.test(s)) {
		tone = "is-warn";
	}
	return `<span class="ic-status-pill ${tone}">${ic_esc(status)}</span>`;
}

function ic_related_section(title, rows_html, empty_msg, view_all_html, meta) {
	const count = meta && typeof meta.count === "number" ? meta.count : null;
	const group = (meta && meta.group) || "";
	const emptyAttr = !rows_html ? ' data-empty="1"' : ' data-empty="0"';
	return `
		<section class="ic-related-section" data-ic-group="${ic_esc(group)}"${emptyAttr}>
			<div class="ic-related-header">
				<div class="ic-related-header-left">
					<h4>${ic_esc(title)}</h4>
					${count !== null ? `<span class="ic-related-count">${count}</span>` : ""}
				</div>
				<div class="ic-related-header-right">${view_all_html || ""}</div>
			</div>
			${rows_html || `<div class="ic-related-empty">${ic_esc(empty_msg || __("No records"))}</div>`}
		</section>
	`;
}

function ic_table(headers, body_rows) {
	if (!body_rows || !body_rows.length) return "";
	const th = headers.map((h) => `<th>${ic_esc(h)}</th>`).join("");
	const tr = body_rows.map((cols) => `<tr>${cols.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
	return `<div class="ic-related-table-wrap"><table class="ic-related-table"><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
}

function ic_render_customer_related(d) {
	const customer = d.customer || "";
	const quotes = d.quotations || [];
	const projects = d.projects || [];
	const activeProjects = d.active_projects || [];
	const invoices = d.invoices || [];
	const payments = d.payments || [];
	const testingReqs = d.testing_requests || [];
	const samples = d.samples || [];
	const docs = d.documents || [];
	const dispatches = d.sample_dispatches || [];
	const contracts = d.contracts || [];
	const tickets = d.tickets || [];
	const openTickets = d.open_tickets || [];
	const records = d.records || [];
	const contacts = d.contacts || [];
	const leads = d.leads || [];
	const opps = d.opportunities || [];

	const countCommercials = quotes.length + invoices.length + payments.length + contracts.length;
	const countDelivery = projects.length + docs.length + records.length;
	const countTesting = testingReqs.length + samples.length + dispatches.length;
	const countCrm = tickets.length + contacts.length + opps.length + leads.length;
	const countAll = countCommercials + countDelivery + countTesting + countCrm;

	const headerHub = `
		<div class="ic-cust-hub-bar">
			<div class="ic-cust-quick-actions">
				<button type="button" class="btn btn-primary btn-sm" data-ic-cust-act="new-quote">${__("+ Quotation")}</button>
				<button type="button" class="btn btn-default btn-sm" data-ic-cust-act="collect-docs">${__("+ Collect Documents")}</button>
				<button type="button" class="btn btn-default btn-sm" data-ic-cust-act="new-project">${__("+ Project")}</button>
				<button type="button" class="btn btn-default btn-sm" data-ic-cust-act="testing">${__("+ Testing & Samples")}</button>
				<button type="button" class="btn btn-default btn-sm" data-ic-cust-act="upload-drive">${__("+ Upload File")}</button>
				<button type="button" class="btn btn-default btn-sm" data-ic-cust-act="doc-library">${__("Doc Library")}</button>
				<button type="button" class="btn btn-default btn-sm" data-ic-cust-act="login-vault">${__("Login Vault")}</button>
			</div>
		</div>
		<div class="ic-cust-kpi-strip">
			<button type="button" class="ic-cust-kpi" data-ic-tab-jump="commercials">
				<span class="ic-cust-kpi-label">${__("Quotations")}</span>
				<span class="ic-cust-kpi-val">${quotes.length}</span>
				<span class="ic-cust-kpi-sub">${__("{0} shared / accepted", [(d.shared_quotations || []).length])}</span>
			</button>
			<button type="button" class="ic-cust-kpi" data-ic-tab-jump="delivery">
				<span class="ic-cust-kpi-label">${__("Projects")}</span>
				<span class="ic-cust-kpi-val">${projects.length}</span>
				<span class="ic-cust-kpi-sub">${__("{0} active", [activeProjects.length])}</span>
			</button>
			<button type="button" class="ic-cust-kpi ${flt(d.outstanding_amount || 0) > 0 ? "is-warn" : ""}" data-ic-tab-jump="commercials">
				<span class="ic-cust-kpi-label">${__("Outstanding")}</span>
				<span class="ic-cust-kpi-val is-money">${ic_fmt_money(d.outstanding_amount || 0)}</span>
				<span class="ic-cust-kpi-sub">${__("{0} inv · {1} pay", [invoices.length, payments.length])}</span>
			</button>
			<button type="button" class="ic-cust-kpi" data-ic-tab-jump="testing">
				<span class="ic-cust-kpi-label">${__("Testing & Samples")}</span>
				<span class="ic-cust-kpi-val">${testingReqs.length} <small>/ ${samples.length}</small></span>
				<span class="ic-cust-kpi-sub">${__("TRs / Samples")}</span>
			</button>
			<button type="button" class="ic-cust-kpi" data-ic-tab-jump="delivery">
				<span class="ic-cust-kpi-label">${__("Doc Sheets")}</span>
				<span class="ic-cust-kpi-val">${docs.length}</span>
				<span class="ic-cust-kpi-sub">${__("Collection sheets")}</span>
			</button>
			<button type="button" class="ic-cust-kpi ${openTickets.length > 0 ? "is-warn" : ""}" data-ic-tab-jump="crm">
				<span class="ic-cust-kpi-label">${__("Open Tickets")}</span>
				<span class="ic-cust-kpi-val">${openTickets.length}</span>
				<span class="ic-cust-kpi-sub">${__("{0} total tickets", [tickets.length])}</span>
			</button>
		</div>
		<div class="ic-cust-tabs" role="tablist">
			<button type="button" class="ic-cust-tab is-active" data-ic-tab="overview">${__("Active Overview")} <span>${countAll}</span></button>
			<button type="button" class="ic-cust-tab" data-ic-tab="commercials">${__("Quotes & Billing")} <span>${countCommercials}</span></button>
			<button type="button" class="ic-cust-tab" data-ic-tab="delivery">${__("Projects & Documents")} <span>${countDelivery}</span></button>
			<button type="button" class="ic-cust-tab" data-ic-tab="testing">${__("Testing & Samples")} <span>${countTesting}</span></button>
			<button type="button" class="ic-cust-tab" data-ic-tab="crm">${__("Support & Contacts")} <span>${countCrm}</span></button>
			<button type="button" class="ic-cust-tab" data-ic-tab="all">${__("All Sections")}</button>
		</div>
	`;

	const quote_rows = quotes.map((q) => {
		const view = q.ic_share_token
			? `<a class="btn btn-xs btn-default" target="_blank" rel="noopener" href="/ic-quotation/${encodeURIComponent(
					q.ic_share_token
			  )}">${__("Portal")}</a>`
			: `<span class="text-muted">${__("Not shared")}</span>`;
		const what = [q.ic_certification_type, q.ic_service_name, q.ic_quotation_type]
			.filter(Boolean)
			.join(" · ");
		return [
			ic_doc_link("Quotation", q.name),
			ic_esc(what || "—"),
			ic_status_pill(q.ic_workflow_status || q.status),
			`<span class="ic-num-cell">${ic_fmt_money(q.grand_total, q.currency)}</span>`,
			ic_esc(q.transaction_date || "—"),
			view,
		];
	});
	const project_rows = projects.map((p) => [
		ic_doc_link("Project", p.name, p.project_name || p.name),
		ic_status_pill(p.status),
		ic_esc(p.ic_project_stage || "—"),
		`<span class="ic-num-cell">${ic_esc(p.ic_progress_percentage || 0)}%</span>`,
		p.ic_quotation ? ic_doc_link("Quotation", p.ic_quotation) : "—",
		ic_esc(p.ic_deadline || p.expected_end_date || "—"),
	]);
	const invoice_rows = invoices.map((i) => [
		ic_doc_link("Sales Invoice", i.name),
		ic_status_pill(i.status),
		`<span class="ic-num-cell">${ic_fmt_money(i.grand_total, i.currency)}</span>`,
		`<span class="ic-num-cell">${ic_fmt_money(i.outstanding_amount, i.currency)}</span>`,
		ic_esc(i.posting_date || "—"),
		i.ic_quotation ? ic_doc_link("Quotation", i.ic_quotation) : "—",
	]);
	const payment_rows = payments.map((p) => [
		ic_doc_link("Payment Entry", p.name),
		ic_status_pill(p.status || (cint(p.docstatus) === 1 ? "Submitted" : "Draft")),
		ic_esc(p.payment_type || "—"),
		`<span class="ic-num-cell">${ic_fmt_money(p.received_amount || p.paid_amount, p.currency)}</span>`,
		ic_esc(p.mode_of_payment || "—"),
		ic_esc(p.posting_date || "—"),
	]);
	const opportunity_rows = opps.map((o) => [
		ic_doc_link("Opportunity", o.name, o.title || o.name),
		ic_status_pill(o.status),
		`<span class="ic-num-cell">${ic_fmt_money(o.opportunity_amount, o.currency)}</span>`,
		ic_esc(o.transaction_date || "—"),
	]);
	const testing_rows = testingReqs.map((t) => {
		const testedFor = [t.product, t.test_name, t.applicable_standard]
			.filter(Boolean)
			.join(" / ");
		return [
			ic_doc_link("IC Testing Request", t.name, t.title || t.name),
			ic_status_pill(t.status),
			ic_esc(testedFor || t.product || t.test_name || "—"),
			t.laboratory
				? ic_doc_link("IC Laboratory", t.laboratory, t.laboratory_name || t.laboratory)
				: "—",
			t.project ? ic_doc_link("Project", t.project) : "—",
			t.quotation ? ic_doc_link("Quotation", t.quotation) : "—",
		];
	});
	const doc_rows = docs.map((doc) => {
		const shareUrl =
			doc.share_url ||
			(doc.share_token ? `${window.location.origin}/ic-documents/${doc.share_token}` : "");
		const actions = shareUrl
			? `<div class="ic-inline-btn-group">
				<button type="button" class="btn btn-xs btn-default ic-cust-copy-doc-link" data-url="${frappe.utils.escape_html(
					shareUrl
				)}">${__("Copy Link")}</button>
				<a class="btn btn-xs btn-default" href="${frappe.utils.escape_html(
					shareUrl
				)}" target="_blank" rel="noopener">${__("Portal")}</a>
			</div>`
			: `<button type="button" class="btn btn-xs btn-primary ic-cust-share-doc" data-doc="${frappe.utils.escape_html(
					doc.name
			  )}" data-title="${frappe.utils.escape_html(doc.title || doc.name)}">${__("Generate Link")}</button>`;
		return [
			ic_doc_link("IC Document Request", doc.name, doc.title || doc.name),
			ic_esc(doc.checklist_template || "—"),
			ic_status_pill(doc.status),
			ic_esc(doc.company_legal_name || doc.product_name || doc.gstin || "—"),
			actions,
		];
	});
	const dispatch_rows = dispatches.map((s) => [
		ic_doc_link("IC Sample Dispatch Collection", s.name),
		ic_status_pill(s.status),
		ic_esc(s.tracking_number || s.courier_name || "—"),
		ic_esc((s.submitted_on || s.modified || "").toString().slice(0, 16) || "—"),
	]);
	const contract_rows = contracts.map((c) => [
		ic_doc_link("IC Contract", c.name, c.title || c.name),
		ic_status_pill(c.status),
		ic_esc(c.customer_signed_name || "—"),
		ic_esc((c.accepted_on || "").toString().slice(0, 16) || "—"),
	]);
	const ticket_rows = tickets.map((t) => [
		ic_doc_link("Helpdesk Ticket", t.name, t.subject || t.name),
		ic_status_pill(t.status),
		ic_esc(t.ticket_type || "—"),
		ic_esc(t.priority || "—"),
	]);
	const sample_rows = samples.map((s) => {
		const testedFor =
			s.tested_for ||
			[s.product, s.test_name, s.applicable_standard].filter(Boolean).join(" / ") ||
			s.sample_description ||
			"—";
		const loc = s.sample_location || s.custody_label || "";
		const reportCell = s.test_report
			? `<a class="btn btn-xs btn-primary ic-sample-report-dl" href="${frappe.utils.escape_html(
					s.test_report
			  )}" target="_blank" rel="noopener" download>${__("Download Report")}</a>`
			: s.report_ready
				? `<span class="text-muted">${__("Awaiting upload")}</span>`
				: `<span class="text-muted">—</span>`;
		return [
			ic_doc_link("IC Sample Tracking", s.name, s.tracking_number || s.name),
			`<div class="ic-sample-tested-for">${ic_esc(testedFor)}</div>${
				s.testing_request
					? `<div class="text-muted" style="font-size:11px;margin-top:2px;">${ic_doc_link(
							"IC Testing Request",
							s.testing_request
					  )}</div>`
					: ""
			}`,
			ic_status_pill(s.status),
			`<span class="ic-cust-loc-badge">${ic_esc(loc || "—")}</span>`,
			s.laboratory
				? ic_doc_link("IC Laboratory", s.laboratory, s.laboratory_name || s.laboratory)
				: "—",
			reportCell,
		];
	});
	const record_rows = records.map((rec) => [
		ic_doc_link("IC Project Record", rec.name, rec.subject || rec.name),
		ic_esc(rec.record_type || "—"),
		ic_esc(rec.category || "—"),
	]);
	const contact_rows = contacts.map((c) => {
		const full = [c.first_name, c.last_name].filter(Boolean).join(" ") || c.name;
		return [
			ic_doc_link("Contact", c.name, full),
			ic_esc(c.email_id || "—"),
			ic_esc(c.mobile_no || "—"),
			c.is_primary_contact ? `<span class="ic-status-pill is-info">${__("Primary")}</span>` : "",
		];
	});
	const lead_rows = leads.map((l) => [
		ic_doc_link("Lead", l.name),
		ic_status_pill(l.status),
		ic_esc(l.ic_request_category || l.source || "—"),
	]);

	const emptyBanner =
		countAll === 0
			? `<div class="ic-cust-all-empty">
				<div style="font-weight:600;margin-bottom:4px;">${__("Fresh customer workspace")}</div>
				<div class="text-muted">${__(
					"Use the quick action bar above to create a Quotation, collect Certification Documents, start a Project, or generate Testing Requests."
				)}</div>
			</div>`
			: "";

	return `
		<div class="ic-customer-related" data-active-tab="overview">
			${headerHub}
			${emptyBanner}
			<div class="ic-cust-sections">
				${ic_related_section(
					__("Quotations"),
					ic_table(
						[__("Quotation"), __("Quoted For"), __("Status"), __("Amount"), __("Date"), __("Customer View")],
						quote_rows
					),
					__("No quotations yet — click + Quotation above to create one."),
					customer
						? ic_list_link("Quotation", customer, null, {
								party_name: customer,
								quotation_to: "Customer",
						  })
						: "",
					{ group: "commercials", count: quotes.length }
				)}
				${ic_related_section(
					__("Projects"),
					ic_table(
						[__("Project"), __("Status"), __("Stage"), __("Progress"), __("Quotation"), __("Deadline")],
						project_rows
					),
					__("No projects yet."),
					customer ? ic_list_link("Project", customer) : "",
					{ group: "delivery", count: projects.length }
				)}
				${ic_related_section(
					__("Document Collection Sheets"),
					ic_table([__("Sheet"), __("Template"), __("Status"), __("Collected"), __("Portal Link")], doc_rows),
					__("No document collection sheets yet — click + Collect Documents to send a certification checklist."),
					`<button type="button" class="ic-view-all ic-view-all-btn" data-ic-cust-act="collect-docs">${__("+ Collect Documents")}</button>`,
					{ group: "delivery", count: docs.length }
				)}
				${ic_related_section(
					__("Testing Requests"),
					ic_table(
						[
							__("Request"),
							__("Status"),
							__("Being Tested For"),
							__("Laboratory"),
							__("Project"),
							__("Quotation"),
						],
						testing_rows
					),
					__("No testing requests yet."),
					customer
						? `<a href="/app/testing-samples" class="ic-view-all" data-ic-ts-customer="${ic_esc(
								customer
						  )}">${ic_esc(__("Open Testing & Samples"))}</a>`
						: "",
					{ group: "testing", count: testingReqs.length }
				)}
				${ic_related_section(
					__("Samples & Test Reports"),
					ic_table(
						[
							__("Sample"),
							__("Being Tested For"),
							__("Status"),
							__("Location"),
							__("Laboratory"),
							__("Report"),
						],
						sample_rows
					),
					__("No samples tracked yet."),
					customer
						? `<a href="/app/testing-samples" class="ic-view-all" data-ic-ts-customer="${ic_esc(
								customer
						  )}">${ic_esc(__("Open Testing & Samples"))}</a>`
						: "",
					{ group: "testing", count: samples.length }
				)}
				${ic_related_section(
					__("Invoices"),
					ic_table([__("Invoice"), __("Status"), __("Amount"), __("Outstanding"), __("Date"), __("Quotation")], invoice_rows),
					__("No invoices yet."),
					customer ? ic_list_link("Sales Invoice", customer) : "",
					{ group: "commercials", count: invoices.length }
				)}
				${ic_related_section(
					__("Payments"),
					ic_table([__("Payment"), __("Status"), __("Type"), __("Amount"), __("Mode"), __("Date")], payment_rows),
					__("No payments recorded yet."),
					customer
						? ic_list_link("Payment Entry", customer, null, {
								party: customer,
								party_type: "Customer",
						  })
						: "",
					{ group: "commercials", count: payments.length }
				)}
				${ic_related_section(
					__("Sample Dispatch Sheets"),
					ic_table([__("Sheet"), __("Status"), __("Tracking / Courier"), __("Submitted")], dispatch_rows),
					__("No sample dispatch sheets."),
					"",
					{ group: "testing", count: dispatches.length }
				)}
				${ic_related_section(
					__("Contracts"),
					ic_table([__("Contract"), __("Status"), __("Signed By"), __("Accepted")], contract_rows),
					__("No contracts yet."),
					"",
					{ group: "commercials", count: contracts.length }
				)}
				${ic_related_section(
					__("Helpdesk Tickets"),
					ic_table([__("Ticket"), __("Status"), __("Type"), __("Priority")], ticket_rows),
					__("No support tickets."),
					customer ? ic_list_link("Helpdesk Ticket", customer) : "",
					{ group: "crm", count: tickets.length }
				)}
				${ic_related_section(
					__("Project Records"),
					ic_table([__("Record"), __("Type"), __("Category")], record_rows),
					__("No project records."),
					"",
					{ group: "delivery", count: records.length }
				)}
				${ic_related_section(
					__("Contacts"),
					ic_table([__("Contact"), __("Email"), __("Mobile"), __("Role")], contact_rows),
					__("No contacts linked."),
					"",
					{ group: "crm", count: contacts.length }
				)}
				${ic_related_section(
					__("Opportunities"),
					ic_table([__("Opportunity"), __("Status"), __("Amount"), __("Date")], opportunity_rows),
					__("No opportunities."),
					customer
						? ic_list_link("Opportunity", customer, null, {
								party_name: customer,
								opportunity_from: "Customer",
						  })
						: "",
					{ group: "crm", count: opps.length }
				)}
				${ic_related_section(
					__("Leads"),
					ic_table([__("Lead"), __("Status"), __("Category / Source")], lead_rows),
					__("No linked leads."),
					"",
					{ group: "crm", count: leads.length }
				)}
			</div>
		</div>
	`;
}

function ic_bind_customer_related_actions(frm) {
	const $hist = frm.fields_dict.ic_history_html && frm.fields_dict.ic_history_html.$wrapper;
	if (!$hist || !$hist.length) return;
	const $root = $hist.find(".ic-customer-related");

	const activate_tab = (tab) => {
		$root.attr("data-active-tab", tab);
		$root.find(".ic-cust-tab").each(function () {
			$(this).toggleClass("is-active", $(this).attr("data-ic-tab") === tab);
		});
		$root.find(".ic-related-section").each(function () {
			const grp = $(this).attr("data-ic-group") || "";
			const isEmpty = $(this).attr("data-empty") === "1";
			if (tab === "overview") {
				$(this).toggle(!isEmpty);
			} else if (tab === "all") {
				$(this).show();
			} else {
				$(this).toggle(grp === tab);
			}
		});
	};

	activate_tab("overview");

	$hist.find(".ic-cust-tab").off("click.icTab").on("click.icTab", function () {
		activate_tab($(this).attr("data-ic-tab") || "overview");
	});
	$hist.find("[data-ic-tab-jump]").off("click.icJump").on("click.icJump", function () {
		activate_tab($(this).attr("data-ic-tab-jump") || "overview");
	});
	$hist.find("[data-ic-ts-customer]").off("click.icTs").on("click.icTs", function (e) {
		e.preventDefault();
		frappe.route_options = { customer: $(this).attr("data-ic-ts-customer") };
		frappe.set_route("testing-samples");
	});
	$hist.find("[data-ic-cust-act]").off("click.icAct").on("click.icAct", function (e) {
		e.preventDefault();
		const act = $(this).attr("data-ic-cust-act");
		if (act === "new-quote") {
			if (typeof instacertify.open_new_quotation_dialog === "function") {
				instacertify.open_new_quotation_dialog({ customer: frm.doc.name });
			} else {
				frappe.new_doc("Quotation", { quotation_to: "Customer", party_name: frm.doc.name });
			}
		} else if (act === "collect-docs") {
			instacertify.open_collect_documents_dialog({
				customer: frm.doc.name,
				on_done: () => instacertify.load_customer_related(frm),
			});
		} else if (act === "new-project") {
			frappe.new_doc("Project", { customer: frm.doc.name });
		} else if (act === "testing") {
			frappe.route_options = { customer: frm.doc.name };
			frappe.set_route("testing-samples");
		} else if (act === "upload-drive") {
			instacertify.upload_to_customer_drive(frm);
		} else if (act === "doc-library") {
			frappe.route_options = { customer: frm.doc.name };
			frappe.set_route("document-collection-library");
		} else if (act === "login-vault") {
			frm.scroll_to_field(frm.fields_dict.ic_website_link ? "ic_website_link" : "ic_section_login");
		}
	});
	$hist.find(".ic-cust-copy-doc-link").off("click.icCopy").on("click.icCopy", function () {
		const url = $(this).attr("data-url") || "";
		if (!url) return;
		if (navigator.clipboard && navigator.clipboard.writeText) {
			navigator.clipboard.writeText(url).then(() => {
				frappe.show_alert({ message: __("Collection link copied"), indicator: "green" });
			});
		} else if (frappe.utils.copy_to_clipboard) {
			frappe.utils.copy_to_clipboard(url);
		}
	});
	$hist.find(".ic-cust-share-doc").off("click.icShare").on("click.icShare", function () {
		const name = $(this).attr("data-doc");
		const title = $(this).attr("data-title") || name;
		if (!name) return;
		frappe.call({
			method: "instacertify.documents.api.share_document_request",
			args: { document_request: name },
			freeze: true,
			callback(r) {
				const m = Object.assign({ document_request: name }, r.message || {});
				instacertify.show_document_share_dialog(m, title);
				instacertify.load_customer_related(frm);
			},
		});
	});
}

// Project progress HTML + saved editable Progress Log
frappe.ui.form.on("Project", {
	refresh(frm) {
		instacertify.render_project_progress_tracker(frm);
		if (!frm.is_new()) {
			instacertify.render_project_flow_bar(frm);
		}

		// Optional Quotation map — filter to this customer's quotes
		frm.set_query("ic_quotation", () => {
			const filters = { docstatus: ["<", 2] };
			if (frm.doc.customer) {
				filters.party_name = frm.doc.customer;
				filters.quotation_to = "Customer";
			}
			return { filters };
		});

		if (frm.doc.ic_quotation) {
			frm.add_custom_button(__("Open Quotation"), () => {
				frappe.set_route("Form", "Quotation", frm.doc.ic_quotation);
			}, __("Links"));
		}
		if (frm.doc.customer) {
			frm.add_custom_button(__("Open Customer"), () => {
				frappe.set_route("Form", "Customer", frm.doc.customer);
			}, __("Links"));
			frm.add_custom_button(__("Customer Data Drive"), () => {
				frappe.set_route("Form", "Customer", frm.doc.customer);
			}, __("Links"));
		}
		if (!frm.is_new()) {
			frm.add_custom_button(__("Testing & Samples"), () => {
				frappe.route_options = {
					customer: frm.doc.customer,
					project: frm.doc.name,
				};
				frappe.set_route("testing-samples");
			}, __("Testing"));
			frm.add_custom_button(__("Testing Requests (list)"), () => {
				frappe.set_route("List", "IC Testing Request", { project: frm.doc.name });
			}, __("Testing"));
			frm.add_custom_button(__("Samples (list)"), () => {
				frappe.set_route("List", "IC Sample Tracking", { project: frm.doc.name });
			}, __("Testing"));
			instacertify.render_project_testing_panel(frm);
		}

		frm.add_custom_button(__("Add Progress Log Entry"), () => {
			instacertify.open_progress_log_dialog(frm);
		}, __("Actions"));
		frm.add_custom_button(__("Open Progress Log List"), () => {
			frappe.set_route("List", "IC Project Update", { project: frm.doc.name });
		}, __("Actions"));
		frm.add_custom_button(__("Generate / Share Document List"), () => {
			instacertify.open_project_document_share_dialog(frm);
		}, __("Actions"));
		frm.add_custom_button(__("Share Sample Dispatch Sheet"), () => {
			frappe.call({
				method: "instacertify.sample_dispatch.api.create_sample_dispatch_for_project",
				args: { project: frm.doc.name },
				freeze: true,
				callback(r) {
					const url = r.message && r.message.url;
					frappe.msgprint({
						title: __("Sample Dispatch Data Collection — customer link"),
						message: `
							<p>${__("Share this link so the customer can submit courier, AWB, POD, and sample dispatch details:")}</p>
							<p><a href="${frappe.utils.escape_html(url)}" target="_blank" rel="noopener">${frappe.utils.escape_html(url)}</a></p>
						`,
						indicator: "green",
					});
					if (url && navigator.clipboard) {
						navigator.clipboard.writeText(url).catch(() => {});
					}
					if (r.message && r.message.name) {
						frappe.set_route("Form", "IC Sample Dispatch Collection", r.message.name);
					}
				},
			});
		}, __("Actions"));
		frm.add_custom_button(__("Open Team Chat"), () => {
			instacertify.open_project_chat(frm);
		}, __("Actions"));
		frm.add_custom_button(__("Collaboration Hub"), () => {
			frappe.route_options = { project: frm.doc.name };
			frappe.set_route("team-collaboration");
		}, __("Actions"));
		instacertify.add_helpdesk_buttons(frm, {
			project: frm.doc.name,
			customer: frm.doc.customer,
			channel: "Internal",
			subject: frm.doc.project_name ? `Project: ${frm.doc.project_name}` : "",
		});
		instacertify.render_project_chat_panel(frm);
		frm.add_custom_button(__("Add Me to Team"), () => {
			const me = frappe.session.user;
			const exists = (frm.doc.ic_team_members || []).some((r) => r.user === me);
			if (exists) {
				frappe.show_alert({ message: __("You are already on this team"), indicator: "blue" });
				return;
			}
			frm.add_child("ic_team_members", {
				user: me,
				full_name: frappe.boot.user.full_name || me,
				role_on_project: (frm.doc.ic_team_members || []).length ? "Member" : "Primary",
			});
			frm.refresh_field("ic_team_members");
			frappe.show_alert({ message: __("Added — save the project to confirm"), indicator: "green" });
		}, __("Actions"));
	},
});

frappe.ui.form.on("Project Team Member", {
	user(frm, cdt, cdn) {
		const row = locals[cdt][cdn];
		if (!row.user) return;
		frappe.db.get_value("User", row.user, "full_name", (r) => {
			if (r && r.full_name) frappe.model.set_value(cdt, cdn, "full_name", r.full_name);
		});
	},
	role_on_project(frm, cdt, cdn) {
		const row = locals[cdt][cdn];
		if (row.role_on_project !== "Primary") return;
		(frm.doc.ic_team_members || []).forEach((r) => {
			if (r.name !== cdn && r.role_on_project === "Primary") {
				frappe.model.set_value(r.doctype, r.name, "role_on_project", "Member");
			}
		});
	},
});

/** Shared multi-person assignee helpers (Quotation / Testing / Task). */
instacertify.add_me_as_assignee = function (frm, tableField) {
	const me = frappe.session.user;
	const rows = frm.doc[tableField] || [];
	if (rows.some((r) => r.user === me)) {
		frappe.show_alert({ message: __("You are already assigned"), indicator: "blue" });
		return;
	}
	frm.add_child(tableField, {
		user: me,
		full_name: (frappe.boot.user && frappe.boot.user.full_name) || me,
		role: rows.length ? "Member" : "Primary",
	});
	frm.refresh_field(tableField);
	frappe.show_alert({ message: __("Added — save to confirm"), indicator: "green" });
};

frappe.ui.form.on("IC Assignee", {
	user(frm, cdt, cdn) {
		const row = locals[cdt][cdn];
		if (!row.user) return;
		frappe.db.get_value("User", row.user, "full_name", (r) => {
			if (r && r.full_name) frappe.model.set_value(cdt, cdn, "full_name", r.full_name);
		});
	},
	role(frm, cdt, cdn) {
		const row = locals[cdt][cdn];
		if (row.role !== "Primary") return;
		(frm.doc.ic_assignees || []).forEach((r) => {
			if (r.name !== cdn && r.role === "Primary") {
				frappe.model.set_value(r.doctype, r.name, "role", "Member");
			}
		});
	},
});

frappe.ui.form.on("Task", {
	refresh(frm) {
		if (frm.fields_dict.ic_assignees) {
			frm.add_custom_button(__("Assign Me"), () => {
				instacertify.add_me_as_assignee(frm, "ic_assignees");
			}, __("Actions"));
		}
	},
});

/**
 * Keep the form Save button visible and usable after field edits.
 * Frappe often clears/hides primary Save after toolbar refresh when the doc
 * looks "clean" — always re-apply, with short delayed retries.
 */
instacertify.ALWAYS_SAVE_DOCTYPES = [
	"IC Testing Request",
	"IC Sample Tracking",
	"IC Document Request",
	"IC Laboratory",
	"IC Quotation Template",
	"IC Document Checklist Template",
	"IC Test Request Form",
];

instacertify.ensure_form_save_button = function (frm) {
	if (!frm || !frm.page) return;
	const force = () => {
		try {
			if (typeof frm.enable_save === "function") {
				frm.enable_save();
			}
			frm.save_disabled = false;
			const page = frm.page;
			if (!page || typeof page.set_primary_action !== "function") return;

			// Always set primary = Save (do not wait for dirty state).
			page.set_primary_action(__("Save"), () => frm.save());

			const $btn = page.btn_primary;
			if ($btn && $btn.length) {
				$btn
					.addClass("ic-always-save-btn primary-action")
					.attr("data-label", "Save")
					.removeClass("hide hidden d-none disabled")
					.prop("disabled", false)
					.css({
						display: "inline-flex",
						visibility: "visible",
						opacity: 1,
						pointerEvents: "auto",
					});
				const labelText = ($btn.text() || "").replace(/\s+/g, " ").trim();
				if (!/save/i.test(labelText)) {
					if (!$btn.find(".ic-action-label").length) {
						$btn.append(` <span class="ic-action-label">${__("Save")}</span>`);
					} else {
						$btn.find(".ic-action-label").text(__("Save"));
					}
				}
			}
			instacertify._ensure_actions_save_fallback(frm);
		} catch (e) {
			/* ignore */
		}
	};

	force();
	clearTimeout(frm._ic_save_btn_t1);
	clearTimeout(frm._ic_save_btn_t2);
	clearTimeout(frm._ic_save_btn_t3);
	frm._ic_save_btn_t1 = setTimeout(force, 120);
	frm._ic_save_btn_t2 = setTimeout(force, 400);
	frm._ic_save_btn_t3 = setTimeout(force, 1000);
};

/** Fallback under Actions if page-head Save is crowded off-screen. */
instacertify._ensure_actions_save_fallback = function (frm) {
	try {
		if (frm._ic_actions_save_added) return;
		frm.add_custom_button(__("Save"), () => frm.save(), __("Actions"));
		frm._ic_actions_save_added = true;
	} catch (e) {
		/* ignore */
	}
};

// Desk-wide: keep Save on key Instacertify forms (toolbar can clear it after refresh).
$(document).on("form-refresh", function (_e, frm) {
	try {
		if (!frm || !frm.doctype) return;
		if ((instacertify.ALWAYS_SAVE_DOCTYPES || []).indexOf(frm.doctype) < 0) return;
		instacertify.ensure_form_save_button(frm);
	} catch (err) {
		/* ignore */
	}
});
$(document).on("form-dirty", function (_e, frm) {
	try {
		if (!frm || !frm.doctype) return;
		if ((instacertify.ALWAYS_SAVE_DOCTYPES || []).indexOf(frm.doctype) < 0) return;
		instacertify.ensure_form_save_button(frm);
	} catch (err) {
		/* ignore */
	}
});

frappe.ui.form.on("IC Testing Request", {
	onload(frm) {
		instacertify.load_testing_request_library_options(frm);
		instacertify.ensure_form_save_button(frm);
	},
	onload_post_render(frm) {
		instacertify.ensure_form_save_button(frm);
	},
	refresh(frm) {
		frm._ic_actions_save_added = false;
		instacertify.ensure_form_save_button(frm);
		frm.set_query("laboratory", () => ({ filters: { status: "Active" } }));
		instacertify.load_testing_request_library_options(frm);
		instacertify.bind_testing_request_library_pickers(frm);
		instacertify.add_change_currency_button(frm, {
			fieldname: "price_currency",
			force_button: true,
		});
		if (frm.doc.applicable_standard || frm.doc.test_name) {
			instacertify.load_testing_request_lab_offers(frm);
		}
		if (frm.fields_dict.ic_assignees) {
			frm.add_custom_button(__("Assign Me"), () => {
				instacertify.add_me_as_assignee(frm, "ic_assignees");
			}, __("Actions"));
		}
		frm.set_query("quotation", () => {
			const filters = { docstatus: ["<", 2] };
			if (frm.doc.customer) {
				filters.party_name = frm.doc.customer;
				filters.quotation_to = "Customer";
			}
			return { filters };
		});
		frm.set_query("project", () => {
			const filters = {};
			if (frm.doc.customer) filters.customer = frm.doc.customer;
			return { filters };
		});
		if (frm.doc.laboratory) {
			instacertify.load_testing_request_scope_options(frm);
		}
		frm.add_custom_button(__("Compare Labs"), () => {
			if (!frm.doc.applicable_standard && !frm.doc.test_name) {
				frappe.msgprint(
					__("Select a Test name or Applicable Standard first (from the lab library dropdown).")
				);
				return;
			}
			instacertify.load_testing_request_lab_offers(frm, { open_picker: true });
		}, __("Actions"));
		if (frm.doc.quotation) {
			frm.add_custom_button(__("Open Quotation"), () => {
				frappe.set_route("Form", "Quotation", frm.doc.quotation);
			}, __("Links"));
		}
		if (frm.doc.project) {
			frm.add_custom_button(__("Open Project"), () => {
				frappe.set_route("Form", "Project", frm.doc.project);
			}, __("Links"));
		}
		if (frm.doc.customer) {
			frm.add_custom_button(__("Open Customer"), () => {
				frappe.set_route("Form", "Customer", frm.doc.customer);
			}, __("Links"));
		}
		if (!frm.is_new() && frm.doc.test_report) {
			frm.add_custom_button(__("Share with Customer"), () => {
				frappe.call({
					method: "instacertify.testing.events.share_report_with_customer",
					args: { testing_request: frm.doc.name },
					callback(r) {
						const m = r.message || {};
						frappe.msgprint({
							title: __("Report shared with customer"),
							indicator: "green",
							message: `
								<p>${__("Send both the link and the 8-digit code to the customer.")}</p>
								<p><b>${__("Share link")}</b><br>
									<a href="${frappe.utils.escape_html(m.url || "#")}" target="_blank" rel="noopener">${frappe.utils.escape_html(
								m.url || ""
							)}</a>
								</p>
								<p><b>${__("Access code")}</b>: <code style="font-size:1.2em;letter-spacing:0.12em">${frappe.utils.escape_html(
									m.access_code || ""
								)}</code></p>`,
						});
						frm.reload_doc();
					},
				});
			}, __("Actions"));
		}
		if (!frm.is_new() && frm.doc.laboratory) {
			frm.add_custom_button(__("Buy Lab Service (PI)"), () => {
				frappe.call({
					method: "instacertify.accounting.consulting_billing.create_lab_purchase_invoice",
					args: {
						laboratory: frm.doc.laboratory,
						testing_request: frm.doc.name,
						project: frm.doc.project,
						amount: frm.doc.library_buying_price || 0,
					},
					freeze: true,
					callback(r) {
						frappe.set_route("Form", "Purchase Invoice", r.message.name);
					},
				});
			}, __("Billing"));
		}
		if (!frm.is_new()) {
			frm.add_custom_button(__("Edit Price"), () => {
				instacertify.edit_testing_request_prices(frm.doc.name, {
					library_buying_price: frm.doc.library_buying_price,
					suggested_selling_price: frm.doc.suggested_selling_price,
					price_currency: frm.doc.price_currency || "INR",
					on_save() {
						frm.reload_doc().then(() => {
							instacertify.ensure_form_save_button(frm);
						});
					},
				});
			}, __("Actions"));
			// Keep prices visible in form dashboard
			const cur = frm.doc.price_currency || "INR";
			frm.dashboard.clear_headline();
			frm.dashboard.set_headline(
				__(
					"Buying {0} · Selling {1} · {2}",
					[
						format_currency(frm.doc.library_buying_price || 0, cur),
						format_currency(frm.doc.suggested_selling_price || 0, cur),
						cur,
					]
				)
			);
			frm.add_custom_button(__("Create / Share TRF"), () => {
				frappe.call({
					method: "instacertify.trf.api.create_or_get_trf",
					args: { testing_request: frm.doc.name, share: 1 },
					freeze: true,
					freeze_message: __("Preparing Test Request Form…"),
					callback(r) {
						const m = r.message || {};
						const url = m.url || m.share_url || "";
						frappe.msgprint({
							title: __("Test Request Form (TRF)"),
							message: `<p>${__(
								"Share this link so the customer can fill the TRF. Case handlers can also open and fill the same form."
							)}</p>
							<p><a href="${frappe.utils.escape_html(url)}" target="_blank">${frappe.utils.escape_html(
								url
							)}</a></p>
							<p><a href="/app/ic-test-request-form/${encodeURIComponent(
								m.name
							)}">${__("Open TRF (staff fill / PDF)")}</a></p>`,
							indicator: "green",
						});
					},
				});
			}, __("TRF"));
			frm.add_custom_button(__("Open TRF"), () => {
				frappe.call({
					method: "instacertify.trf.api.create_or_get_trf",
					args: { testing_request: frm.doc.name, share: 0 },
					freeze: true,
					callback(r) {
						frappe.set_route("Form", "IC Test Request Form", r.message.name);
					},
				});
			}, __("TRF"));
			frm.add_custom_button(__("Edit TRF"), () => {
				frappe.call({
					method: "instacertify.trf.api.create_or_get_trf",
					args: { testing_request: frm.doc.name, share: 0 },
					freeze: true,
					callback(r) {
						const name = (r.message || {}).name;
						if (!name) return;
						const locked = [
							"Submitted by Customer",
							"Under Review",
							"PDF Generated",
							"Completed",
						].includes((r.message || {}).status || "");
						const open = () => frappe.set_route("Form", "IC Test Request Form", name);
						if (locked) {
							frappe.call({
								method: "instacertify.trf.api.reopen_trf_for_edit",
								args: { name },
								freeze: true,
								callback() {
									frappe.show_alert({
										message: __("TRF reopened for edit"),
										indicator: "green",
									});
									open();
								},
							});
						} else {
							open();
						}
					},
				});
			}, __("TRF"));
			frm.add_custom_button(__("Print QR Labels"), () => {
				frappe.call({
					method: "instacertify.testing.events.get_testing_request_sample_labels",
					args: { testing_request: frm.doc.name },
					freeze: true,
					freeze_message: __("Preparing sample QR labels…"),
					callback(r) {
						if (
							window.instacertify &&
							typeof instacertify.show_testing_request_sample_qr_dialog === "function"
						) {
							instacertify.show_testing_request_sample_qr_dialog(r.message || {});
						} else {
							frappe.msgprint({
								title: __("QR labels"),
								message: __(
									"QR helper did not load. Hard-refresh the page (Ctrl+Shift+R), then try again."
								),
								indicator: "orange",
							});
						}
					},
				});
			});
			frm.add_custom_button(__("Create / Sync Samples"), () => {
				instacertify.ensure_testing_request_samples(frm, { force_sync: 1 });
			}, __("Samples"));
			frm.add_custom_button(__("Print Sample QR Labels"), () => {
				frappe.call({
					method: "instacertify.testing.events.get_testing_request_sample_labels",
					args: { testing_request: frm.doc.name },
					freeze: true,
					freeze_message: __("Preparing sample QR labels…"),
					callback(r) {
						instacertify.show_testing_request_sample_qr_dialog(r.message || {});
					},
				});
			}, __("Samples"));
			frm.add_custom_button(__("Open Sample List"), () => {
				frappe.set_route("List", "IC Sample Tracking", {
					testing_request: frm.doc.name,
				});
			}, __("Samples"));
			instacertify.render_testing_request_samples(frm);
		}
		instacertify.ensure_form_save_button(frm);
	},
	number_of_samples(frm) {
		if (frm.is_new() || frm._ic_skip_lab_picker) return;
		instacertify.ensure_testing_request_samples(frm);
	},
	status(frm) {
		frm.dirty();
		instacertify.ensure_form_save_button(frm);
	},
	priority(frm) {
		frm.dirty();
		instacertify.ensure_form_save_button(frm);
	},
	project(frm) {
		frm.dirty();
		instacertify.ensure_form_save_button(frm);
	},
	assigned_person(frm) {
		frm.dirty();
		instacertify.ensure_form_save_button(frm);
	},
	ic_assignees_add(frm) {
		frm.dirty();
		instacertify.ensure_form_save_button(frm);
	},
	ic_assignees_remove(frm) {
		frm.dirty();
		instacertify.ensure_form_save_button(frm);
	},
	test_report(frm) {
		frm.dirty();
		instacertify.ensure_form_save_button(frm);
	},
	test_name(frm) {
		if (frm._ic_skip_lab_picker) return;
		frm.set_value("lab_offer", "");
		instacertify.load_testing_request_standards_for_test(frm);
		instacertify._schedule_lab_offers_picker(frm);
	},
	applicable_standard(frm) {
		if (frm._ic_skip_lab_picker) return;
		frm.set_value("lab_offer", "");
		instacertify.load_testing_request_tests_for_standard(frm);
		instacertify._schedule_lab_offers_picker(frm);
	},
	lab_offer(frm) {
		if (frm._ic_skip_lab_picker) return;
		if (frm._ic_applying_lab_offer) return;
		instacertify.apply_testing_request_lab_offer(frm);
	},
	laboratory(frm) {
		if (frm._ic_skip_lab_picker) return;
		frm.set_value("lab_test_scope", "");
		frm.set_value("lab_scope_row", "");
		frm.set_value("suggested_selling_price", 0);
		if (frm.fields_dict.library_buying_price) {
			frm.set_value("library_buying_price", 0);
		}
		instacertify.load_testing_request_scope_options(frm);
		frm.dirty();
		instacertify.ensure_form_save_button(frm);
	},
	lab_test_scope(frm) {
		if (frm._ic_skip_lab_picker) return;
		if (!frm.doc.laboratory || !frm.doc.lab_test_scope) return;
		frappe.call({
			method: "instacertify.laboratory.api.get_lab_test_scope_details",
			args: {
				laboratory: frm.doc.laboratory,
				scope_key: frm.doc.lab_test_scope,
				scope_row: frm.doc.lab_scope_row,
			},
			callback(r) {
				const s = r.message;
				if (!s) return;
				frm._ic_skip_lab_picker = true;
				Promise.resolve()
					.then(() => frm.set_value("lab_scope_row", s.name))
					.then(() => frm.set_value("test_name", s.test_name))
					.then(() =>
						s.applicable_standard
							? frm.set_value("applicable_standard", s.applicable_standard)
							: null
					)
					.then(() => frm.set_value("suggested_selling_price", s.selling_price))
					.then(() =>
						frm.fields_dict.library_buying_price
							? frm.set_value("library_buying_price", s.purchase_price)
							: null
					)
					.then(() =>
						s.currency && frm.fields_dict.price_currency
							? frm.set_value("price_currency", s.currency)
							: null
					)
					.then(() => {
						if (s.label && frm.doc.lab_test_scope !== s.label) {
							return frm.set_value("lab_test_scope", s.label);
						}
					})
					.finally(() => {
						frm._ic_skip_lab_picker = false;
						frm.dirty();
						instacertify.ensure_form_save_button(frm);
					});
			},
		});
	},
});

instacertify._schedule_lab_offers_picker = function (frm) {
	if (frm._ic_skip_lab_picker) return;
	clearTimeout(frm._ic_lab_picker_timer);
	frm._ic_lab_picker_timer = setTimeout(() => {
		instacertify.load_testing_request_lab_offers(frm, { open_picker: true });
	}, 120);
};
instacertify._ic_is_other = function (v) {
	return String(v || "").trim().toLowerCase() === "other";
};

instacertify._set_autocomplete_list = function (frm, fieldname, values) {
	frm.set_df_property(fieldname, "options", (values || []).join("\n"));
	const ctrl = frm.fields_dict[fieldname];
	if (ctrl && ctrl.set_data) {
		ctrl.set_data(values);
	} else if (ctrl && ctrl.awesomplete) {
		ctrl.awesomplete.list = values;
	}
};

instacertify.load_testing_request_library_options = function (frm) {
	frappe.call({
		method: "instacertify.laboratory.api.get_test_name_options",
		args: {
			applicable_standard: frm.doc.applicable_standard || "",
		},
		callback(r) {
			const values = (r.message || []).map((o) => o.value || o);
			instacertify._set_autocomplete_list(frm, "test_name", values);
		},
	});
	frappe.call({
		method: "instacertify.laboratory.api.get_standard_options",
		args: {
			test_name: frm.doc.test_name || "",
		},
		callback(r) {
			const values = (r.message || []).map((o) => o.value || o);
			instacertify._set_autocomplete_list(frm, "applicable_standard", values);
		},
	});
};

instacertify.load_testing_request_standards_for_test = function (frm) {
	const test = frm.doc.test_name || "";
	frappe.call({
		method: "instacertify.laboratory.api.get_standards_for_test",
		args: { test_name: test },
		callback(r) {
			const rows = r.message || [];
			const values = rows.map((o) => o.value || o);
			instacertify._set_autocomplete_list(frm, "applicable_standard", values);
			// Auto-pick when exactly one real standard
			const real = values.filter((v) => !instacertify._ic_is_other(v));
			if (real.length === 1 && !frm.doc.applicable_standard) {
				frm.set_value("applicable_standard", real[0]);
			} else if (
				frm.doc.applicable_standard &&
				!instacertify._ic_is_other(frm.doc.applicable_standard) &&
				values.length &&
				!values.includes(frm.doc.applicable_standard)
			) {
				// Current standard no longer related — clear so user re-picks
				frm.set_value("applicable_standard", "");
			}
			// Hint labs that have each standard
			const tips = rows
				.filter((o) => !instacertify._ic_is_other(o.value) && o.lab_names)
				.slice(0, 6)
				.map((o) => `${o.value}: ${o.lab_names}`);
			if (frm.fields_dict.applicable_standard) {
				frm.set_df_property(
					"applicable_standard",
					"description",
					tips.length
						? __("Related to this test — labs: {0}. Pick Other if not listed.", [tips.join(" · ")])
						: __("Standards related to the selected Test Name — includes Other")
				);
			}
		},
	});
};

instacertify.load_testing_request_tests_for_standard = function (frm) {
	const std = frm.doc.applicable_standard || "";
	if (!std || instacertify._ic_is_other(std)) return;
	frappe.call({
		method: "instacertify.laboratory.api.get_test_name_options",
		args: { applicable_standard: std },
		callback(r) {
			const values = (r.message || []).map((o) => o.value || o);
			instacertify._set_autocomplete_list(frm, "test_name", values);
		},
	});
};

instacertify.bind_testing_request_library_pickers = function (frm) {
	// Form change handlers already open the picker (debounced). Only bind
	// focus/compare on lab_offer — avoid triple-firing awesomplete + change.
	const offer = frm.fields_dict.lab_offer;
	if (offer && offer.$input && !offer._ic_lab_bound) {
		offer._ic_lab_bound = true;
		offer.$input.on("focus.ic_lab", () => {
			if (frm.doc.applicable_standard || frm.doc.test_name) {
				instacertify.load_testing_request_lab_offers(frm);
			}
		});
		offer.$wrapper.find(".control-label").css("cursor", "pointer");
		offer.$wrapper.on("click.ic_lab_compare", ".control-label, .help-box", () => {
			if (frm.doc.applicable_standard || frm.doc.test_name) {
				instacertify.load_testing_request_lab_offers(frm, { open_picker: true });
			} else {
				frappe.show_alert({
					message: __("Pick a Test or Applicable Standard first"),
					indicator: "orange",
				});
			}
		});
	}
};

instacertify.load_testing_request_lab_offers = function (frm, opts) {
	opts = opts || {};
	if (!frm.doc.applicable_standard && !frm.doc.test_name) {
		frm.set_df_property("lab_offer", "options", "");
		return;
	}
	frappe.call({
		method: "instacertify.laboratory.api.get_labs_for_standard",
		args: {
			applicable_standard: frm.doc.applicable_standard || "",
			test_name: frm.doc.test_name || "",
		},
		callback(r) {
			const offers = r.message || [];
			frm._ic_lab_offers = offers;
			frm.set_df_property("lab_offer", "options", offers.map((o) => o.value).join("\n"));
			if (opts.open_picker && offers.length) {
				instacertify.open_testing_request_lab_picker(frm, offers);
			} else if (opts.open_picker && !offers.length) {
				frappe.show_alert({
					message: __(
						"No Active labs list this test/standard yet. Check the Laboratory Library."
					),
					indicator: "orange",
				});
			}
		},
	});
};

instacertify.open_testing_request_lab_picker = function (frm, offers) {
	if (frm._ic_lab_picker_dialog) {
		try {
			frm._ic_lab_picker_dialog.hide();
		} catch (e) {
			/* ignore */
		}
	}
	const rows_html = offers
		.map((o, idx) => {
			const buy = format_currency(o.purchase_price || 0, o.currency || "INR");
			const sell = format_currency(o.selling_price || 0, o.currency || "INR");
			return `<tr data-idx="${idx}" class="ic-lab-offer-row" style="cursor:pointer">
				<td><b>${frappe.utils.escape_html(o.laboratory_name || "")}</b></td>
				<td>${frappe.utils.escape_html(o.location || "—")}</td>
				<td>${frappe.utils.escape_html(o.test_name || "")}</td>
				<td>${frappe.utils.escape_html(o.applicable_standard || "—")}</td>
				<td style="text-align:right;font-weight:700;color:#EA661E">${frappe.utils.escape_html(buy)}</td>
				<td style="text-align:right">${frappe.utils.escape_html(sell)}</td>
			</tr>`;
		})
		.join("");
	const d = new frappe.ui.Dialog({
		title: __("Choose lab — compare buying rates"),
		size: "extra-large",
		fields: [
			{
				fieldtype: "HTML",
				options: `<div class="text-muted" style="margin-bottom:8px">
					${__("Suggested labs that have this test / standard in the library. One test can appear under multiple standards and labs — pick by buying rate:")}
				</div>
				<table class="table table-bordered table-hover" style="margin:0">
					<thead><tr>
						<th>${__("Laboratory")}</th><th>${__("Location")}</th>
						<th>${__("Test")}</th><th>${__("Standard")}</th>
						<th style="text-align:right">${__("Buying")}</th>
						<th style="text-align:right">${__("Selling")}</th>
					</tr></thead>
					<tbody>${rows_html}</tbody>
				</table>`,
			},
		],
	});
	frm._ic_lab_picker_dialog = d;
	d.show();
	// Bind after show (same pattern as quote picker) so rows are in the DOM
	d.$wrapper.off("click.ic_lab_pick").on("click.ic_lab_pick", ".ic-lab-offer-row", function () {
		const offer = offers[cint($(this).attr("data-idx"))];
		if (!offer) return;
		d.hide();
		instacertify.apply_testing_request_lab_offer(frm, offer);
	});
};

instacertify.apply_testing_request_lab_offer = function (frm, offer) {
	const apply = (s) => {
		if (!s) return;
		frm._ic_skip_lab_picker = true;
		frm._ic_applying_lab_offer = true;
		const done = () => {
			frm._ic_skip_lab_picker = false;
			frm._ic_applying_lab_offer = false;
			frm.dirty();
			instacertify.ensure_form_save_button(frm);
		};
		Promise.resolve()
			.then(() => frm.set_value("lab_offer", s.value || frm.doc.lab_offer || ""))
			.then(() => frm.set_value("laboratory", s.laboratory))
			.then(() => frm.set_value("lab_scope_row", s.scope_row))
			.then(() => (s.test_name ? frm.set_value("test_name", s.test_name) : null))
			.then(() =>
				s.applicable_standard ? frm.set_value("applicable_standard", s.applicable_standard) : null
			)
			.then(() =>
				s.currency && frm.fields_dict.price_currency
					? frm.set_value("price_currency", s.currency)
					: null
			)
			.then(() => frm.set_value("suggested_selling_price", s.selling_price))
			.then(() =>
				frm.fields_dict.library_buying_price
					? frm.set_value("library_buying_price", s.purchase_price)
					: null
			)
			.then(() => (s.scope_label ? frm.set_value("lab_test_scope", s.scope_label) : null))
			.then(() => {
				instacertify.load_testing_request_scope_options(frm);
				frappe.show_alert({
					message: __(
						"Selected {0} — buying {1}. Click Save to keep changes.",
						[
							s.laboratory_name || s.laboratory,
							format_currency(s.purchase_price || 0, s.currency || "INR"),
						]
					),
					indicator: "green",
				});
			})
			.finally(done);
	};
	if (offer) {
		apply(offer);
		return;
	}
	if (!frm.doc.lab_offer) return;
	frappe.call({
		method: "instacertify.laboratory.api.get_lab_offer_details",
		args: {
			lab_offer: frm.doc.lab_offer,
			applicable_standard: frm.doc.applicable_standard,
			test_name: frm.doc.test_name,
			laboratory: frm.doc.laboratory,
			scope_row: frm.doc.lab_scope_row,
		},
		callback(r) {
			apply(r.message);
		},
	});
};

instacertify.load_testing_request_scope_options = function (frm) {
	if (!frm.doc.laboratory) {
		frm.set_df_property("lab_test_scope", "options", "");
		return;
	}
	frappe.call({
		method: "instacertify.laboratory.api.get_lab_test_scope_options",
		args: { laboratory: frm.doc.laboratory },
		callback(r) {
			const opt_str = (r.message || []).map((o) => o.value).join("\n");
			frm.set_df_property("lab_test_scope", "options", opt_str);
		},
	});
};

instacertify.ensure_testing_request_samples = function (frm, opts) {
	opts = opts || {};
	if (!frm.doc.name || frm.is_new()) return;
	frappe.call({
		method: "instacertify.testing.events.ensure_samples_for_testing_request",
		args: {
			testing_request: frm.doc.name,
			force_sync: opts.force_sync ? 1 : 0,
		},
		freeze: true,
		freeze_message: __("Linking samples…"),
		callback(r) {
			const m = r.message || {};
			const created = (m.created || []).length;
			if (created) {
				frappe.show_alert({
					message: __("Created {0} sample tracking record(s)", [created]),
					indicator: "green",
				});
			}
			instacertify.render_testing_request_samples(frm, m.samples);
		},
	});
};

instacertify._sample_custody_color = function (loc) {
	const colors = {
		"With Customer": "#1976d2",
		"In Transit to Office": "#ef6c00",
		"At Instacertify Office": "#2e7d32",
		"In Transit to Lab": "#ef6c00",
		"At Laboratory": "#6a1b9a",
		"At Instacertify Warehouse": "#00838f",
		"At Instacertify Storage": "#00838f",
		"In Transit to Client": "#ef6c00",
		"Returned to Client": "#1565c0",
		Discarded: "#c62828",
	};
	return colors[loc] || "#546e7a";
};

instacertify.render_testing_request_samples = function (frm, samples) {
	const wrap = frm.fields_dict.sample_tracking_html;
	if (!wrap) return;

	const paint = (rows) => {
		rows = rows || [];
		if (!rows.length) {
			wrap.$wrapper.html(`
				<div class="ic-tr-samples ic-tr-samples--empty">
					<div class="ic-tr-samples-head">
						<div class="ic-tr-samples-title">${__("Sample Tracking")}</div>
						<p class="ic-tr-samples-sub">
							${__("No samples linked yet. Samples are created from Number of Samples using Product / Test / Laboratory from this request.")}
						</p>
					</div>
					<button type="button" class="btn btn-sm btn-primary ic-tr-ensure-samples">${__("Create Samples")}</button>
				</div>
			`);
			wrap.$wrapper.find(".ic-tr-ensure-samples").on("click", () => {
				instacertify.ensure_testing_request_samples(frm, { force_sync: 1 });
			});
			return;
		}
		const rows_html = rows
			.map((s) => {
				const loc = s.sample_location || s.status || "—";
				const color = instacertify._sample_custody_color(loc);
				const lab = s.laboratory_name || s.laboratory || "—";
				const city = s.laboratory_city
					? `<div class="ic-tr-samples-muted">${frappe.utils.escape_html(s.laboratory_city)}</div>`
					: "";
				return `<tr class="ic-tr-samples-row" data-name="${frappe.utils.escape_html(s.name)}">
					<td class="ic-tr-col-track">
						<a class="ic-tr-track-link" href="/app/ic-sample-tracking/${encodeURIComponent(s.name)}">
							${frappe.utils.escape_html(s.tracking_number || s.name)}
						</a>
					</td>
					<td class="ic-tr-col-desc">${frappe.utils.escape_html(s.sample_description || "—")}</td>
					<td class="ic-tr-col-loc">
						<span class="ic-tr-loc-badge" style="--ic-loc:${color};">${frappe.utils.escape_html(loc)}</span>
					</td>
					<td class="ic-tr-col-lab">${frappe.utils.escape_html(lab)}${city}</td>
					<td class="ic-tr-col-status">${frappe.utils.escape_html(s.status || "")}</td>
					<td class="ic-tr-col-act">
						<button type="button" class="btn btn-xs btn-default ic-open-sample" data-name="${frappe.utils.escape_html(s.name)}">${__("Open")}</button>
					</td>
				</tr>`;
			})
			.join("");
		wrap.$wrapper.html(`
			<div class="ic-tr-samples">
				<div class="ic-tr-samples-head">
					<div>
						<div class="ic-tr-samples-title">${__("Sample Tracking")}
							<span class="ic-tr-samples-count">${rows.length}</span>
						</div>
						<p class="ic-tr-samples-sub">
							${__("Where each sample is now — at lab, Instacertify warehouse, or returned to the client. Update location on the sample form after testing.")}
						</p>
					</div>
					<button type="button" class="btn btn-xs btn-default ic-tr-ensure-samples">${__("Sync from Lab / Count")}</button>
				</div>
				<div class="ic-tr-samples-table-wrap">
					<table class="ic-tr-samples-table">
						<thead>
							<tr>
								<th class="ic-tr-col-track">${__("Tracking #")}</th>
								<th class="ic-tr-col-desc">${__("Description")}</th>
								<th class="ic-tr-col-loc">${__("Location")}</th>
								<th class="ic-tr-col-lab">${__("Laboratory")}</th>
								<th class="ic-tr-col-status">${__("Status")}</th>
								<th class="ic-tr-col-act"></th>
							</tr>
						</thead>
						<tbody>${rows_html}</tbody>
					</table>
				</div>
			</div>
		`);
		wrap.$wrapper.find(".ic-tr-ensure-samples").on("click", () => {
			instacertify.ensure_testing_request_samples(frm, { force_sync: 1 });
		});
		wrap.$wrapper.find(".ic-open-sample, .ic-tr-samples-row").on("click", function (e) {
			if ($(e.target).closest("a, button").length && !$(e.target).closest(".ic-open-sample").length) {
				return;
			}
			const name = $(this).data("name") || $(this).closest("tr").data("name");
			if (name) frappe.set_route("Form", "IC Sample Tracking", name);
		});
	};

	if (samples) {
		paint(samples);
		return;
	}
	frappe.call({
		method: "instacertify.testing.events.get_samples_for_testing_request",
		args: { testing_request: frm.doc.name },
		callback(r) {
			paint(r.message || []);
		},
	});
};

instacertify.render_project_testing_panel = function (frm) {
	if (!frm.doc.name || frm.is_new()) return;
	frappe.call({
		method: "instacertify.testing.events.get_linked_testing_overview",
		args: { project: frm.doc.name },
		callback(r) {
			const d = r.message || {};
			const tests = d.testing_requests || [];
			const samples = d.samples || [];
			const counts = d.custody_counts || {};
			const custody_bits = Object.keys(counts)
				.map(
					(k) =>
						`<span style="margin-right:8px;"><b>${frappe.utils.escape_html(k)}</b>: ${counts[k]}</span>`
				)
				.join("");
			const test_rows = tests
				.slice(0, 8)
				.map((t) => {
					return `<tr>
						<td><a href="/app/ic-testing-request/${encodeURIComponent(t.name)}">${frappe.utils.escape_html(
							t.name
						)}</a></td>
						<td>${frappe.utils.escape_html(t.status || "")}</td>
						<td>${frappe.utils.escape_html(t.product || t.test_name || "—")}</td>
						<td>${frappe.utils.escape_html(t.laboratory_name || t.laboratory || "—")}</td>
					</tr>`;
				})
				.join("");
			const sample_rows = samples
				.slice(0, 10)
				.map((s) => {
					const loc = s.sample_location || "—";
					const color = instacertify._sample_custody_color(loc);
					return `<tr>
						<td><a href="/app/ic-sample-tracking/${encodeURIComponent(s.name)}">${frappe.utils.escape_html(
							s.tracking_number || s.name
						)}</a></td>
						<td><span style="color:${color};font-weight:600">${frappe.utils.escape_html(loc)}</span></td>
						<td>${frappe.utils.escape_html(s.laboratory_name || s.laboratory || "—")}</td>
						<td>${
							s.testing_request
								? `<a href="/app/ic-testing-request/${encodeURIComponent(s.testing_request)}">${frappe.utils.escape_html(
										s.testing_request
								  )}</a>`
								: "—"
						}</td>
					</tr>`;
				})
				.join("");

			const html = `
				<div class="ic-project-testing form-dashboard-section" style="margin:12px 0;padding:12px;border:1px solid #d7e6ef;border-radius:10px;background:#F5F9FD;">
					<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:4px;">
						<div style="font-weight:650;color:#064E72;">${__("Testing & Sample Custody")}</div>
						<button type="button" class="btn btn-xs btn-primary ic-open-testing-samples">${__("Open Testing & Samples")}</button>
					</div>
					<div class="text-muted" style="font-size:12px;margin-bottom:8px;">
						${__("Generate requests from lab pricing, then update where each sample is — lab, warehouse, or back with the client.")}
					</div>
					<div style="font-size:12px;margin-bottom:10px;">${custody_bits || `<span class="text-muted">${__("No samples yet")}</span>`}</div>
					<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
						<div>
							<div style="font-weight:600;margin-bottom:4px;">${__("Testing Requests")} (${tests.length})</div>
							${
								test_rows
									? `<table class="table table-bordered table-condensed" style="background:#fff;margin:0"><thead><tr>
										<th>${__("Request")}</th><th>${__("Status")}</th><th>${__("Product / Test")}</th><th>${__("Lab")}</th>
									</tr></thead><tbody>${test_rows}</tbody></table>`
									: `<div class="text-muted">${__("No testing requests on this project")}</div>`
							}
						</div>
						<div>
							<div style="font-weight:600;margin-bottom:4px;">${__("Samples")} (${samples.length})</div>
							${
								sample_rows
									? `<table class="table table-bordered table-condensed" style="background:#fff;margin:0"><thead><tr>
										<th>${__("Tracking")}</th><th>${__("Location")}</th><th>${__("Lab")}</th><th>${__("TR")}</th>
									</tr></thead><tbody>${sample_rows}</tbody></table>`
									: `<div class="text-muted">${__("No samples on this project")}</div>`
							}
						</div>
					</div>
				</div>
			`;
			// Prefer progress HTML area; else inject above form layout
			let $panel;
			if (frm.fields_dict.ic_progress_html && frm.fields_dict.ic_progress_html.$wrapper) {
				const $host = frm.fields_dict.ic_progress_html.$wrapper;
				$host.find(".ic-project-testing").remove();
				$host.append(html);
				$panel = $host.find(".ic-project-testing");
			} else if (frm.layout && frm.layout.wrapper) {
				const $body = $(frm.layout.wrapper).find(".form-layout").first();
				$body.find(".ic-project-testing").remove();
				$body.prepend(html);
				$panel = $body.find(".ic-project-testing");
			}
			if ($panel && $panel.length) {
				$panel.find(".ic-open-testing-samples").on("click", () => {
					frappe.route_options = {
						customer: frm.doc.customer,
						project: frm.doc.name,
					};
					frappe.set_route("testing-samples");
				});
			}
		},
	});
};

instacertify.render_doc_request_command_bar = function (frm) {
	if (!frm || !frm.wrapper || frm.is_new()) return;
	const $target = $(frm.wrapper).find(".form-layout").first();
	if (!$target.length) return;
	$target.find(".ic-docreq-cmd-wrap").remove();

	const items = frm.doc.items || [];
	const total = items.length;
	const uploaded = items.filter((r) => r.uploaded_file || ["Uploaded", "Approved", "Under Review"].includes(r.status)).length;
	const approved = items.filter((r) => r.status === "Approved").length;
	const pct = total ? Math.round((uploaded / total) * 100) : 0;
	const shareUrl =
		frm.doc.share_url ||
		(frm.doc.share_token ? `${window.location.origin}/ic-documents/${frm.doc.share_token}` : "");

	const reviewItems = items.filter(
		(r) => r.name && (r.uploaded_file || ["Uploaded", "Under Review", "Replacement Requested"].includes(r.status))
	);
	const reviewRows = reviewItems
		.map((r) => {
			const isApproved = r.status === "Approved";
			return `<div class="ic-docreq-rev-row" data-item="${frappe.utils.escape_html(r.name)}">
				<div class="ic-docreq-rev-info">
					<span class="ic-docreq-rev-name">${frappe.utils.escape_html(r.document_name || "")}</span>
					${ic_status_pill(r.status || "Pending")}
					${
						r.uploaded_file
							? `<a class="ic-docreq-file-link" href="${frappe.utils.escape_html(
									r.uploaded_file
							  )}" target="_blank" rel="noopener">${__("View File")}</a>`
							: ""
					}
				</div>
				<div class="ic-docreq-rev-btns">
					${
						!isApproved
							? `<button type="button" class="btn btn-xs btn-primary ic-dr-approve" data-item="${frappe.utils.escape_html(
									r.name
							  )}">${__("Approve")}</button>`
							: ""
					}
					<button type="button" class="btn btn-xs btn-default ic-dr-reject" data-item="${frappe.utils.escape_html(
						r.name
					)}">${__("Reject")}</button>
					${
						r.uploaded_file
							? `<button type="button" class="btn btn-xs btn-default ic-dr-clear" data-item="${frappe.utils.escape_html(
									r.name
							  )}">${__("Clear")}</button>`
							: ""
					}
				</div>
			</div>`;
		})
		.join("");

	const waText = shareUrl
		? encodeURIComponent(
				`Hello, please upload the requested documents using this secure Instacertify link (${
					frm.doc.title || frm.doc.name
				}):\n${shareUrl}`
		  )
		: "";

	const $bar = $(`
		<div class="ic-docreq-cmd-wrap">
			<div class="ic-docreq-cmd-bar">
				<div class="ic-docreq-cmd-left">
					<div class="ic-docreq-cmd-meta">
						${ic_status_pill(frm.doc.status || "Draft")}
						<span class="ic-docreq-progress-txt">${__("{0}/{1} uploaded · {2} approved", [
							uploaded,
							total,
							approved,
						])}</span>
						${
							frm.doc.checklist_template
								? `<span class="ic-docreq-tmpl-tag">${frappe.utils.escape_html(
										frm.doc.checklist_template
								  )}</span>`
								: ""
						}
					</div>
					<div class="ic-docreq-progress"><span style="width:${pct}%"></span></div>
				</div>
				<div class="ic-docreq-cmd-actions">
					${
						shareUrl
							? `<button type="button" class="btn btn-primary btn-sm ic-dr-copy-link">${__(
									"Copy Link"
							  )}</button>
							   <a class="btn btn-default btn-sm" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener">${__(
									"WhatsApp"
							  )}</a>
							   <a class="btn btn-default btn-sm" href="${frappe.utils.escape_html(
									shareUrl
							  )}" target="_blank" rel="noopener">${__("Open Portal")}</a>`
							: `<button type="button" class="btn btn-primary btn-sm ic-dr-send">${__(
									"Generate & Share Link"
							  )}</button>`
					}
					<button type="button" class="btn btn-default btn-sm ic-dr-push">${__(
						"Sync to Customer Drive"
					)}</button>
				</div>
			</div>
			${
				reviewRows
					? `<div class="ic-docreq-rev-panel">
						<div class="ic-docreq-rev-title">${__("Uploaded Documents Review ({0})", [
							reviewItems.length,
						])}</div>
						${reviewRows}
					</div>`
					: ""
			}
		</div>
	`);

	$bar.find(".ic-dr-copy-link").on("click", () => {
		if (!shareUrl) return;
		if (navigator.clipboard && navigator.clipboard.writeText) {
			navigator.clipboard.writeText(shareUrl).then(() => {
				frappe.show_alert({ message: __("Customer link copied"), indicator: "green" });
			});
		} else if (frappe.utils.copy_to_clipboard) {
			frappe.utils.copy_to_clipboard(shareUrl);
		}
	});
	$bar.find(".ic-dr-send").on("click", () => {
		if (!frm.doc.customer) {
			frappe.msgprint({
				title: __("Customer required"),
				indicator: "orange",
				message: __("Select a Customer before generating the collection link."),
			});
			return;
		}
		const go = () => {
			frappe.call({
				method: "instacertify.documents.api.share_document_request",
				args: { document_request: frm.doc.name },
				freeze: true,
				callback(r) {
					const m = Object.assign({ document_request: frm.doc.name }, r.message || {});
					instacertify.show_document_share_dialog(m, frm.doc.title || frm.doc.name);
					frm.reload_doc();
				},
			});
		};
		if (frm.is_dirty()) frm.save().then(go);
		else go();
	});
	$bar.find(".ic-dr-push").on("click", () => {
		if (!frm.doc.customer) {
			frappe.msgprint(__("Map this sheet to a Customer first."));
			return;
		}
		frappe.call({
			method: "instacertify.documents.api.push_document_request_to_customer",
			args: { document_request: frm.doc.name },
			freeze: true,
			callback() {
				frappe.show_alert({
					message: __("Synced to Customer Data Drive"),
					indicator: "green",
				});
			},
		});
	});
	$bar.find(".ic-dr-approve").on("click", function () {
		const item = $(this).attr("data-item");
		frappe.call({
			method: "instacertify.documents.api.review_document_item",
			args: { document_request: frm.doc.name, item_name: item, action: "approve" },
			freeze: true,
			callback() {
				frappe.show_alert({ message: __("Document approved"), indicator: "green" });
				frm.reload_doc();
			},
		});
	});
	$bar.find(".ic-dr-reject").on("click", function () {
		const item = $(this).attr("data-item");
		frappe.prompt(
			[{ fieldname: "remarks", fieldtype: "Small Text", label: __("Review Remarks"), reqd: 1 }],
			(v) => {
				frappe.call({
					method: "instacertify.documents.api.review_document_item",
					args: {
						document_request: frm.doc.name,
						item_name: item,
						action: "reject",
						remarks: v.remarks,
					},
					freeze: true,
					callback() {
						frappe.show_alert({ message: __("Marked for revision"), indicator: "orange" });
						frm.reload_doc();
					},
				});
			},
			__("Reject / Request Replacement"),
			__("Submit")
		);
	});
	$bar.find(".ic-dr-clear").on("click", function () {
		const item = $(this).attr("data-item");
		frappe.confirm(__("Delete this customer upload so they can upload a new file?"), () => {
			frappe.call({
				method: "instacertify.documents.api.clear_document_item",
				args: { document_request: frm.doc.name, item_name: item },
				freeze: true,
				callback() {
					frappe.show_alert({ message: __("Upload cleared"), indicator: "orange" });
					frm.reload_doc();
				},
			});
		});
	});

	$target.prepend($bar);
};

frappe.ui.form.on("IC Document Request", {
	refresh(frm) {
		frm._ic_actions_save_added = false;
		instacertify.ensure_form_save_button(frm);
		frm.add_custom_button(__("Open Library"), () => {
			frappe.set_route("document-collection-library");
		});
		if (!frm.is_new()) {
			instacertify.render_doc_request_command_bar(frm);

			frm.add_custom_button(__("Send / Share Link"), () => {
				if (!frm.doc.customer) {
					frappe.msgprint({
						title: __("Customer required"),
						indicator: "orange",
						message: __("Map this sheet to a Customer before sharing."),
					});
					return;
				}
				const go = () => {
					frappe.call({
						method: "instacertify.documents.api.share_document_request",
						args: { document_request: frm.doc.name },
						freeze: true,
						callback(r) {
							const m = Object.assign({ document_request: frm.doc.name }, r.message || {});
							instacertify.show_document_share_dialog(m, frm.doc.title || frm.doc.name);
							frm.reload_doc();
						},
					});
				};
				if (frm.is_dirty()) frm.save().then(go);
				else go();
			}, __("Actions"));

			frm.add_custom_button(__("Save as Template"), () => {
				frappe.prompt(
					[
						{
							fieldname: "template_name",
							fieldtype: "Data",
							label: __("Template Name"),
							reqd: 1,
						},
						{
							fieldname: "service_name",
							fieldtype: "Data",
							label: __("Service"),
						},
						{
							fieldname: "category",
							fieldtype: "Select",
							label: __("Category"),
							options: "General\nBIS / CRS\nTEC\nWPC\nEPR\nLMPC\nBEE\nTesting\nInternational\nRenewal\nCustom",
							default: "Custom",
						},
					],
					(v) => {
						frappe.call({
							method: "instacertify.documents.api.save_document_request_as_template",
							args: {
								document_request: frm.doc.name,
								template_name: v.template_name,
								service_name: v.service_name,
								category: v.category,
							},
							freeze: true,
							callback(r) {
								const t = r.message && r.message.template;
								frappe.show_alert({
									message: __("Saved to Document Collection Library"),
									indicator: "green",
								});
								if (t) {
									frappe.set_route("Form", "IC Document Checklist Template", t);
								}
							},
						});
					},
					__("Save collection sheet as template"),
					__("Save")
				);
			}, __("Actions"));

			frm.add_custom_button(__("Push to Customer Data Drive"), () => {
				if (!frm.doc.customer) {
					frappe.msgprint(__("Map this sheet to a Customer first."));
					return;
				}
				frappe.call({
					method: "instacertify.documents.api.push_document_request_to_customer",
					args: { document_request: frm.doc.name },
					freeze: true,
					callback() {
						frappe.show_alert({
							message: __("Collected data mapped to Customer Data Drive"),
							indicator: "green",
						});
						frappe.set_route("Form", "Customer", frm.doc.customer);
					},
				});
			}, __("Actions"));

			if (frm.doc.customer) {
				frm.add_custom_button(__("Open Customer"), () => {
					frappe.set_route("Form", "Customer", frm.doc.customer);
				}, __("Links"));
			}
		}
	},
	checklist_template(frm) {
		if (!frm.doc.checklist_template) return;
		const apply = () => {
			frappe.call({
				method: "instacertify.documents.api.apply_checklist_template",
				args: { document_request: frm.doc.name, template: frm.doc.checklist_template },
				freeze: true,
				freeze_message: __("Applying template…"),
				callback() {
					frm.reload_doc();
					frappe.show_alert({
						message: __("Template applied — upload rows and fill fields are ready"),
						indicator: "green",
					});
				},
			});
		};
		if (frm.is_new()) {
			frm.save().then(apply);
			return;
		}
		apply();
	},
});

frappe.ui.form.on("IC Sample Dispatch Collection", {
	refresh(frm) {
		if (frm.is_new()) return;
		frm.add_custom_button(__("Generate / Share Customer Link"), () => {
			frappe.call({
				method: "instacertify.sample_dispatch.api.share_sample_dispatch_collection",
				args: { name: frm.doc.name },
				freeze: true,
				callback(r) {
					const url = r.message && r.message.url;
					frappe.msgprint({
						title: __("Sample Dispatch Data Collection — customer link"),
						message: `<p>${__("Share this link with the customer to collect courier, AWB, POD, and sample details:")}</p>
							<p><a href="${frappe.utils.escape_html(url)}" target="_blank" rel="noopener">${frappe.utils.escape_html(url)}</a></p>`,
						indicator: "green",
					});
					if (url && navigator.clipboard) {
						navigator.clipboard.writeText(url).catch(() => {});
					}
					frm.reload_doc();
				},
			});
		}, __("Actions"));
	},
});

frappe.ui.form.on("IC Laboratory", {
	refresh(frm) {
		frm._ic_actions_save_added = false;
		instacertify.ensure_form_save_button(frm);
		if (frm.is_new()) {
			frm.set_intro(
				__(
					"Laboratory Library — fill Laboratory Name, Contact Person, Designation, Phone, Accreditation Scope, and upload Scope Sheet / CSV. Add each accredited test with buying & selling prices in the scope table."
				),
				"blue"
			);
		} else {
			frm.set_intro(
				__(
					"All fields below stay editable: contact, designation, phone, accreditation scope, and the pricing table. Use Library → Upload / Import CSV anytime."
				),
				"blue"
			);
		}
		// Ensure master + attach + contact fields stay editable (never locked after upload)
		[
			"laboratory_name",
			"status",
			"location",
			"city",
			"state",
			"country",
			"address",
			"contact_person",
			"contact_designation",
			"email",
			"phone",
			"website",
			"accreditation_details",
			"accreditation_scope",
			"scope_sheet",
			"accreditation_certificate",
			"accreditation_scope_pdf",
			"remarks",
			"test_scopes",
			"supplier",
		].forEach((f) => {
			if (frm.fields_dict[f]) {
				frm.set_df_property(f, "read_only", 0);
				frm.set_df_property(f, "hidden", 0);
			}
		});
		frm.add_custom_button(__("Upload Lab / Scope"), () => {
			const strip = (v) =>
				$("<div>")
					.html(v || "")
					.text()
					.trim();
			instacertify.open_laboratory_upload({
				laboratory_name: frm.doc.laboratory_name,
				location: frm.doc.location,
				city: frm.doc.city,
				address: frm.doc.address,
				status: frm.doc.status,
				accreditation_scope: strip(frm.doc.accreditation_scope),
				accreditation_details: strip(frm.doc.accreditation_details),
				contact_person: frm.doc.contact_person,
				contact_designation: frm.doc.contact_designation,
				email: frm.doc.email,
				phone: frm.doc.phone,
				website: frm.doc.website,
				on_done(name) {
					if (name === frm.doc.name) frm.reload_doc();
					else frappe.set_route("Form", "IC Laboratory", name);
				},
			});
		}, __("Library"));
		// Primary, visible bulk upload (Excel/CSV) — not buried in a submenu
		frm.add_custom_button(__("Bulk Upload Scope (Excel/CSV)"), () => {
			if (frm.is_new()) {
				frappe.msgprint(__("Save the Laboratory first, then bulk-upload scope rows."));
				return;
			}
			instacertify.open_lab_scope_bulk_upload({
				laboratory: frm.doc.name,
				laboratory_name: frm.doc.laboratory_name,
				on_done() {
					frm.reload_doc();
				},
			});
		});
		if (!frm.is_new()) {
			frm.add_custom_button(__("Import Scope CSV / Excel"), () => {
				instacertify.open_lab_scope_csv_import(frm);
			}, __("Library"));
		}
		instacertify.render_lab_scope_bulk_bar(frm);
		frm.add_custom_button(__("New Testing Quotation"), () => {
			frappe.new_doc("Quotation", {
				ic_quotation_type: "Testing",
				quotation_to: "Customer",
			});
		}, __("Actions"));
		if (!frm.is_new()) {
			frm.add_custom_button(__("Link / Create Supplier"), () => {
				frappe.call({
					method: "instacertify.accounting.consulting_billing.ensure_supplier_for_laboratory",
					args: { laboratory: frm.doc.name },
					freeze: true,
					callback(r) {
						frappe.show_alert({
							message: r.message.created
								? __("Supplier {0} created and linked", [r.message.supplier])
								: __("Supplier {0} linked", [r.message.supplier]),
							indicator: "green",
						});
						frm.reload_doc();
					},
				});
			}, __("Billing"));
			frm.add_custom_button(__("Buy Lab Service (Purchase Invoice)"), () => {
				frappe.prompt(
					[
						{
							fieldname: "amount",
							label: __("Amount"),
							fieldtype: "Currency",
							reqd: 1,
						},
						{
							fieldname: "description",
							label: __("Description"),
							fieldtype: "Small Text",
						},
					],
					(values) => {
						frappe.call({
							method: "instacertify.accounting.consulting_billing.create_lab_purchase_invoice",
							args: {
								laboratory: frm.doc.name,
								amount: values.amount,
								description: values.description,
							},
							freeze: true,
							callback(r) {
								frappe.set_route("Form", "Purchase Invoice", r.message.name);
							},
						});
					},
					__("Buy laboratory service"),
					__("Create Purchase Invoice")
				);
			}, __("Billing"));
		}
	},
});

frappe.ui.form.on("IC Laboratory Test Scope", {
	purchase_price(frm, cdt, cdn) {
		const row = locals[cdt][cdn];
		frappe.model.set_value(
			cdt,
			cdn,
			"margin",
			(flt(row.selling_price) || 0) - (flt(row.purchase_price) || 0)
		);
	},
	selling_price(frm, cdt, cdn) {
		const row = locals[cdt][cdn];
		frappe.model.set_value(
			cdt,
			cdn,
			"margin",
			(flt(row.selling_price) || 0) - (flt(row.purchase_price) || 0)
		);
	},
});

// --- Indian GST billing currency: India → INR, other country → USD (overridable) ---
instacertify.apply_billing_currency = function (frm, customer, opts) {
	opts = opts || {};
	if (!customer) return;
	if (frm.doc.ic_currency_manual && !opts.force) return;

	frappe.call({
		method: "instacertify.accounting.billing.get_billing_defaults",
		args: { customer },
		callback(r) {
			const d = r.message || {};
			if (!d.currency) return;
			const currencyField = opts.currency_field || "currency";
			if (!frm.doc.ic_currency_manual && frm.doc[currencyField] !== d.currency) {
				instacertify._auto_setting_currency = true;
				frm.set_value(currencyField, d.currency).then(() => {
					instacertify._auto_setting_currency = false;
				});
				frappe.show_alert({
					message: d.is_export
						? __("Overseas customer — currency set to USD.")
						: __("India customer — currency set to {0}.", [d.currency]),
					indicator: "blue",
				});
			}
			if (opts.on_defaults) opts.on_defaults(d);
		},
	});
};

/** Suggest INR/USD from a Lead's country when quoting a lead. */
instacertify.apply_lead_billing_currency = function (frm, lead) {
	if (!lead || (frm.doc.ic_currency_manual && !frm.is_new())) return;
	frappe.db.get_value("Lead", lead, "country", (v) => {
		const country = (v && v.country) || "India";
		const currency = country === "India" || !country ? "INR" : "USD";
		if (frm.doc.currency === currency) {
			instacertify.render_customer_currency_banner(frm);
			return;
		}
		if (frm.doc.ic_currency_manual && frm.doc.currency) {
			instacertify.render_customer_currency_banner(frm);
			return;
		}
		instacertify._auto_setting_currency = true;
		frm.set_value("currency", currency).then(() => {
			instacertify._auto_setting_currency = false;
			instacertify.render_customer_currency_banner(frm);
			frappe.show_alert({
				message:
					currency === "USD"
						? __("Overseas lead — primary currency set to USD. Change anytime.")
						: __("India lead — primary currency set to INR. Change anytime."),
				indicator: "blue",
			});
		});
	});
};

/** Visible Change Currency action for Quotation / Invoice / Testing finance screens. */
instacertify.add_change_currency_button = function (frm, opts) {
	opts = opts || {};
	const field = opts.fieldname || "currency";
	if (!frm.fields_dict[field] && !opts.force_button) return;
	if (frm.doc.docstatus === 1 && !opts.allow_submitted) return;
	const label = opts.label || __("Change Primary Currency");
	frm.add_custom_button(label, () => instacertify.open_change_currency(frm, opts), __("Finance"));
};

instacertify.open_change_currency = function (frm, opts) {
	opts = opts || {};
	const field = opts.fieldname || "currency";
	const current = (frm.doc[field] || opts.default || "INR").toString();
	const quick = ["INR", "USD", "EUR", "AED", "GBP"];

	const d = new frappe.ui.Dialog({
		title: __("Change Primary Currency"),
		fields: [
			{
				fieldtype: "HTML",
				options: `<p class="text-muted" style="margin:0 0 8px;">${__(
					"Current primary currency"
				)}: <b>${frappe.utils.escape_html(current)}</b>. ${__(
					"Sets the primary / default currency for this quotation and new lines. Existing Test Lines and Commercials keep their own Currency unless blank. Amounts stay the same numbers."
				)}</p>`,
			},
			{
				fieldname: "quick",
				fieldtype: "Select",
				label: __("Quick pick"),
				options: "\n" + quick.join("\n"),
				default: quick.includes(current) ? current : "",
			},
			{
				fieldname: "currency",
				fieldtype: "Link",
				options: "Currency",
				label: __("Currency"),
				reqd: 1,
				default: current,
			},
		],
		primary_action_label: __("Apply"),
		primary_action(values) {
			const cur = (values.currency || values.quick || "").trim();
			if (!cur) {
				frappe.msgprint(__("Select a currency"));
				return;
			}
			d.hide();
			instacertify.apply_manual_currency(frm, cur, { fieldname: field });
		},
	});
	d.fields_dict.quick.$input.on("change", function () {
		const v = d.get_value("quick");
		if (v) d.set_value("currency", v);
	});
	d.show();
};

instacertify.apply_manual_currency = function (frm, currency, opts) {
	opts = opts || {};
	const field = opts.fieldname || "currency";
	if (!currency) return;
	const done = () => {
		instacertify.sync_quote_cost_currency(frm);
		instacertify.render_customer_currency_banner(frm);
		frm.refresh_field(field);
		if (frm.fields_dict.ic_cost_items) {
			instacertify.refresh_grid_soft(frm, "ic_cost_items", [
				"currency",
				"amount",
				"total_amount",
				"charges_display",
				"qty",
			]);
		}
		if (frm.fields_dict.ic_test_items) {
			instacertify.refresh_grid_soft(frm, "ic_test_items", [
				"currency",
				"testing_charges",
				"suggested_selling_price",
				"per_unit_charges",
			]);
		}
		if (frm.fields_dict.conversion_rate) frm.refresh_field("conversion_rate");
		frappe.show_alert({
			message: __("Currency set to {0}", [currency]),
			indicator: "green",
		});
		if (typeof opts.on_done === "function") opts.on_done(currency);
	};
	const set_manual = () => {
		if (frm.fields_dict.ic_currency_manual && !cint(frm.doc.ic_currency_manual)) {
			return frm.set_value("ic_currency_manual", 1);
		}
		return Promise.resolve();
	};
	instacertify._auto_setting_currency = true;
	Promise.resolve()
		.then(() => set_manual())
		.then(() => frm.set_value(field, currency))
		.then(() => {
			instacertify._auto_setting_currency = false;
			// Refresh ERPNext conversion / totals when present
			if (field === "currency" && frm.fields_dict.conversion_rate) {
				try {
					frm.trigger("currency");
				} catch (e) {
					/* ignore */
				}
			}
			done();
		})
		.catch(() => {
			instacertify._auto_setting_currency = false;
			done();
		});
};

instacertify.INDIAN_STATES = [
	"Andaman and Nicobar Islands",
	"Andhra Pradesh",
	"Arunachal Pradesh",
	"Assam",
	"Bihar",
	"Chandigarh",
	"Chhattisgarh",
	"Dadra and Nagar Haveli and Daman and Diu",
	"Delhi",
	"Goa",
	"Gujarat",
	"Haryana",
	"Himachal Pradesh",
	"Jammu and Kashmir",
	"Jharkhand",
	"Karnataka",
	"Kerala",
	"Ladakh",
	"Lakshadweep Islands",
	"Madhya Pradesh",
	"Maharashtra",
	"Manipur",
	"Meghalaya",
	"Mizoram",
	"Nagaland",
	"Odisha",
	"Other Territory",
	"Puducherry",
	"Punjab",
	"Rajasthan",
	"Sikkim",
	"Tamil Nadu",
	"Telangana",
	"Tripura",
	"Uttar Pradesh",
	"Uttarakhand",
	"West Bengal",
];

instacertify.state_picker_options = function (current) {
	const names = instacertify.INDIAN_STATES.slice();
	const value = (current || "").trim();
	if (value && names.indexOf(value) < 0) names.unshift(value);
	return "\n" + names.join("\n");
};

instacertify.apply_state_picker = function (frm, fieldname, countryField) {
	const field = frm.fields_dict && frm.fields_dict[fieldname];
	if (!field || !field.$wrapper) return;
	const country = ((frm.doc[countryField] || "") + "").trim();
	const india = !country || country === "India";
	const wrapper = field.$wrapper.get(0);
	let select = wrapper.querySelector("select.ic-state-select");
	const input = field.$input && field.$input.get(0);
	if (!india) {
		if (select) select.hidden = true;
		if (input) input.hidden = false;
		return;
	}
	if (!select) {
		select = document.createElement("select");
		select.className = "form-control ic-state-select";
		select.addEventListener("change", () => {
			frm.set_value(fieldname, select.value || "");
		});
		if (input && input.parentNode) input.parentNode.appendChild(select);
		else wrapper.querySelector(".control-input")?.appendChild(select);
	}
	select.hidden = false;
	if (input) input.hidden = true;
	const current = (frm.doc[fieldname] || "").trim();
	const names = instacertify.INDIAN_STATES.slice();
	if (current && names.indexOf(current) < 0) names.unshift(current);
	const signature = names.join("\n") + "|" + current;
	if (select.dataset.signature !== signature) {
		select.innerHTML = "";
		const blank = document.createElement("option");
		blank.value = "";
		blank.textContent = __("Select state");
		select.appendChild(blank);
		names.forEach((name) => {
			const opt = document.createElement("option");
			opt.value = name;
			opt.textContent = name;
			select.appendChild(opt);
		});
		select.value = current;
		select.dataset.signature = signature;
	}
};

instacertify.install_customer_state_dropdown = function () {
	const Base = frappe.ui.form.CustomerQuickEntryForm;
	if (!Base || Base.prototype.__ic_state_dropdown) return;
	if (window.india_compliance && !india_compliance.__ic_state_wrapped) {
		const original = india_compliance.set_state_options;
		india_compliance.set_state_options = function (frm) {
			const state_field = frm.get_field && frm.get_field("state");
			const country_field = frm.get_field && frm.get_field("country");
			const country = (country_field && country_field.value) || "";
			if (state_field && state_field.df && state_field.df.fieldtype === "Select") {
				return;
			}
			if ((!country || country === "India") && state_field && state_field.set_data) {
				state_field.set_data(frappe.boot.india_state_options || instacertify.INDIAN_STATES);
				return;
			}
			if (original) return original.call(india_compliance, frm);
		};
		india_compliance.__ic_state_wrapped = true;
	}
	class ICCustomerQuickEntry extends Base {
		get_address_fields() {
			const fields = super.get_address_fields ? super.get_address_fields() : [];
			const stateIndex = fields.findIndex((field) => field.fieldname === "state");
			if (stateIndex >= 0) {
				fields[stateIndex].label = __("State");
				fields[stateIndex].fieldtype = "Select";
				fields[stateIndex].options = instacertify.state_picker_options("");
				fields[stateIndex].ignore_validation = true;
				fields[stateIndex].depends_on = "eval:!doc.country || doc.country=='India'";
				fields[stateIndex].mandatory_depends_on =
					"eval:(!doc.country || doc.country=='India') && (doc.city || doc.address_line1)";
				fields.splice(stateIndex + 1, 0, {
					label: __("State / Province"),
					fieldname: "state_other",
					fieldtype: "Data",
					depends_on: "eval:doc.country && doc.country!='India'",
				});
			}
			const country = fields.find((field) => field.fieldname === "country");
			if (country && !country.default) country.default = "India";
			return fields;
		}
		update_doc() {
			const doc = this.dialog && this.dialog.doc;
			if (doc) {
				if (doc.country && doc.country !== "India") doc.state = doc.state_other || "";
				delete doc.state_other;
				if ((!doc.country || doc.country === "India") && doc.state) doc.ic_state = doc.state;
			}
			return super.update_doc ? super.update_doc() : doc;
		}
	}
	ICCustomerQuickEntry.prototype.__ic_state_dropdown = true;
	frappe.ui.form.CustomerQuickEntryForm = ICCustomerQuickEntry;
};

frappe.ui.form.on("Address", {
	refresh(frm) {
		instacertify.apply_state_picker(frm, "state", "country");
	},
	country(frm) {
		instacertify.apply_state_picker(frm, "state", "country");
	},
});

frappe.ui.form.on("Customer", {
	setup(frm) {
		frm.set_query("ic_country", () => ({
			query: "instacertify.crm.dashboard.search_country_india_first",
		}));
	},
	refresh(frm) {
		[
			"ic_section_country",
			"ic_country",
			"ic_column_country",
			"ic_primary_currency",
			"ic_currency_manual",
		].forEach((fn) => {
			if (frm.fields_dict[fn]) frm.set_df_property(fn, "hidden", 0);
		});
		if (frm.fields_dict.ic_section_country) {
			frm.set_df_property("ic_section_country", "label", __("Country & Currency"));
		}
		if (frm.fields_dict.ic_country) {
			frm.set_df_property("ic_country", "label", __("Country"));
			frm.set_df_property(
				"ic_country",
				"description",
				__("Select the customer country. India is listed first.")
			);
		}
		if (frm.fields_dict.ic_primary_currency) {
			frm.set_df_property("ic_primary_currency", "label", __("Preferred Currency"));
		}
		if (frm.is_new() && !frm.doc.ic_country) {
			frm.set_value("ic_country", "India");
		}
		instacertify.apply_state_picker(frm, "ic_state", "ic_country");
		if (frm.fields_dict.ic_state) {
			const setDf = instacertify.set_df_if_changed || ((f, fn, p, v) => f.set_df_property(fn, p, v));
			setDf(frm, "ic_state", "label", __("State"));
			setDf(frm, "ic_state", "description", __("Choose the state from the list."));
		}
	},
	ic_country(frm) {
		instacertify.apply_state_picker(frm, "ic_state", "ic_country");
		if (!frm.doc.ic_country) return;
		const isIndia = frm.doc.ic_country === "India";
		const currency = isIndia ? "INR" : "USD";
		if (frm.doc.ic_currency_manual) {
			if (frm.doc.default_currency && frm.doc.default_currency !== currency) {
				frappe.show_alert({
					message: __("Suggested currency for {0} is {1}. {2} was left unchanged.", [
						frm.doc.ic_country,
						currency,
						frm.doc.default_currency,
					]),
					indicator: "blue",
				});
			}
			return;
		}
		instacertify._auto_setting_currency = true;
		frm.set_value("default_currency", currency);
		frm.set_value("ic_primary_currency", currency).then(() => {
			instacertify._auto_setting_currency = false;
		});
		if (frm.doc.gst_category !== undefined) {
			if (!isIndia) {
				frm.set_value("gst_category", "Overseas");
			} else if (frm.doc.gst_category === "Overseas") {
				frm.set_value(
					"gst_category",
					frm.doc.gstin || frm.doc.ic_gst_number ? "Registered Regular" : "Unregistered"
				);
			}
		}
		frappe.show_alert({
			message: isIndia
				? __("Country India — default billing currency INR (GST as per Indian rules).")
				: __(
						"Country outside India — default billing currency USD. You can change to INR or another currency."
					),
			indicator: "blue",
		});
	},
	default_currency(frm) {
		if (instacertify._auto_setting_currency) return;
		if (frm.doc.default_currency) {
			frm.set_value("ic_currency_manual", 1);
			if (frm.doc.ic_primary_currency !== frm.doc.default_currency) {
				frm.set_value("ic_primary_currency", frm.doc.default_currency);
			}
		}
	},
	ic_primary_currency(frm) {
		if (instacertify._auto_setting_currency) return;
		if (frm.doc.ic_primary_currency && frm.doc.default_currency !== frm.doc.ic_primary_currency) {
			frm.set_value("default_currency", frm.doc.ic_primary_currency);
		}
		if (frm.doc.ic_primary_currency) {
			frm.set_value("ic_currency_manual", 1);
		}
	},
	ic_gst_number(frm) {
		if (frm.doc.ic_gst_number && frm.fields_dict.gstin) {
			frm.set_value("gstin", (frm.doc.ic_gst_number || "").toUpperCase());
		}
	},
	gstin(frm) {
		if (frm.doc.gstin && frm.fields_dict.ic_gst_number) {
			frm.set_value("ic_gst_number", (frm.doc.gstin || "").toUpperCase());
		}
	},
});

frappe.ui.form.on("Quotation", {
	party_name(frm) {
		if (!frm.doc.party_name) {
			instacertify.render_customer_currency_banner(frm);
			return;
		}
		if (frm.doc.quotation_to === "Lead") {
			instacertify.apply_lead_billing_currency(frm, frm.doc.party_name);
			instacertify.render_customer_currency_banner(frm);
			return;
		}
		if (frm.doc.quotation_to !== "Customer") {
			instacertify.render_customer_currency_banner(frm);
			return;
		}
		// ERPNext also writes the customer's saved currency a moment later.
		// Keep this window open so that write is not treated as a hand edit,
		// then set USD for an overseas customer (INR for India).
		frm._ic_party_currency = true;
		if (frm.doc.ic_currency_manual) frm.doc.ic_currency_manual = 0;
		const apply = () => instacertify.apply_billing_currency(frm, frm.doc.party_name);
		apply();
		setTimeout(apply, 600);
		setTimeout(() => {
			frm._ic_party_currency = false;
		}, 1200);
		instacertify.render_customer_currency_banner(frm);
	},
	currency(frm) {
		if (!frm.doc.currency) {
			instacertify.render_customer_currency_banner(frm);
			return;
		}
		if (
			!instacertify._auto_setting_currency &&
			!frm._ic_party_currency &&
			!frm.doc.ic_currency_manual
		) {
			frm.set_value("ic_currency_manual", 1);
		}
		instacertify.sync_quote_cost_currency(frm);
		instacertify.render_customer_currency_banner(frm);
		frm.refresh_field("currency");
		if (typeof instacertify.refresh_quotation_cost_totals === "function") {
			instacertify.refresh_quotation_cost_totals(frm);
		}
	},
	taxes_and_charges(frm) {
		if (instacertify._auto_setting_currency) return;
		if (frm.doc.taxes_and_charges && !frm.doc.ic_tax_manual) {
			frm.set_value("ic_tax_manual", 1);
		}
	},
	ic_show_about(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
	ic_show_applicable_standards(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
	ic_show_process(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
	ic_show_validity(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
	ic_show_sample_required(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
	ic_show_documents_required(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
	ic_show_timelines(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
	ic_show_deliverables(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
	ic_show_commercials(frm) {
		instacertify.apply_quotation_section_visibility(frm);
		instacertify.toggle_quotation_sections(frm);
	},
	ic_show_total(frm) {
		instacertify.apply_quotation_section_visibility(frm);
		instacertify.toggle_quotation_sections(frm);
	},
	ic_show_payment_terms(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
	ic_show_banking(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
	ic_show_cancellation(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
	ic_show_force_majeure(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
	ic_show_confidentiality(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
	ic_show_terms(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
	ic_show_sample_handling(frm) {
		instacertify.apply_quotation_section_visibility(frm);
	},
});

/** Keep blank cost/test line currency defaulted to primary; allow multi-currency overrides. */
/** Customer name + primary currency — line items may use other currencies. */
instacertify.render_customer_currency_banner = function (frm) {
	const wrap =
		frm.fields_dict.ic_customer_currency_banner &&
		frm.fields_dict.ic_customer_currency_banner.$wrapper;
	if (!wrap || !wrap.length) return;
	const party = frm.doc.customer_name || frm.doc.party_name || __("Select customer");
	const cur = frm.doc.currency || "INR";
	const symbol =
		cur === "INR" ? "₹" : cur === "USD" ? "$" : cur === "EUR" ? "€" : cur === "GBP" ? "£" : cur;
	const mixed = instacertify.quote_has_mixed_currencies(frm);
	const canChange = frm.doc.docstatus !== 1;
	const wf = frm.doc.ic_workflow_status || "Draft";
	const byCur = frm._ic_totals_by_currency || {};
	const curKeys = Object.keys(byCur).filter((k) => flt(byCur[k]) > 0);
	let totalText = "";
	if (curKeys.length > 1) {
		totalText = curKeys.map((c) => format_currency(byCur[c], c)).join(" + ");
	} else if (curKeys.length === 1) {
		totalText = format_currency(byCur[curKeys[0]], curKeys[0]);
	} else {
		const fallbackAmt = flt(frm.doc.ic_total_quoted_value || frm.doc.grand_total || 0);
		totalText = format_currency(fallbackAmt, cur);
	}
	const isSaved = !frm.is_new();
	const sig = `${party}|${cur}|${mixed ? 1 : 0}|${canChange ? 1 : 0}|${wf}|${totalText}|${isSaved ? 1 : 0}`;
	if (wrap.data("ic-banner-sig") === sig) return;
	wrap.data("ic-banner-sig", sig);

	wrap.html(`
		<div class="ic-quote-cmd-bar">
			<div class="ic-quote-cmd-metrics">
				<div class="ic-quote-cmd-item">
					<span class="ic-quote-cmd-label">${__("Customer")}</span>
					<span class="ic-quote-cmd-val">${frappe.utils.escape_html(party)}</span>
				</div>
				<div class="ic-quote-cmd-item">
					<span class="ic-quote-cmd-label">${__("Primary Currency")}</span>
					<span class="ic-quote-cmd-val ic-quote-num">
						${frappe.utils.escape_html(symbol)} ${frappe.utils.escape_html(cur)}
						${canChange ? `<button type="button" class="ic-quote-inline-link ic-change-primary-currency">${__("Change")}</button>` : ""}
					</span>
				</div>
				<div class="ic-quote-cmd-item">
					<span class="ic-quote-cmd-label">${__("Quoted Total")}${mixed ? ` (${__("Multi-currency")})` : ""}</span>
					<span class="ic-quote-cmd-val ic-quote-total-val ic-quote-num">${frappe.utils.escape_html(totalText)}</span>
				</div>
			</div>
			<div class="ic-quote-cmd-actions">
				<button type="button" class="btn btn-default btn-sm ic-qcmd-sections">${__("Sections")}</button>
				${
					isSaved
						? `
							<button type="button" class="btn btn-default btn-sm ic-qcmd-preview">${__("Preview")}</button>
							<button type="button" class="btn btn-default btn-sm ic-qcmd-pdf">${__("PDF")}</button>
							<button type="button" class="btn btn-default btn-sm ic-qcmd-align">${__("Align Team")}</button>
							<button type="button" class="btn btn-default btn-sm ic-qcmd-docs">${__("Ask Docs")}</button>
							${
								wf === "Accepted"
									? `<button type="button" class="btn btn-primary btn-sm ic-qcmd-kickoff">${__("Start Delivery & Docs")}</button>`
									: `<button type="button" class="btn btn-default btn-sm ic-qcmd-kickoff is-accept">${__("Customer Accepted")}</button>
									   <button type="button" class="btn btn-primary btn-sm ic-qcmd-share">${__("Share Link")}</button>`
							}
						`
						: ""
				}
			</div>
		</div>
	`);
	wrap.find(".ic-change-primary-currency").off("click.icCur").on("click.icCur", () => {
		instacertify.open_change_currency(frm, { fieldname: "currency" });
	});
	wrap.find(".ic-qcmd-sections").off("click.icSec").on("click.icSec", () => {
		instacertify.open_arrange_quotation_sections_dialog(frm);
	});
	wrap.find(".ic-qcmd-preview").off("click.icPrev").on("click.icPrev", () => {
		instacertify.view_quotation_portal_action(frm);
	});
	wrap.find(".ic-qcmd-pdf").off("click.icPdf").on("click.icPdf", () => {
		instacertify.download_quotation_pdf_action(frm);
	});
	wrap.find(".ic-qcmd-share").off("click.icShare").on("click.icShare", () => {
		instacertify.share_quotation_with_customer_action(frm);
	});
	wrap.find(".ic-qcmd-align").off("click.icAlign").on("click.icAlign", () => {
		instacertify.open_align_team_dialog("Quotation", frm.doc.name, { frm });
	});
	wrap.find(".ic-qcmd-docs").off("click.icDocs").on("click.icDocs", () => {
		instacertify.open_record_document_request_dialog("Quotation", frm.doc.name, { frm });
	});
	wrap.find(".ic-qcmd-kickoff").off("click.icKickoff").on("click.icKickoff", () => {
		instacertify.open_quote_accepted_kickoff_dialog(frm);
	});
	instacertify.set_df_if_changed(
		frm,
		"currency",
		"description",
		__("Primary currency for this quotation — change anytime while creating or editing.")
	);
};

instacertify.quote_has_mixed_currencies = function (frm) {
	if (!frm || !frm.doc) return false;
	const seen = {};
	const add = (c) => {
		const cur = (c || frm.doc.currency || "INR").trim() || "INR";
		seen[cur] = 1;
	};
	(frm.doc.ic_test_items || []).forEach((r) => add(r.currency));
	(frm.doc.ic_cost_items || []).forEach((r) => add(r.currency));
	return Object.keys(seen).length > 1;
};

/** Section headers without serial numbers (print PDF also unnumbered). */
instacertify.renumber_quotation_section_headers = function (frm) {
	const t = frm.doc.ic_quotation_type;
	const isTesting = ["Testing", "Multiple Products / Multiple Services"].includes(t);
	const isConsulting = ["Consulting", "Renewal", "Service", "Other", "Multiple Products / Multiple Services"].includes(t);
	const map = isTesting
		? [
				["ic_section_type", "Quotation Setup — Type & Template"],
				["ic_section_identity", "Quote Identity & Status"],
				["ic_section_testing", "Testing Details"],
				["ic_section_test_lines", "Test Lines — Laboratory, Scope & Charges"],
				["ic_section_costing", "Commercials / Other Charges"],
				["ic_section_cost_totals", "Final Costing (Testing + Commercials)"],
				["ic_section_policies", "Payment, Cancellation & Confidentiality"],
				["ic_section_terms", "Terms & Force Majeure"],
		  ]
		: isConsulting
			? [
					["ic_section_type", "Quotation Setup — Type & Template"],
					["ic_section_identity", "Quote Identity & Status"],
					["ic_section_service", "Consulting / Service Basics"],
					["ic_section_about", "About / Narrative"],
					["ic_section_docs_timeline", "Documents & Timeline"],
					["ic_section_scope", "Scope & Deliverables"],
					["ic_section_test_lines", "Test Lines — Laboratory, Scope & Charges"],
					["ic_section_costing", "Cost Breakdown / Commercials"],
					["ic_section_cost_totals", "Final Costing (Test Lines + Commercials)"],
					["ic_section_policies", "Payment, Cancellation & Confidentiality"],
					["ic_section_terms", "Terms & Force Majeure"],
			  ]
			: [
					["ic_section_type", "Quotation Setup — Type & Template"],
					["ic_section_identity", "Quote Identity & Status"],
					["ic_section_costing", "Cost Breakdown / Commercials"],
					["ic_section_cost_totals", "Final Costing"],
					["ic_section_policies", "Payment, Cancellation & Confidentiality"],
					["ic_section_terms", "Terms & Force Majeure"],
			  ];
	map.forEach(([field, label]) => {
		if (frm.fields_dict[field]) frm.set_df_property(field, "label", __(label));
	});
};

instacertify.sync_quote_cost_currency = function (frm) {
	if (!frm || !frm.doc) return;
	const cur = frm.doc.currency || "INR";
	const default_blank = (rows) => {
		(rows || []).forEach((row) => {
			if (!(row.currency || "").trim()) {
				frappe.model.set_value(row.doctype, row.name, "currency", cur);
			}
		});
	};
	default_blank(frm.doc.ic_cost_items);
	default_blank(frm.doc.ic_test_items);
	(frm.doc.ic_cost_items || []).forEach((row) => {
		const qty = cint(row.qty) || 1;
		if (!cint(row.qty)) {
			frappe.model.set_value(row.doctype, row.name, "qty", 1);
		}
		const total = flt(row.amount) * qty;
		if (flt(row.total_amount) !== total) {
			frappe.model.set_value(row.doctype, row.name, "total_amount", total);
		}
	});
	const costGrid = frm.fields_dict.ic_cost_items && frm.fields_dict.ic_cost_items.grid;
	if (costGrid) {
		costGrid.update_docfield_property("amount", "read_only", 0);
		costGrid.update_docfield_property("qty", "read_only", 0);
		costGrid.update_docfield_property("charges_display", "hidden", 0);
		costGrid.update_docfield_property("charges_display", "in_list_view", 1);
		costGrid.update_docfield_property("exclude_from_total", "hidden", 0);
		costGrid.update_docfield_property("exclude_from_total", "in_list_view", 1);
		costGrid.update_docfield_property("line_label", "hidden", 0);
		costGrid.update_docfield_property("line_label", "in_list_view", 1);
		costGrid.update_docfield_property("currency", "hidden", 0);
		costGrid.update_docfield_property("currency", "in_list_view", 1);
		costGrid.update_docfield_property(
			"amount",
			"description",
			__("Numeric unit price (default {0}). Or leave 0 and set Custom Value for text.", [cur])
		);
		costGrid.update_docfield_property(
			"charges_display",
			"description",
			__("Free text on Print: At actuals, Included, TBD, A… Overrides money columns.")
		);
		costGrid.update_docfield_property(
			"exclude_from_total",
			"description",
			__(
				"Tick for optional lines the customer may choose. Quote will not show a Final Costing / Grand Total section."
			)
		);
	}
	const testGrid = frm.fields_dict.ic_test_items && frm.fields_dict.ic_test_items.grid;
	if (testGrid) {
		testGrid.update_docfield_property("currency", "hidden", 0);
		testGrid.update_docfield_property("currency", "in_list_view", 1);
	}
	if (frm.fields_dict.ic_cost_items) {
		frm.set_df_property(
			"ic_cost_items",
			"description",
			__(
				"Fully customisable. Use Unit Price for numbers, or Custom Value for any text (At actuals / Included / letters). Tick Do Not Sum for optional choices — quote will not show a Final Costing / Grand Total section. Line Ref = A, B, C… Currency default {0}.",
				[cur]
			)
		);
	}
	if (frm.fields_dict.ic_test_items) {
		frm.set_df_property(
			"ic_test_items",
			"description",
			__(
				"Lab → Test → Standard fills Unit Price. Edit No. of Samples and Currency per line. Total Price = Unit Price × samples. Purchase Price is internal only."
			)
		);
	}
	// Soft refresh only — full refresh_field rebuilds grids and makes the form jump
	instacertify.refresh_grid_soft(frm, "ic_cost_items", [
		"currency",
		"amount",
		"total_amount",
		"charges_display",
		"qty",
		"exclude_from_total",
		"line_label",
	]);
	if (frm.fields_dict.ic_test_items) {
		instacertify.refresh_grid_soft(frm, "ic_test_items", [
			"currency",
			"testing_charges",
			"suggested_selling_price",
			"per_unit_charges",
			"number_of_samples",
		]);
	}
	instacertify.render_customer_currency_banner(frm);
};
frappe.ui.form.on("Sales Invoice", {
	setup(frm) {
		instacertify.hide_pos_on_sales_invoice(frm);
	},
	refresh(frm) {
		instacertify.hide_pos_on_sales_invoice(frm);
		instacertify.apply_consulting_no_warehouse(frm);
		instacertify.add_change_currency_button(frm, { fieldname: "currency" });
		if (frm.is_new()) {
			const wanted = cint(frm.doc.is_return) ? "INV-RET-.#####" : "INV-.#####";
			if (!frm.doc.naming_series || String(frm.doc.naming_series).indexOf("SINV") >= 0) {
				frm.set_value("naming_series", wanted);
			}
		}
		frm.set_intro(
			__("Consulting billing: sell services to customers as non-stock items — warehouse is not required. Series: INV-00001 … Use Finance → Change Currency anytime."),
			"blue"
		);
		if (!frm.is_new()) {
			instacertify.add_helpdesk_buttons(frm, {
				sales_invoice: frm.doc.name,
				customer: frm.doc.customer,
				project: frm.doc.project,
				channel: "Internal",
				ticket_type: "Billing",
				subject: `Invoice ${frm.doc.name}`,
			});
		}
	},
	customer(frm) {
		if (!frm.doc.customer) return;
		instacertify.apply_billing_currency(frm, frm.doc.customer);
	},
	currency(frm) {
		if (!frm.doc.currency || instacertify._auto_setting_currency) return;
		if (!frm.doc.ic_currency_manual) {
			frm.set_value("ic_currency_manual", 1);
		}
	},
	taxes_and_charges(frm) {
		if (frm.doc.taxes_and_charges && !frm.doc.ic_tax_manual) {
			frm.set_value("ic_tax_manual", 1);
		}
	},
	is_pos(frm) {
		// POS billing is disabled for Instacertify
		if (frm.doc.is_pos) {
			frm.set_value("is_pos", 0);
			frappe.show_alert({
				message: __("POS billing is disabled. Use standard Sales Invoice."),
				indicator: "orange",
			});
		}
	},
	update_stock(frm) {
		if (frm.doc.update_stock) {
			frm.set_value("update_stock", 0);
			frappe.show_alert({
				message: __("Stock update disabled for consulting service billing."),
				indicator: "orange",
			});
		}
	},
});

frappe.ui.form.on("Purchase Invoice", {
	refresh(frm) {
		instacertify.apply_consulting_no_warehouse(frm);
		instacertify.add_change_currency_button(frm, { fieldname: "currency" });
		frm.set_intro(
			__(
				"Buy lab/vendor services or organisational purchases as non-stock. Link Laboratory / Testing Request when buying lab work. Use Asset for company equipment. Finance → Change Currency anytime."
			),
			"blue"
		);
		if (!frm.is_new()) {
			frm.add_custom_button(__("Create Asset"), () => {
				frappe.new_doc("Asset", {
					ic_purchase_invoice: frm.doc.name,
					supplier: frm.doc.supplier,
				});
			}, __("Billing"));
		}
	},
	update_stock(frm) {
		if (frm.doc.update_stock) {
			frm.set_value("update_stock", 0);
			frappe.show_alert({
				message: __("Stock update disabled — consulting purchases do not use warehouse."),
				indicator: "orange",
			});
		}
	},
	ic_laboratory(frm) {
		if (!frm.doc.ic_laboratory || frm.doc.supplier) return;
		frappe.call({
			method: "instacertify.accounting.consulting_billing.ensure_supplier_for_laboratory",
			args: { laboratory: frm.doc.ic_laboratory },
			callback(r) {
				if (r.message && r.message.supplier) {
					frm.set_value("supplier", r.message.supplier);
				}
			},
		});
	},
});

frappe.ui.form.on("Asset", {
	refresh(frm) {
		frm.set_intro(
			__("Organisational assets — purchase via Purchase Invoice, then record the asset here (not warehouse stock)."),
			"blue"
		);
	},
});

instacertify.apply_consulting_no_warehouse = function (frm) {
	if (frm.fields_dict.update_stock) {
		frm.set_df_property("update_stock", "hidden", 1);
		if (frm.doc.update_stock) {
			frm.set_value("update_stock", 0);
		}
	}
	(frm.doc.items || []).forEach((row) => {
		["warehouse", "target_warehouse", "from_warehouse"].forEach((f) => {
			if (row[f]) {
				frappe.model.set_value(row.doctype, row.name, f, null);
			}
		});
	});
};

instacertify.hide_pos_on_sales_invoice = function (frm) {
	["is_pos", "pos_profile"].forEach((f) => {
		if (frm.fields_dict[f]) {
			frm.set_df_property(f, "hidden", 1);
			frm.set_df_property(f, "read_only", 1);
		}
	});
	if (frm.doc.is_pos) {
		frm.set_value("is_pos", 0);
	}
};

// Also inject when workspace page is shown via frappe.pages
$(document).ready(function () {
	instacertify.install_customer_state_dropdown();
	// Prefer full-width desk so square tiles spread across the viewing screen
	instacertify.enable_full_width_desk();

	const tryInject = () => {
		const route = frappe.get_route_str ? frappe.get_route_str() : (frappe.get_route() || []).join("/");
		if (!(route || "").includes("Instacertify")) return;
		if (instacertify.has_home_root()) {
			instacertify.bind_summary_card_clicks(document);
			return;
		}
		const $page = $(".workspace-body, .workspace-sidebar + .layout-main-section, .page-body, .workspace-page").first();
		if ($page.length && !$page.find(".ic-greeting").length) {
			instacertify.render_home_banner($page);
		}
	};
	setTimeout(tryInject, 800);
	setTimeout(tryInject, 2000);
});

// --- New lead: person, company, country, city, source, purpose, colored description ---
instacertify.REMARK_COLORS = [
	{ hex: "#323338", bg: "#ffffff", name: __("Black") },
	{ hex: "#2259a8", bg: "#e8f3ff", name: __("Blue") },
	{ hex: "#037f4c", bg: "#e6f9ef", name: __("Green") },
	{ hex: "#7a4d00", bg: "#fff6de", name: __("Yellow") },
	{ hex: "#c43e0c", bg: "#ffeee8", name: __("Orange") },
	{ hex: "#b3253d", bg: "#fde8ec", name: __("Red") },
	{ hex: "#6b3fa0", bg: "#f4eafb", name: __("Purple") },
];

instacertify.split_remark_color = function (raw) {
	const match = /^#ic:(#[0-9A-Fa-f]{6})\n?([\s\S]*)$/.exec(raw || "");
	if (!match) return { color: "", text: raw || "" };
	return { color: match[1], text: match[2] };
};

instacertify.paint_saved_remark = function (frm) {
	const field = frm.fields_dict && frm.fields_dict.ic_call_remarks;
	if (!field || !field.$input) return;
	const parsed = instacertify.split_remark_color(frm.doc.ic_call_remarks || "");
	const color = (instacertify.REMARK_COLORS || []).find(
		(item) => item.hex.toLowerCase() === (parsed.color || "").toLowerCase()
	);
	if (!parsed.color || !color) {
		field.$input.css({ color: "", background: "", borderColor: "", fontWeight: "" });
		return;
	}
	frm._ic_remark_color = color.hex;
	field.$input.attr("data-tone", color.hex);
	if (String(field.$input.val() || "").indexOf("#ic:") === 0) field.$input.val(parsed.text);
};

instacertify.open_quick_lead = function (opts) {
	opts = opts || {};
	const state = { source: "", service: "", city: "", color: "#323338" };
	const lists = { popular_sources: [], sources: [], popular_services: [], services: [] };
	const d = new frappe.ui.Dialog({
		title: __("New lead"),
		size: "large",
		fields: [
			{ fieldname: "intro", fieldtype: "HTML" },
			{ fieldtype: "Section Break" },
			{
				fieldname: "person_name",
				fieldtype: "Data",
				label: __("Name of the person"),
				reqd: 1,
			},
			{ fieldtype: "Column Break" },
			{
				fieldname: "company_name",
				fieldtype: "Data",
				label: __("Name of Company"),
				description: __("Leave blank when the enquiry only has the person's name."),
			},
			{ fieldtype: "Section Break" },
			{
				fieldname: "country",
				fieldtype: "Link",
				label: __("Country"),
				options: "Country",
				default: "India",
				get_query() {
					return { query: "instacertify.crm.dashboard.search_country_india_first" };
				},
				onchange() {
					paint_city();
				},
			},
			{ fieldtype: "Column Break" },
			{ fieldname: "city_slot", fieldtype: "HTML" },
			{ fieldtype: "Section Break" },
			{ fieldname: "mobile_no", fieldtype: "Data", label: __("Phone") },
			{ fieldtype: "Column Break" },
			{ fieldname: "email_id", fieldtype: "Data", label: __("Email"), options: "Email" },
			{ fieldtype: "Section Break" },
			{ fieldname: "choices", fieldtype: "HTML" },
			{ fieldtype: "Section Break" },
			{ fieldname: "need_box", fieldtype: "HTML" },
		],
		primary_action_label: __("Save lead"),
		primary_action(values) {
			const name = (values.person_name || "").trim();
			if (!name) {
				frappe.msgprint(__("Add the person's name first."));
				return;
			}
			frappe.call({
				method: "instacertify.crm.events.create_quick_lead",
				args: {
					party_name: name,
					company_name: values.company_name || "",
					mobile_no: values.mobile_no || "",
					email_id: values.email_id || "",
					country: values.country || "India",
					city: state.city || "",
					source: state.source || "",
					project_type: state.service || "",
					remarks: (d.fields_dict.need_box.$wrapper.find("textarea").val() || "").trim(),
					remark_color: state.color || "",
				},
				freeze: true,
				freeze_message: __("Saving lead…"),
				callback(r) {
					if (!r.message || !r.message.name) return;
					const finish = () => {
						d.hide();
						frappe.show_alert({
							message: __("Lead {0} saved", [r.message.name]),
							indicator: "green",
						});
						if (opts.on_done) opts.on_done(r.message);
						if (opts.on_saved) opts.on_saved(r.message);
					};
					if (opts.default_stage && opts.default_stage !== "Lead") {
						frappe.call({
							method: "instacertify.crm.kanban.move_lead_stage",
							args: { lead: r.message.name, stage: opts.default_stage },
							callback: finish,
							error: finish,
						});
					} else {
						finish();
					}
				},
			});
		},
	});
	d.$wrapper.addClass("ic-capture-dialog");
	d.show();
	d.set_value("country", "India");
	d.fields_dict.intro.$wrapper.html(
		`<div class="ic-capture-intro"><b>${__("New lead")}</b><span>${__(
			"Person, company, and where they are. Then where they came from and what it is for."
		)}</span></div>`
	);

	function paint_city() {
		const country = (d.get_value("country") || "India").trim();
		const slot = d.fields_dict.city_slot.$wrapper.empty();
		const wrap = document.createElement("div");
		wrap.className = "ic-city-pick";
		const india = country === "India";
		wrap.innerHTML = `<div class="ic-capture-label">${__("City")}</div>`;
		const input = document.createElement("input");
		input.type = "text";
		input.className = "form-control";
		input.value = state.city || "";
		input.placeholder = india ? __("Search a city") : __("City");
		input.setAttribute("autocomplete", "off");
		wrap.appendChild(input);
		const menu = document.createElement("div");
		menu.className = "ic-city-menu";
		menu.hidden = true;
		wrap.appendChild(menu);
		slot.append(wrap);

		if (!india) {
			input.addEventListener("input", () => {
				state.city = input.value.trim();
			});
			return;
		}

		let timer = null;
		function choose(name) {
			state.city = name;
			input.value = name;
			menu.hidden = true;
		}
		function show(rows, typed) {
			menu.innerHTML = "";
			const exact = rows.some((name) => name.toLowerCase() === typed.toLowerCase());
			rows.forEach((name) => {
				const btn = document.createElement("button");
				btn.type = "button";
				btn.className = "ic-city-option";
				btn.textContent = name;
				btn.addEventListener("click", () => choose(name));
				menu.appendChild(btn);
			});
			if (typed && !exact) {
				const add = document.createElement("button");
				add.type = "button";
				add.className = "ic-city-option ic-city-add";
				add.textContent = __("Add {0}", [typed]);
				add.addEventListener("click", () => choose(typed));
				menu.appendChild(add);
			}
			menu.hidden = !menu.childElementCount;
		}
		function search() {
			const typed = input.value.trim();
			state.city = typed;
			frappe.call({
				method: "instacertify.crm.events.search_india_cities",
				args: { txt: typed },
				silent: true,
				callback(r) {
					if (input.value.trim() !== typed) return;
					show(r.message || [], typed);
				},
			});
		}
		input.addEventListener("focus", search);
		input.addEventListener("input", () => {
			clearTimeout(timer);
			timer = setTimeout(search, 180);
		});
		input.addEventListener("keydown", (ev) => {
			if (ev.key === "Escape") menu.hidden = true;
		});
		d.$wrapper.on("click.ic-city", (ev) => {
			if (!wrap.contains(ev.target)) menu.hidden = true;
		});
	}

	function choice_block(host, title, key, all, kind) {
		host.empty();
		const root = document.createElement("div");
		root.className = "ic-choice";
		root.innerHTML = `<div class="ic-capture-label">${title}</div>`;
		const select = document.createElement("select");
		select.className = "form-control ic-choice-select";
		const adder = document.createElement("div");
		adder.className = "ic-choice-adder";
		adder.hidden = true;
		const search = document.createElement("input");
		search.type = "text";
		search.className = "form-control";
		search.placeholder = __("Type the new name");
		const addBtn = document.createElement("button");
		addBtn.type = "button";
		addBtn.className = "ic-choice-add";
		addBtn.textContent = __("Add");
		adder.append(search, addBtn);
		root.append(select, adder);
		host.append(root);
		const ADD = "__add__";

		function fill_select() {
			const current = state[key] || "";
			select.innerHTML = "";
			const blank = document.createElement("option");
			blank.value = "";
			blank.textContent = __("Choose from the list");
			select.appendChild(blank);
			all.forEach((name) => {
				const opt = document.createElement("option");
				opt.value = name;
				opt.textContent = name;
				select.appendChild(opt);
			});
			const add = document.createElement("option");
			add.value = ADD;
			add.textContent = __("Add a new one…");
			select.appendChild(add);
			select.value = all.indexOf(current) >= 0 ? current : "";
		}

		function select_name(name) {
			state[key] = name || "";
			search.value = "";
			adder.hidden = true;
			if (name && all.indexOf(name) < 0) all.push(name);
			fill_select();
		}

		select.addEventListener("change", () => {
			if (select.value === ADD) {
				adder.hidden = false;
				search.focus();
				return;
			}
			select_name(select.value);
		});
		addBtn.addEventListener("click", () => {
			const raw = search.value.trim();
			if (!raw) {
				frappe.show_alert({ message: __("Type the new name, then press Add"), indicator: "orange" });
				search.focus();
				return;
			}
			const existing = all.find((name) => name.toLowerCase() === raw.toLowerCase());
			if (existing) {
				select_name(existing);
				return;
			}
			frappe.call({
				method: "instacertify.crm.events.add_lead_capture_choice",
				args: { kind, label: raw },
				callback(r) {
					if (r.message && r.message.name) {
						select_name(r.message.name);
						frappe.show_alert({ message: __("Added {0}", [r.message.name]), indicator: "green" });
					}
				},
			});
		});
		fill_select();
	}

	function paint_need() {
		const host = d.fields_dict.need_box.$wrapper.empty();
		const root = document.createElement("div");
		root.className = "ic-need";
		root.innerHTML = `<div class="ic-need-head"><div class="ic-capture-label">${__(
			"Description"
		)}</div><div class="ic-need-hint">${__("Pick a color, then write what they need.")}</div></div>`;
		const colors = document.createElement("div");
		colors.className = "ic-need-colors";
		const area = document.createElement("textarea");
		area.className = "form-control ic-need-text";
		area.rows = 2;
		area.placeholder = __("Describe what they need");
		function apply(color) {
			state.color = color.hex;
			area.setAttribute("data-tone", color.hex);
			colors.querySelectorAll("button").forEach((btn) => {
				btn.classList.toggle("is-on", btn.getAttribute("data-hex") === color.hex);
			});
		}
		instacertify.REMARK_COLORS.forEach((color) => {
			const btn = document.createElement("button");
			btn.type = "button";
			btn.className = "ic-need-swatch";
			btn.title = color.name;
			btn.setAttribute("data-hex", color.hex);
			btn.style.background = color.hex;
			btn.addEventListener("click", () => apply(color));
			colors.appendChild(btn);
		});
		root.querySelector(".ic-need-head").appendChild(colors);
		root.appendChild(area);
		host.append(root);
		apply(instacertify.REMARK_COLORS[0]);
	}

	paint_city();
	paint_need();
	frappe.call({
		method: "instacertify.crm.events.get_lead_capture_choices",
		silent: true,
		callback(r) {
			const msg = r.message || {};
			lists.popular_sources = msg.popular_sources || [];
			lists.sources = msg.sources || [];
			lists.popular_services = msg.popular_services || [];
			lists.services = msg.services || [];
			const grid = document.createElement("div");
			grid.className = "ic-choice-grid";
			const sourceHost = document.createElement("div");
			const serviceHost = document.createElement("div");
			grid.append(sourceHost, serviceHost);
			d.fields_dict.choices.$wrapper.empty().append(grid);
			choice_block(
				$(sourceHost),
				__("Lead source"),
				"source",
				lists.sources,
				"source"
			);
			choice_block(
				$(serviceHost),
				__("Inquiry for"),
				"service",
				lists.services,
				"service"
			);
		},
	});
	setTimeout(() => {
		const input = d.get_field("person_name") && d.get_field("person_name").$input;
		if (input && input.length) input.trigger("focus");
	}, 200);
};

/** Separate "add new option" box under Source / Inquiry for on the Lead form. */
instacertify.render_lead_choice_add_box = function (frm, opts) {
	opts = opts || {};
	const field = frm.fields_dict[opts.html_field];
	if (!field || !field.$wrapper) return;
	const wrap = field.$wrapper;
	const kind = opts.kind;
	const linkField = opts.link_field;
	const title = opts.title || __("Add new option");
	const placeholder = opts.placeholder || __("Type a new name");
	const current = frm.doc[linkField] || "";

	wrap.html(`
		<div class="ic-lead-add-box" data-kind="${frappe.utils.escape_html(kind)}">
			<div class="ic-lead-add-box-title">${frappe.utils.escape_html(title)}</div>
			<div class="ic-lead-add-box-row">
				<input type="text" class="form-control ic-lead-add-input" placeholder="${frappe.utils.escape_html(
					placeholder
				)}" autocomplete="off" />
				<button type="button" class="btn btn-primary btn-sm ic-lead-add-btn">${__("Add")}</button>
			</div>
			<div class="ic-lead-add-box-hint text-muted">
				${
					current
						? __("Selected: {0}", [frappe.utils.escape_html(current)])
						: __("Choose from the dropdown above, or add a new option here.")
				}
			</div>
		</div>
	`);

	const $input = wrap.find(".ic-lead-add-input");
	const add = () => {
		const raw = ($input.val() || "").trim();
		if (!raw) {
			frappe.show_alert({
				message: __("Type the new name, then press Add"),
				indicator: "orange",
			});
			$input.trigger("focus");
			return;
		}
		frappe.call({
			method: "instacertify.crm.events.add_lead_capture_choice",
			args: { kind, label: raw },
			freeze: true,
			freeze_message: __("Adding…"),
			callback(r) {
				const name = r.message && r.message.name;
				if (!name) return;
				frm.set_value(linkField, name).then(() => {
					$input.val("");
					instacertify.render_lead_choice_add_box(frm, opts);
					frappe.show_alert({
						message: __("Added {0}", [name]),
						indicator: "green",
					});
				});
			},
		});
	};
	wrap.find(".ic-lead-add-btn").off("click.icAdd").on("click.icAdd", add);
	$input.off("keydown.icAdd").on("keydown.icAdd", (ev) => {
		if (ev.key === "Enter") {
			ev.preventDefault();
			add();
		}
	});
};

/** Calls, email, quote, and the lead's current state, in one place. */
instacertify.LEAD_STATES = [
	["Lead", "#579bfc"],
	["Requirement Analysis", "#0073ea"],
	["Technical Review", "#a25ddc"],
	["Quote", "#fdab3d"],
	["Negotiation", "#ff642e"],
	["Order", "#00c875"],
	["Project / Case", "#037f4c"],
	["Certification", "#2259a8"],
	["Renewal", "#9cd326"],
];

instacertify.paint_lead_activity = function (frm) {
	const section = frm.fields_dict && frm.fields_dict.ic_section_capture;
	const wrap = section && (section.$wrapper || section.wrapper);
	if (!wrap || !frm.fields_dict.ic_pipeline_stage) return;
	let board = $(wrap).find(".ic-lead-activity");
	if (!board.length) {
		board = $('<div class="ic-lead-activity"></div>');
		const team = $(wrap).find(".ic-lead-team-row");
		if (team.length) team.after(board);
		else $(wrap).find(".section-body").first().prepend(board);
	}
	const state = frm.doc.ic_pipeline_stage || "Lead";
	const calls = cint(frm.doc.ic_call_count);
	const email = cint(frm.doc.ic_email_sent) === 1;
	const quote = cint(frm.doc.ic_quote_sent) === 1;
	const states = instacertify.LEAD_STATES.map(([name, color]) => {
		const on = name === state;
		return `<button type="button" class="ic-state-chip ${on ? "is-on" : ""}" data-state="${frappe.utils.escape_html(name)}" style="--chip:${color}">${frappe.utils.escape_html(__(name))}</button>`;
	}).join("");
	board.html(
		`<div class="ic-activity-label">${__("Lead state")}</div><div class="ic-state-row">${states}</div>` +
			`<div class="ic-activity-actions">` +
			`<div class="ic-activity-count"><span>${__("Calls")}</span><button type="button" class="ic-call-minus">−</button><b>${calls}</b><button type="button" class="ic-call-plus">+</button></div>` +
			`<button type="button" class="ic-yesno-chip ${email ? "is-yes" : "is-no"}" data-flag="ic_email_sent">${email ? __("Email sent") : __("Email not sent")}</button>` +
			`<button type="button" class="ic-yesno-chip ${quote ? "is-yes" : "is-no"}" data-flag="ic_quote_sent">${quote ? __("Quote sent") : __("Quote not sent")}</button>` +
			`</div>`
	);
	const setFlag = (field, value) => {
		if (!frm.fields_dict[field]) return;
		Promise.resolve(frm.set_value(field, value)).then(() => instacertify.paint_lead_activity(frm));
	};
	board.find(".ic-state-chip").on("click", function () {
		setFlag("ic_pipeline_stage", this.getAttribute("data-state"));
	});
	board.find(".ic-call-plus").on("click", () => {
		const liveCalls = Math.max(0, cint(frm.doc.ic_call_count));
		setFlag("ic_call_count", liveCalls + 1);
		if (frm.fields_dict.ic_last_contacted && !frm.doc.ic_last_contacted) {
			frm.set_value("ic_last_contacted", frappe.datetime.get_today());
		}
	});
	board.find(".ic-call-minus").on("click", () => {
		const liveCalls = Math.max(0, cint(frm.doc.ic_call_count));
		setFlag("ic_call_count", Math.max(liveCalls - 1, 0));
	});
	board.find(".ic-yesno-chip").on("click", function () {
		const field = this.getAttribute("data-flag");
		setFlag(field, cint(frm.doc[field]) === 1 ? 0 : 1);
	});
};

/** Turn the website enquiry text into the lines a person actually wrote. */
instacertify.website_query_parts = function (raw) {
	const html = String(raw || "")
		.replace(/<br\s*\/?>/gi, "\n")
		.replace(/<\/p>/gi, "\n")
		.replace(/<\/div>/gi, "\n");
	const node = document.createElement("div");
	node.innerHTML = html;
	const text = (node.textContent || "").replace(/\u00a0/g, " ").trim();
	const parts = {
		message: "",
		requirement: "",
		service: "",
		product: "",
		timeline: "",
		fromWebsite: false,
	};
	if (!text) return parts;
	parts.fromWebsite = /website enquiry/i.test(text);
	const extra = [];
	text.split(/\n+/).forEach((line) => {
		const clean = line.replace(/\s+/g, " ").trim();
		if (!clean) return;
		const labeled = clean.match(/^(Message|Requirement|Service|Product|Timeline)\s*:\s*(.*)$/i);
		if (labeled) {
			parts[labeled[1].toLowerCase()] = labeled[2].trim();
			return;
		}
		if (/^website enquiry/i.test(clean)) return;
		if (/^(service path|page|referrer|utm)\s*:/i.test(clean)) return;
		extra.push(clean);
	});
	if (!parts.message && extra.length) parts.message = extra.join("\n");
	return parts;
};

/** Readable website query at the top of the lead, with the fields in even rows. */
instacertify.layout_lead_page = function (frm) {
	instacertify.align_lead_name_fields(frm);
	const section = frm.fields_dict && frm.fields_dict.ic_section_capture;
	const sectionWrap = section && (section.$wrapper || section.wrapper);
	if (!sectionWrap) return;
	const body = $(sectionWrap).find(".section-body").first();
	const name = $(sectionWrap).find(".ic-lead-name-row").first();

	const take = (fieldname) => {
		const field = frm.fields_dict[fieldname];
		return field && field.$wrapper ? field.$wrapper : null;
	};
	let contact = $(sectionWrap).find(".ic-lead-contact-row");
	if (!contact.length) {
		contact = $('<div class="ic-lead-name-row ic-lead-contact-row"></div>');
		if (name.length) name.after(contact);
		else body.prepend(contact);
	}
	["mobile_no", "email_id"].forEach((name) => {
		const wrap = take(name);
		if (wrap) contact.append(wrap);
	});
	frm.set_df_property("mobile_no", "label", __("Phone"));
	frm.set_df_property("email_id", "label", __("Email"));

	const notes = (frm.doc.notes || [])
		.map((row) => row.note || "")
		.filter((line) => String(line).trim())
		.join("\n");
	const parts = instacertify.website_query_parts(frm.doc.ic_remarks || notes);
	const fromWebsite = parts.fromWebsite || !!(frm.doc.ic_website_lead_id);
	const lines = [
		["Service", parts.service],
		["Product", parts.product],
		["Requirement", parts.requirement],
		["Timeline", parts.timeline],
	].filter((row) => row[1]);
	let card = $(sectionWrap).find(".ic-website-query");
	if (!card.length) {
		card = $('<div class="ic-website-query"></div>');
		contact.after(card);
	}
	const message = parts.message || "";
	if (message || lines.length) {
		const meta = lines
			.map(
				([label, value]) =>
					`<div><span>${frappe.utils.escape_html(__(label))}</span><b>${frappe.utils.escape_html(value)}</b></div>`
			)
			.join("");
		card.html(
			`<div class="ic-activity-label">${fromWebsite ? __("Message from the website") : __("Query")}</div>` +
				(message ? `<div class="ic-website-query-text">${frappe.utils.escape_html(message)}</div>` : "") +
				(meta ? `<div class="ic-website-query-meta">${meta}</div>` : "") +
				`<button type="button" class="btn btn-xs btn-default ic-edit-query">${__("Edit message")}</button>`
		);
		card.show();
	} else {
		card.hide();
	}

	const remarks = frm.fields_dict.ic_remarks;
	if (remarks && remarks.$wrapper) {
		frm.set_df_property(
			"ic_remarks",
			"label",
			fromWebsite ? __("Message from the website") : __("Query")
		);
		card.after(remarks.$wrapper);
		if (message || lines.length) remarks.$wrapper.hide();
		else remarks.$wrapper.show();
		card.find(".ic-edit-query").off("click.icQuery").on("click.icQuery", () => {
			remarks.$wrapper.show();
			const input = remarks.$wrapper.find(".ql-editor, textarea").get(0);
			if (input) input.focus();
		});
	}

	const activity = $(sectionWrap).find(".ic-lead-activity");
	const team = $(sectionWrap).find(".ic-lead-team-row");
	const afterQuery = remarks && remarks.$wrapper ? remarks.$wrapper : card;
	if (activity.length) afterQuery.after(activity);
	const afterActivity = activity.length ? activity : afterQuery;
	if (team.length) afterActivity.after(team);

	let extra = $(sectionWrap).find(".ic-lead-extra-row");
	if (!extra.length) {
		extra = $('<div class="ic-lead-name-row ic-lead-extra-row"></div>');
	}
	const tail = team.length ? team : afterActivity;
	tail.after(extra);
	["ic_company_size", "lead_owner"].forEach((name) => {
		const wrap = take(name);
		if (wrap) extra.append(wrap);
	});
	if (!extra.children().length) extra.hide();

	const source = frm.fields_dict.ic_section_source && frm.fields_dict.ic_section_source.wrapper;
	const inquiry = frm.fields_dict.ic_section_inquiry && frm.fields_dict.ic_section_inquiry.wrapper;
	if (source && inquiry) {
		let pair = $(sectionWrap).parent().find(".ic-lead-choice-row");
		if (!pair.length) {
			pair = $('<div class="ic-lead-choice-row"></div>');
			$(sectionWrap).after(pair);
		}
		pair.append(source, inquiry);
	}

	const standard = frm.fields_dict.salutation && frm.fields_dict.salutation.section;
	if (standard && standard.wrapper) standard.wrapper.addClass("ic-lead-standard-name").hide();
};

/** Person and company sit side by side at the top of Lead Capture. */
instacertify.align_lead_name_fields = function (frm) {
	const person = frm.fields_dict && frm.fields_dict.ic_party_name;
	const company = frm.fields_dict && frm.fields_dict.company_name;
	const section = frm.fields_dict && frm.fields_dict.ic_section_capture;
	const sectionWrap = section && (section.$wrapper || section.wrapper);
	if (!person || !company || !sectionWrap) return;
	frm.set_df_property("company_name", "label", __("Name of Company"));
	frm.set_df_property("company_name", "reqd", 0);
	frm.set_df_property(
		"company_name",
		"description",
		__("Second field. Fill this when you know the company. Leave it blank for a person-only enquiry.")
	);
	let row = $(sectionWrap).find(".ic-lead-name-row");
	if (!row.length) {
		row = $('<div class="ic-lead-name-row"></div>');
		const body = $(sectionWrap).find(".section-body").first();
		if (body.length) body.prepend(row);
		else $(sectionWrap).prepend(row);
	}
	row.append(person.$wrapper, company.$wrapper);
	const sales = frm.fields_dict.ic_assigned_salesperson;
	const ops = frm.fields_dict.ic_assigned_operations_manager;
	if (!sales || !ops) return;
	frm.set_df_property("ic_assigned_salesperson", "label", __("Salesperson"));
	frm.set_df_property("ic_assigned_operations_manager", "label", __("Operations"));
	let team = $(sectionWrap).find(".ic-lead-team-row");
	if (!team.length) {
		team = $('<div class="ic-lead-name-row ic-lead-team-row"></div>');
		row.after(team);
	}
	team.append(sales.$wrapper, ops.$wrapper);
};

instacertify.render_lead_source_inquiry_boxes = function (frm) {
	[
		"ic_section_source",
		"ic_lead_source_detail",
		"ic_source_add_html",
		"ic_section_inquiry",
		"ic_project_type",
		"ic_inquiry_add_html",
	].forEach((fn) => {
		if (frm.fields_dict[fn]) frm.set_df_property(fn, "hidden", 0);
	});
	if (frm.fields_dict.ic_section_source) {
		frm.set_df_property("ic_section_source", "label", __("Lead Source"));
	}
	if (frm.fields_dict.ic_section_inquiry) {
		frm.set_df_property("ic_section_inquiry", "label", __("Inquiry For"));
	}
	if (frm.fields_dict.ic_lead_source_detail) {
		frm.set_df_property("ic_lead_source_detail", "label", __("Source"));
	}
	if (frm.fields_dict.ic_project_type) {
		frm.set_df_property("ic_project_type", "label", __("Inquiry for"));
	}
	instacertify.render_lead_choice_add_box(frm, {
		html_field: "ic_source_add_html",
		kind: "source",
		link_field: "ic_lead_source_detail",
		title: __("Add a new source"),
		placeholder: __("e.g. Trade show, LinkedIn, Partner"),
	});
	instacertify.render_lead_choice_add_box(frm, {
		html_field: "ic_inquiry_add_html",
		kind: "service",
		link_field: "ic_project_type",
		title: __("Add a new inquiry option"),
		placeholder: __("e.g. BIS, EPR, MSDS, Lab Testing"),
	});
};

// --- Lead capture: mandatory name, India-first country, editable source/type ---
frappe.ui.form.on("Lead", {
	setup(frm) {
		frm.set_query("country", () => ({
			query: "instacertify.crm.dashboard.search_country_india_first",
		}));
		frm.set_query("ic_lead_source_detail", () => ({
			filters: { is_active: 1 },
		}));
		frm.set_query("ic_project_type", () => ({
			filters: { is_active: 1 },
		}));
	},
	refresh(frm) {
		instacertify.enable_full_width_desk();
		if (frm.page && frm.page.wrapper) {
			frm.page.wrapper.addClass("ic-lead-form-page");
		}
		frm.set_df_property("email_id", "reqd", 0);
		frm.set_df_property("mobile_no", "reqd", 0);
		frm.set_df_property("phone", "reqd", 0);
		frm.set_df_property("ic_party_name", "reqd", 1);
		frm.set_df_property("ic_party_name", "label", __("Name of the person"));
		instacertify.paint_lead_activity(frm);
		instacertify.layout_lead_page(frm);
		frm.set_df_property("ic_call_remarks", "label", __("Description"));
		instacertify.paint_saved_remark(frm);
		instacertify.render_lead_source_inquiry_boxes(frm);
		if (frm.is_new()) {
			frm.set_intro(
				__(
					"Start with the name, phone, source, and what the inquiry is for. Use the Add box under each dropdown for a new option."
				),
				"blue"
			);
		}
		if (!frm.doc.country && frm.is_new()) {
			frm.set_value("country", "India");
		}
		if (!frm.doc.ic_party_name) {
			const party = frm.doc.company_name || frm.doc.lead_name || frm.doc.first_name;
			if (party) frm.set_value("ic_party_name", party);
		}
		if (!frm.is_new()) {
			instacertify.add_helpdesk_buttons(frm, {
				lead: frm.doc.name,
				contact_person: frm.doc.lead_name || frm.doc.ic_party_name || frm.doc.company_name,
				contact_email: frm.doc.email_id,
				contact_phone: frm.doc.mobile_no || frm.doc.phone,
				channel: "Internal",
			});
			instacertify.load_lead_related(frm);
			instacertify.render_lead_reminder_banner(frm);
			instacertify.render_lead_flow_bar(frm);
			frm.add_custom_button(__("Share Quote from Library"), () => {
				instacertify.open_lead_quote_from_library(frm.doc.name, { frm });
			}, __("Create"));
			frm.add_custom_button(__("Start Project"), () => {
				instacertify.open_start_project_from_lead(frm.doc.name, { frm });
			}, __("Create"));
			frm.add_custom_button(__("Collect Customer Documents"), () => {
				instacertify.open_record_document_request_dialog("Lead", frm.doc.name, { frm });
			}, __("Create"));
			frm.add_custom_button(__("Align Teammate"), () => {
				instacertify.open_align_team_dialog("Lead", frm.doc.name, { frm });
			}, __("Create"));
			frm.add_custom_button(__("Blank Quotation"), () => {
				frappe.model.open_mapped_doc({
					method: "erpnext.crm.doctype.lead.lead.make_quotation",
					frm: frm,
				});
			}, __("Create"));
			if (frm.doc.customer) {
				frm.add_custom_button(__("Testing & Samples"), () => {
					frappe.route_options = { customer: frm.doc.customer };
					frappe.set_route("testing-samples");
				}, __("Create"));
				frm.add_custom_button(__("Open Customer"), () => {
					frappe.set_route("Form", "Customer", frm.doc.customer);
				}, __("View"));
				frm.add_custom_button(__("Customer Testing / Samples"), () => {
					frappe.route_options = { customer: frm.doc.customer };
					frappe.set_route("testing-samples");
				}, __("View"));
			}
			frm.add_custom_button(__("Open Dashboard"), () => {
				instacertify.go_home();
			}, __("View"));
			frm.add_custom_button(__("Lead Reminders"), () => {
				frappe.set_route("lead-reminders");
			}, __("View"));
		}
	},
	ic_lead_source_detail(frm) {
		const src = frm.doc.ic_lead_source_detail;
		if (src !== "Consultant" && src !== "Reference") {
			frm.set_value("ic_consultant_referral", "");
		}
		instacertify.render_lead_source_inquiry_boxes(frm);
	},
	ic_project_type(frm) {
		instacertify.render_lead_source_inquiry_boxes(frm);
	},
	ic_next_contact_date(frm) {
		instacertify.render_lead_reminder_banner(frm);
	},
	ic_call_remarks(frm) {
		instacertify.render_lead_reminder_banner(frm);
	},
	ic_lead_connected(frm) {
		instacertify.render_lead_reminder_banner(frm);
	},
	ic_assigned_salesperson(frm) {
		instacertify.render_lead_reminder_banner(frm);
	},
	before_save(frm) {
		const parsed = instacertify.split_remark_color(frm.doc.ic_call_remarks || "");
		const color = frm._ic_remark_color || parsed.color;
		let text = parsed.color ? parsed.text : frm.doc.ic_call_remarks || "";
		if (color && color.toLowerCase() !== "#323338" && String(text).trim()) {
			frm.doc.ic_call_remarks = "#ic:" + color + "\n" + String(text).trim();
		}
	},
	ic_party_name(frm) {
		const party = (frm.doc.ic_party_name || "").trim();
		if (!party) return;
		frm.doc.lead_name = party;
		if (!frm.doc.first_name) {
			frm.set_value("first_name", party.split(/\s+/)[0]);
		}
	},
});

// --- Project AMC on completion ---
frappe.ui.form.on("Project", {
	ic_project_stage(frm) {
		if (frm.doc.ic_project_stage !== "Project Completed") return;
		if (frm.doc.ic_requires_amc) return;
		frappe.confirm(
			__("Does this completed project require AMC / renewal follow-up?"),
			() => {
				frappe.prompt(
					[
						{
							fieldname: "contact_date",
							fieldtype: "Date",
							label: __("Next AMC Contact Date"),
							reqd: 1,
							default: frappe.datetime.add_months(frappe.datetime.get_today(), 12),
							description: __("Reminders go to Admin & Sales Manager 1 month before this date"),
						},
					],
					(values) => {
						frappe.call({
							method: "instacertify.project.events.schedule_project_amc",
							args: { project: frm.doc.name, contact_date: values.contact_date },
							freeze: true,
							callback(r) {
								frm.reload_doc();
								frappe.show_alert({
									message: __("AMC scheduled for {0} (reminder {1})", [
										r.message.contact_date,
										r.message.reminder_date,
									]),
									indicator: "green",
								});
							},
						});
					},
					__("Schedule AMC"),
					__("Save")
				);
			},
			() => {
				frm.set_value("ic_requires_amc", 0);
				frm.set_value("ic_amc_status", "Not Applicable");
			}
		);
	},
});

frappe.listview_settings["IC Expense Claim"] = {
	add_fields: ["status", "category", "amount", "expense_date"],
	get_indicator(doc) {
		const map = {
			Draft: ["Draft", "gray", "status,=,Draft"],
			Submitted: ["Submitted", "orange", "status,=,Submitted"],
			Approved: ["Approved", "green", "status,=,Approved"],
			Rejected: ["Rejected", "red", "status,=,Rejected"],
			Reimbursed: ["Reimbursed", "blue", "status,=,Reimbursed"],
		};
		return map[doc.status] || [__(doc.status || "Draft"), "gray", "status,=," + (doc.status || "Draft")];
	},
	onload(listview) {
		listview.page.add_inner_button(__("File New Expense"), () => {
			if (window.instacertify && instacertify.open_expense_file) {
				instacertify.open_expense_file();
			} else {
				frappe.new_doc("IC Expense Claim");
			}
		});
	},
};

// Quote Format + Laboratory libraries — list upload actions + category chips
frappe.listview_settings["IC Quotation Template"] = {
	add_fields: ["quotation_type", "service_family", "is_active", "uploaded_format", "template_notes"],
	filters: [["is_active", "=", 1]],
	get_indicator(doc) {
		const t = doc.quotation_type || "Other";
		const colors = {
			Consulting: "blue",
			Testing: "orange",
			Renewal: "green",
			Service: "cyan",
			Other: "gray",
			"Multiple Products / Multiple Services": "purple",
		};
		return [__(t), colors[t] || "blue", "quotation_type,=," + t];
	},
	formatters: {
		template_notes(value) {
			if (!value) return "";
			const m = String(value).match(/\[Tags:\s*([^\]]*)\]/i);
			if (!m) return "";
			return (m[1] || "")
				.split(",")
				.map((t) => t.trim())
				.filter(Boolean)
				.map((t) => `<span class="indicator-pill gray">${frappe.utils.escape_html(t)}</span>`)
				.join(" ");
		},
	},
	onload(listview) {
		listview.page.set_title(__("Quotation Templates — Edit formats & pricing"));
		instacertify.add_list_excel_button(listview);
		listview.page.add_inner_button(__("Category Catalog"), () => {
			frappe.set_route("quote-format-library");
		});
		listview.page.add_inner_button(__("New Template"), () => {
			frappe.new_doc("IC Quotation Template", { is_active: 1, quotation_type: "Consulting" });
		});
		listview.page.add_inner_button(__("Upload Format File"), () => {
			instacertify.open_quote_format_upload();
		});
		listview.page.add_inner_button(__("Excel Template"), () => {
			frappe.call({
				method: "instacertify.setup.library_upload.download_quote_format_upload_template",
				args: { fmt: "xlsx" },
				callback(r) {
					const m = r.message || {};
					if (m.file_url) window.open(m.file_url, "_blank");
				},
			});
		});
		listview.page.add_inner_button(__("CSV Template"), () => {
			frappe.call({
				method: "instacertify.setup.library_upload.download_quote_format_upload_template",
				args: { fmt: "csv" },
				callback(r) {
					const m = r.message || {};
					if (m.file_url) window.open(m.file_url, "_blank");
				},
			});
		});
		listview.page.add_inner_button(__("Import Spreadsheet"), () => {
			const d = new frappe.ui.Dialog({
				title: __("Import Quote Formats (CSV / Excel)"),
				fields: [
					{
						fieldname: "file",
						fieldtype: "Attach",
						label: __("Spreadsheet File"),
						reqd: 1,
						description: __("Upload filled .csv or .xlsx template"),
						options: instacertify.attach_options,
					},
				],
				primary_action_label: __("Import"),
				primary_action(values) {
					frappe.call({
						method: "instacertify.setup.library_upload.import_quote_templates_from_spreadsheet",
						args: { file_url: values.file },
						freeze: true,
						callback(r) {
							d.hide();
							const m = r.message || {};
							frappe.show_alert({
								message:
									m.message ||
									__("{0} created, {1} updated", [m.created_count || 0, m.updated_count || 0]),
								indicator: "green",
							});
							listview.refresh();
						},
					});
				},
			});
			d.show();
		});

		const cats = ["", "Consulting", "Testing", "Renewal", "Other"];
		const $bar = $(`<div class="ic-quote-lib-list-cats"></div>`);
		const slugOf = {
			Consulting: "consulting",
			Testing: "testing",
			Renewal: "renewal",
			Other: "other",
		};
		cats.forEach((c) => {
			const label = c || __("All");
			const slug = c ? slugOf[c] || "other" : "all";
			const $btn = $(
				`<button type="button" class="btn btn-xs ic-list-cat-btn cat-${slug}">${frappe.utils.escape_html(
					label
				)}</button>`
			);
			$btn.on("click", () => {
				if (!c) {
					listview.filter_area.clear();
					listview.filter_area.add([[listview.doctype, "is_active", "=", 1]]);
				} else {
					listview.filter_area.clear();
					listview.filter_area.add([
						[listview.doctype, "quotation_type", "=", c],
						[listview.doctype, "is_active", "=", 1],
					]);
				}
				listview.refresh();
			});
			$bar.append($btn);
		});
		listview.$result.parent().find(".ic-quote-lib-list-cats").remove();
		listview.$result.before($bar);
	},
};

frappe.listview_settings["IC Laboratory"] = {
	add_fields: ["status", "location", "contact_person", "contact_designation", "phone"],
	onload(listview) {
		listview.page.add_inner_button(__("Bulk Upload Scope (Excel/CSV)"), () => {
			instacertify.open_lab_scope_bulk_upload({
				on_done() {
					listview.refresh();
				},
			});
		});
		listview.page.add_inner_button(__("Upload Lab / Scope"), () => {
			instacertify.open_laboratory_upload();
		});
		listview.page.add_inner_button(__("Excel Template"), () => {
			frappe.call({
				method: "instacertify.setup.library_upload.download_lab_scope_template",
				args: { fmt: "xlsx" },
				callback(r) {
					const m = r.message || {};
					if (m.file_url) window.open(m.file_url, "_blank");
				},
			});
		}, __("Templates"));
		listview.page.add_inner_button(__("CSV Template"), () => {
			frappe.call({
				method: "instacertify.setup.library_upload.download_lab_scope_template",
				args: { fmt: "csv" },
				callback(r) {
					const m = r.message || {};
					if (m.file_url) window.open(m.file_url, "_blank");
				},
			});
		}, __("Templates"));
	},
	get_indicator(doc) {
		if (doc.status === "Active") return [__("Active"), "green", "status,=,Active"];
		return [__("Inactive"), "gray", "status,=,Inactive"];
	},
	formatters: {
		contact_person(val, df, doc) {
			if (!val) return "";
			const desig = doc.contact_designation ? ` · ${frappe.utils.escape_html(doc.contact_designation)}` : "";
			return `${frappe.utils.escape_html(val)}${desig}`;
		},
	},
};

// Project list — tile board entry + indicators
frappe.listview_settings["Project"] = {
	add_fields: [
		"status",
		"percent_complete",
		"ic_project_stage",
		"ic_priority",
		"ic_deadline",
		"ic_assigned_employee",
		"customer",
	],
	get_indicator(doc) {
		const priority = doc.ic_priority || "Medium";
		const colors = { Urgent: "red", High: "orange", Medium: "blue", Low: "gray" };
		const stage = doc.ic_project_stage || doc.status || "";
		return [__(stage || priority), colors[priority] || "blue", "status,=," + (doc.status || "")];
	},
	onload(listview) {
		listview.page.add_inner_button(__("Kanban Board"), () => {
			frappe.set_route("project-board");
		});
		listview.page.add_inner_button(__("New Project"), () => {
			frappe.new_doc("Project");
		});
	},
};

// Sample custody — location management + list indicators
frappe.listview_settings["IC Sample Tracking"] = {
	add_fields: ["sample_location", "status", "tracking_number", "customer", "testing_request"],
	get_indicator(doc) {
		const loc = doc.sample_location || doc.status || "";
		const colors = {
			"With Customer": "blue",
			"In Transit to Office": "orange",
			"At Instacertify Office": "green",
			"In Transit to Lab": "orange",
			"At Laboratory": "purple",
			"At Instacertify Warehouse": "teal",
			"At Instacertify Storage": "teal",
			"In Transit to Client": "orange",
			"Returned to Client": "blue",
			Discarded: "red",
			"Sample Awaited": "blue",
			"Sample Received": "green",
			"Report Available": "yellow",
			"Report Uploaded": "green",
			"Report Shared with Customer": "blue",
		};
		const label = doc.status === "Report Available" || doc.status === "Report Uploaded" || doc.status === "Report Shared with Customer"
			? doc.status
			: (doc.sample_location || doc.status || "");
		return [__(label || "Unset"), colors[label] || colors[loc] || "gray", "status,=," + (doc.status || "")];
	},
	onload(listview) {
		const locs = [
			"In Transit to Office",
			"At Instacertify Office",
			"In Transit to Lab",
			"At Laboratory",
			"At Instacertify Warehouse",
			"In Transit to Client",
			"Returned to Client",
			"Discarded",
		];
		locs.forEach((loc) => {
			listview.page.add_inner_button(__(loc), () => {
				frappe.set_route("List", "IC Sample Tracking", { sample_location: loc });
			}, __("Location"));
		});
	},
};

instacertify.render_sample_sticker_preview = function (frm, fileUrl) {
	if (!frm.fields_dict.sticker_preview) return;
	const trk = frm.doc.tracking_number || frm.doc.name || "";
	const qr = frm.doc.qr_code || "";
	const stickerImg = fileUrl
		? `<img src="${frappe.utils.escape_html(fileUrl)}" alt="50x25mm sticker" style="height:72px;image-rendering:pixelated;border:1px solid #ddd;background:#fff;"/>`
		: "";
	const qrImg = qr
		? `<img src="${frappe.utils.escape_html(qr)}" alt="QR" style="height:64px;width:64px;image-rendering:pixelated;border:1px solid #ddd;"/>`
		: "";
	frm.fields_dict.sticker_preview.$wrapper.html(`
		<div class="ic-sample-sticker-preview" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding:8px 0;">
			<div style="display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px dashed #90a4ae;border-radius:4px;background:#fff;min-width:220px;">
				${qrImg}
				<div style="font-family:ui-monospace,monospace;font-weight:700;font-size:13px;line-height:1.15;">
					<div style="font-size:10px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#607d8b;">Sample</div>
					${frappe.utils.escape_html(trk)}
					<div style="margin-top:6px;font-family:system-ui,sans-serif;font-size:11px;font-weight:500;color:#333;line-height:1.25;">
						${__("For more information visit")}<br>
						<b>www.instacertify.com</b>
					</div>
				</div>
			</div>
			${stickerImg}
			<div class="text-muted" style="font-size:12px;max-width:300px;">
				${__("50×25 mm sticker: QR + sample tracking number + www.instacertify.com. Use Label → Print 50×25 mm Sticker or Download PNG.")}
			</div>
		</div>
	`);
};

instacertify.download_png = function (src, filename) {
	if (!src) {
		frappe.msgprint({
			title: __("Download PNG"),
			message: __("No PNG available yet. Regenerate the sample sticker first."),
			indicator: "orange",
		});
		return Promise.resolve(false);
	}
	const fname = filename || "sample-qr.png";
	const trigger_blob = (blob) => {
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = fname;
		a.rel = "noopener";
		document.body.appendChild(a);
		a.click();
		a.remove();
		setTimeout(() => URL.revokeObjectURL(url), 2500);
		return true;
	};
	const data_uri_to_blob = (dataUri) => {
		const parts = String(dataUri).split(",");
		const mime = (parts[0].match(/:(.*?);/) || [])[1] || "image/png";
		const bin = atob(parts[1] || "");
		const arr = new Uint8Array(bin.length);
		for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
		return new Blob([arr], { type: mime });
	};

	if (String(src).startsWith("data:")) {
		try {
			return Promise.resolve(trigger_blob(data_uri_to_blob(src)));
		} catch (e) {
			frappe.msgprint({
				title: __("Download PNG"),
				message: __("Could not prepare PNG download."),
				indicator: "orange",
			});
			return Promise.resolve(false);
		}
	}

	const url = String(src).startsWith("http") ? src : frappe.urllib.get_full_url(src);
	return fetch(url, { credentials: "same-origin" })
		.then((r) => {
			if (!r.ok) throw new Error("fetch failed");
			return r.blob();
		})
		.then((blob) => trigger_blob(blob))
		.catch(() => {
			// Last resort: open file URL
			window.open(url, "_blank");
			return false;
		});
};

/** Download 50×25 sample sticker PNG — prefers in-memory sticker, else regenerates via API. */
instacertify.download_sample_sticker_png = function (lab) {
	const sample = (lab && lab.name) || "";
	const trk = (lab && (lab.tracking_number || lab.name)) || "sample-qr";
	const fname = `${trk}.png`;
	const local =
		(lab && (lab.sticker_data_uri || lab.sticker_url || lab.qr_data_uri || lab.qr_code)) || "";

	const finish = (src) => {
		frappe.show_alert({ message: __("Downloading {0}", [fname]), indicator: "blue" });
		return instacertify.download_png(src, fname);
	};

	if (lab && lab.sticker_data_uri) {
		return finish(lab.sticker_data_uri);
	}
	if (!sample) {
		return finish(local);
	}
	return new Promise((resolve) => {
		frappe.call({
			method: "instacertify.testing.events.download_sample_sticker_50x25",
			args: { sample },
			freeze: true,
			freeze_message: __("Preparing PNG…"),
			callback(r) {
				const m = r.message || {};
				const src = m.file_url || local;
				resolve(finish(src));
			},
			error() {
				resolve(finish(local));
			},
		});
	});
};

instacertify.print_sample_qr_labels = function (labels) {
	if (!labels || !labels.length) {
		frappe.msgprint({
			title: __("Print QR"),
			message: __("No sample labels to print."),
			indicator: "orange",
		});
		return;
	}
	const sheets = labels
		.map((lab) => {
			const sticker = lab.sticker_data_uri || lab.sticker_url || "";
			const qr = lab.qr_data_uri || lab.qr_code || "";
			const trk = lab.tracking_number || lab.name || "";
			// Prefer full sticker image when available
			if (sticker) {
				return `<div class="sheet">
					<img class="full" src="${sticker.replace(/"/g, "&quot;")}" alt="50x25 ${frappe.utils.escape_html(trk)}"/>
				</div>`;
			}
			return `<div class="sheet">
				<div class="sticker">
					${qr ? `<img class="qr" src="${qr.replace(/"/g, "&quot;")}" alt="QR"/>` : ""}
					<div class="meta">
						<div class="lbl">SAMPLE</div>
						<div class="trk">${frappe.utils.escape_html(trk)}</div>
						<div class="info">For more information visit<br><b>www.instacertify.com</b></div>
					</div>
				</div>
			</div>`;
		})
		.join("");

	const html = `<!doctype html><html><head><title>Sample QR Labels</title>
		<style>
			@page { size: 50mm 25mm; margin: 0; }
			html, body { margin: 0; padding: 0; background: #fff; }
			.sheet { page-break-after: always; width: 50mm; height: 25mm; }
			.sheet:last-child { page-break-after: auto; }
			.sheet img.full { width: 50mm; height: 25mm; object-fit: contain; display: block; }
			.sticker {
				box-sizing: border-box; width: 50mm; height: 25mm;
				padding: 1.2mm 1.4mm; display: flex; align-items: center; gap: 1.6mm;
				font-family: Arial, Helvetica, sans-serif; color: #000;
			}
			.sticker img.qr { width: 18mm; height: 18mm; image-rendering: pixelated; }
			.sticker .meta { flex: 1; min-width: 0; }
			.sticker .lbl { font-size: 2.1mm; font-weight: 700; letter-spacing: .06em; color: #333; }
			.sticker .trk { font-family: monospace; font-size: 3.1mm; font-weight: 700; word-break: break-all; margin: 0.6mm 0; }
			.sticker .info { font-size: 1.85mm; line-height: 1.25; color: #222; }
			@media screen {
				body { padding: 16px; background: #eef2f5; }
				.sheet {
					page-break-after: auto; margin: 0 auto 12px; background: #fff;
					box-shadow: 0 2px 8px rgba(0,0,0,.12); border: 1px solid #cfd8dc;
				}
			}
		</style></head><body>${sheets}</body></html>`;

	// Prefer same-window iframe print (avoids popup blockers)
	let iframe = document.getElementById("ic-qr-print-frame");
	if (!iframe) {
		iframe = document.createElement("iframe");
		iframe.id = "ic-qr-print-frame";
		iframe.setAttribute("title", "Print QR");
		iframe.style.cssText =
			"position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0;pointer-events:none;";
		document.body.appendChild(iframe);
	}
	const idoc = iframe.contentDocument || iframe.contentWindow.document;
	idoc.open();
	idoc.write(html);
	idoc.close();
	const do_print = () => {
		try {
			iframe.contentWindow.focus();
			iframe.contentWindow.print();
		} catch (e) {
			const w = window.open("", "_blank");
			if (!w) {
				frappe.msgprint(__("Please allow pop-ups to print sample QR labels."));
				return;
			}
			w.document.write(html);
			w.document.close();
			setTimeout(() => w.print(), 250);
		}
	};
	// Wait for images in iframe to load
	const imgs = idoc.images || [];
	if (!imgs.length) {
		setTimeout(do_print, 200);
		return;
	}
	let pending = imgs.length;
	const done = () => {
		pending -= 1;
		if (pending <= 0) setTimeout(do_print, 100);
	};
	Array.from(imgs).forEach((img) => {
		if (img.complete) done();
		else {
			img.onload = done;
			img.onerror = done;
		}
	});
	setTimeout(do_print, 2500); // safety
};

instacertify.show_testing_request_sample_qr_dialog = function (payload) {
	const labels = (payload && payload.labels) || [];
	if (!labels.length) {
		frappe.msgprint({
			title: __("No sample QR"),
			message: __(
				"No sample tracking numbers were found for this Testing Request. Create samples first, then click QR again."
			),
			indicator: "orange",
		});
		return;
	}
	const by_name = {};
	labels.forEach((lab) => {
		if (lab && lab.name) by_name[lab.name] = lab;
	});

	const cards = labels
		.map((lab) => {
			const trk = lab.tracking_number || lab.name || "";
			const sticker = lab.sticker_data_uri || lab.sticker_url || "";
			const qr = lab.qr_data_uri || lab.qr_code || "";
			const main_img = sticker || qr;
			const sticker_block = main_img
				? `<img class="ic-ts-qr-sticker-50" src="${main_img.replace(/"/g, "&quot;")}" alt="50×25 mm ${frappe.utils.escape_html(
						trk
				  )}" onerror="this.onerror=null;this.style.display='none';"/>`
				: `<div class="ic-ts-qr-sticker-50 ic-ts-qr-missing">${__(
						"QR image missing — regenerate from Samples"
				  )}</div>`;
			return `<div class="ic-ts-qr-card" data-sample="${frappe.utils.escape_html(lab.name)}">
				<div class="ic-ts-qr-size-tag">${__("50 × 25 mm · unique sample QR")}</div>
				${sticker_block}
				${
					qr && sticker
						? `<div class="ic-ts-qr-only"><img src="${qr.replace(/"/g, "&quot;")}" alt="QR ${frappe.utils.escape_html(
								trk
						  )}"/></div>`
						: ""
				}
				<div class="ic-ts-qr-code-line">
					<span>${__("Sample code")}</span>
					<b>${frappe.utils.escape_html(trk)}</b>
				</div>
				<div class="ic-ts-qr-actions">
					<button type="button" class="btn btn-xs btn-primary ic-ts-print-one" data-sample="${frappe.utils.escape_html(
						lab.name
					)}">${__("Print QR")}</button>
					<button type="button" class="btn btn-xs btn-default ic-ts-dl-one" data-sample="${frappe.utils.escape_html(
						lab.name
					)}">${__("Download PNG")}</button>
					<a class="btn btn-xs btn-default ic-ts-open-sample" href="/app/ic-sample-tracking/${encodeURIComponent(
						lab.name
					)}">${__("Open")}</a>
				</div>
			</div>`;
		})
		.join("");

	const d = new frappe.ui.Dialog({
		title: __("Sample QR — {0}", [(payload && payload.testing_request) || ""]),
		size: "large",
		fields: [
			{
				fieldtype: "HTML",
				fieldname: "labels",
				options: `
					<div class="ic-ts-qr-dialog">
						<div class="ic-ts-qr-intro">
							${__("Each Testing Request QR opens unique 50×25 mm labels — sample code +")}
							<b>www.instacertify.com</b>.
							${payload.test_name ? ` · ${frappe.utils.escape_html(payload.test_name)}` : ""}
						</div>
						<div class="ic-ts-qr-grid">${cards}</div>
					</div>
				`,
			},
		],
		primary_action_label: __("Print QR"),
		primary_action() {
			instacertify.print_sample_qr_labels(labels);
		},
		secondary_action_label: __("Close"),
		secondary_action() {
			d.hide();
		},
	});

	const bind = () => {
		d.$wrapper.off("click.icQrPrint").on("click.icQrPrint", ".ic-ts-print-one", function (e) {
			e.preventDefault();
			e.stopPropagation();
			const name = $(this).attr("data-sample");
			const lab = by_name[name] || labels.find((x) => x.name === name);
			if (lab) instacertify.print_sample_qr_labels([lab]);
			else frappe.msgprint(__("Sample label not found."));
		});
		d.$wrapper.off("click.icQrDl").on("click.icQrDl", ".ic-ts-dl-one", function (e) {
			e.preventDefault();
			e.stopPropagation();
			const name = $(this).attr("data-sample");
			const lab = by_name[name] || labels.find((x) => x.name === name) || { name };
			instacertify.download_sample_sticker_png(lab);
		});
	};

	d.show();
	bind();
	// Re-bind after dialog paints HTML field
	setTimeout(bind, 50);
};

frappe.ui.form.on("IC Sample Tracking", {
	status(frm) {
		const map = {
			"Sample Awaited": "With Customer",
			"Sample Received": "At Instacertify Office",
			"In Transit to Office": "In Transit to Office",
			"At Instacertify Office": "At Instacertify Office",
			"In Transit to Lab": "In Transit to Lab",
			"At Laboratory": "At Laboratory",
			"Sample Dispatched to Laboratory": "In Transit to Lab",
			"Testing in Progress": "At Laboratory",
			"At Instacertify Warehouse": "At Instacertify Warehouse",
			"At Instacertify Storage": "At Instacertify Warehouse",
			"In Transit to Client": "In Transit to Client",
			"Dispatched to Client": "In Transit to Client",
			"Returned to Client": "Returned to Client",
			Discarded: "Discarded",
		};
		if (map[frm.doc.status] && frm.doc.sample_location !== map[frm.doc.status]) {
			frm.set_value("sample_location", map[frm.doc.status]);
		}
		if (frm.doc.status === "Report Available" && !frm.doc.test_report && !frm.is_new()) {
			frappe.show_alert({
				message: __("Upload the test report PDF from the Report section"),
				indicator: "orange",
			});
		}
	},
	sample_location(frm) {
		const map = {
			"With Customer": "Sample Awaited",
			"In Transit to Office": "In Transit to Office",
			"At Instacertify Office": "Sample Received",
			"In Transit to Lab": "In Transit to Lab",
			"At Laboratory": "At Laboratory",
			"At Instacertify Warehouse": "At Instacertify Warehouse",
			"At Instacertify Storage": "At Instacertify Warehouse",
			"In Transit to Client": "In Transit to Client",
			"Returned to Client": "Returned to Client",
			Discarded: "Discarded",
		};
		if (map[frm.doc.sample_location] && frm.doc.status !== map[frm.doc.sample_location]) {
			frm.set_value("status", map[frm.doc.sample_location]);
		}
	},
	refresh(frm) {
		frm._ic_actions_save_added = false;
		instacertify.ensure_form_save_button(frm);
		if (!frm.is_new()) {
			instacertify.render_sample_sticker_preview(frm);
			if (frm.doc.testing_request) {
				frm.add_custom_button(__("Edit Price"), () => {
					instacertify.edit_testing_request_prices(frm.doc.testing_request, {
						on_save() {
							frappe.show_alert({
								message: __("Testing Request prices updated"),
								indicator: "green",
							});
						},
					});
				}, __("Actions"));
			}
			frm.add_custom_button(__("Print 50×25 mm Sticker"), () => {
				const print_one = () => {
					frappe.call({
						method: "instacertify.testing.events.download_sample_sticker_50x25",
						args: { sample: frm.doc.name },
						freeze: true,
						callback(rr) {
							const m = rr.message || {};
							instacertify.print_sample_qr_labels([
								{
									name: frm.doc.name,
									tracking_number: frm.doc.tracking_number,
									sticker_url: m.file_url,
									sticker_data_uri: "",
									qr_code: frm.doc.qr_code,
								},
							]);
						},
					});
				};
				if (!frm.doc.testing_request) {
					print_one();
					return;
				}
				frappe.call({
					method: "instacertify.testing.events.get_testing_request_sample_labels",
					args: { testing_request: frm.doc.testing_request },
					freeze: true,
					callback(r) {
						const labels = ((r.message || {}).labels || []).filter(
							(x) => x.name === frm.doc.name
						);
						if (labels.length) {
							instacertify.print_sample_qr_labels(labels);
						} else {
							print_one();
						}
					},
				});
			}, __("Label"));
			frm.add_custom_button(__("Download 50×25 mm PNG"), () => {
				instacertify.download_sample_sticker_png({
					name: frm.doc.name,
					tracking_number: frm.doc.tracking_number,
					qr_code: frm.doc.qr_code,
				});
			}, __("Label"));
			frm.add_custom_button(__("Regenerate QR"), () => {
				frappe.call({
					method: "instacertify.testing.events.regenerate_sample_qr",
					args: { sample: frm.doc.name },
					freeze: true,
					callback() {
						frm.reload_doc();
						frappe.show_alert({
							message: __("QR updated with sample tracking number"),
							indicator: "green",
						});
					},
				});
			}, __("Label"));
			if (frm.doc.testing_request) {
				frm.add_custom_button(__("Open Testing Request"), () => {
					frappe.set_route("Form", "IC Testing Request", frm.doc.testing_request);
				}, __("Links"));
			}
			if (frm.doc.laboratory) {
				frm.add_custom_button(__("Open Laboratory"), () => {
					frappe.set_route("Form", "IC Laboratory", frm.doc.laboratory);
				}, __("Links"));
			}
		}
		const locs = [
			"In Transit to Office",
			"At Instacertify Office",
			"In Transit to Lab",
			"At Laboratory",
			"At Instacertify Warehouse",
			"In Transit to Client",
			"Returned to Client",
			"Discarded",
		];
		locs.forEach((label) => {
			frm.add_custom_button(__(label), () => {
				if (label === "Discarded") {
					frappe.prompt(
						[
							{
								fieldname: "discard_reason",
								fieldtype: "Small Text",
								label: __("Discard Reason"),
								reqd: 1,
							},
						],
						(values) => {
							frappe.call({
								method: "instacertify.testing.events.set_sample_location",
								args: {
									sample: frm.doc.name,
									location: label,
									discard_reason: values.discard_reason,
								},
								freeze: true,
								callback() {
									frm.reload_doc();
								},
							});
						},
						__("Discard Sample"),
						__("Discard")
					);
					return;
				}
				frappe.call({
					method: "instacertify.testing.events.set_sample_location",
					args: { sample: frm.doc.name, location: label },
					freeze: true,
					callback() {
						frm.reload_doc();
					},
				});
			}, __("Location"));
		});

		if (frm.is_new()) return;

		// Mark Report Available when testing is done
		if (
			["Testing in Progress", "At Laboratory", "Sample Dispatched to Laboratory"].includes(
				frm.doc.status
			) ||
			frm.doc.sample_location === "At Laboratory"
		) {
			frm.add_custom_button(__("Mark Report Available"), () => {
				frappe.call({
					method: "instacertify.testing.events.mark_sample_report_available",
					args: { sample: frm.doc.name },
					freeze: true,
					callback() {
						frm.reload_doc().then(() => {
							frappe.show_alert({
								message: __("Status set to Report Available — upload the PDF report"),
								indicator: "blue",
							});
							instacertify.open_sample_report_upload(frm);
						});
					},
				});
			}, __("Report"));
		}

		// Upload / replace / delete PDF once Report Available
		if (
			["Report Available", "Report Uploaded", "Report Shared with Customer"].includes(
				frm.doc.status
			)
		) {
			frm.set_intro(
				frm.doc.test_report
					? __(
							"Test report PDF is on file. Use Report → Replace or Delete to modify it. Visible in Customer records."
					  )
					: __(
							"Status is Report Available — upload the lab test report as a PDF (Report → Upload Test Report PDF)."
					  ),
				frm.doc.test_report ? "green" : "orange"
			);

			frm.add_custom_button(
				frm.doc.test_report ? __("Replace Test Report PDF") : __("Upload Test Report PDF"),
				() => instacertify.open_sample_report_upload(frm),
				__("Report")
			);

			if (frm.doc.test_report) {
				frm.add_custom_button(__("View Report PDF"), () => {
					window.open(frm.doc.test_report, "_blank");
				}, __("Report"));
				frm.add_custom_button(__("Delete Test Report"), () => {
					frappe.confirm(
						__("Delete the uploaded PDF report? You can upload a new one after."),
						() => {
							frappe.call({
								method: "instacertify.testing.events.delete_sample_report",
								args: { sample: frm.doc.name },
								freeze: true,
								callback() {
									frm.reload_doc();
									frappe.show_alert({
										message: __("Report deleted — status back to Report Available"),
										indicator: "orange",
									});
								},
							});
						}
					);
				}, __("Report"));
			}

			// Auto-prompt upload when landing on Report Available with no file
			if (frm.doc.status === "Report Available" && !frm.doc.test_report && !frm._ic_report_prompted) {
				frm._ic_report_prompted = true;
				setTimeout(() => instacertify.open_sample_report_upload(frm), 400);
			}
		}

		instacertify.render_sample_report_actions(frm);

		if (frm.doc.test_report) {
			frm.dashboard.add_comment(
				__(
					"Test report PDF on file{0}. Visible in Customer → Data Drive / Project Records.",
					[
						frm.doc.report_uploaded_on
							? ` (${frm.doc.report_uploaded_on})`
							: "",
					]
				),
				"blue",
				true
			);
		}
	},
	test_report(frm) {
		// Direct attach on the form also stamps + ingests via DocType validate/on_update
		if (!frm.doc.test_report || frm.is_new()) return;
		const name = String(frm.doc.test_report).split("?")[0].toLowerCase();
		if (!name.endsWith(".pdf")) {
			frappe.msgprint(__("Please upload a PDF file for the test report."));
			frm.set_value("test_report", "");
			return;
		}
		if (frm.doc.status === "Report Available") {
			frappe.show_alert({
				message: __("Save to stamp date/time and push report to customer records"),
				indicator: "blue",
			});
		}
	},
});

instacertify.pdf_attach_options = Object.assign({}, instacertify.attach_options || {}, {
	restrictions: {
		allowed_file_types: [".pdf", "application/pdf"],
	},
});

instacertify.open_sample_report_upload = function (frm) {
	const d = new frappe.ui.Dialog({
		title: frm.doc.test_report
			? __("Replace Test Report PDF")
			: __("Upload Test Report PDF"),
		fields: [
			{
				fieldname: "help",
				fieldtype: "HTML",
				options: `<p class="text-muted">${__(
					"Attach the lab test report as a <b>PDF</b> only. It will be saved to Customer records with date & time. You can replace or delete it later."
				)}</p>`,
			},
			{
				fieldname: "test_report",
				fieldtype: "Attach",
				label: __("Test Report PDF"),
				reqd: 1,
				description: __("PDF only — My Device or File Library."),
				options: instacertify.pdf_attach_options,
			},
		],
		primary_action_label: frm.doc.test_report ? __("Replace") : __("Upload"),
		primary_action(values) {
			const file_url =
				(d.get_value && d.get_value("test_report")) ||
				(values && values.test_report) ||
				"";
			if (!file_url) {
				frappe.msgprint(__("Please attach a PDF file first."));
				return;
			}
			if (!String(file_url).split("?")[0].toLowerCase().endsWith(".pdf")) {
				frappe.msgprint(__("Test report must be a PDF file (.pdf)."));
				return;
			}
			frappe.call({
				method: "instacertify.testing.events.upload_sample_report",
				args: { sample: frm.doc.name, file_url },
				freeze: true,
				freeze_message: __("Saving PDF report to customer records…"),
				callback(r) {
					d.hide();
					const m = r.message || {};
					frappe.msgprint({
						title: __("Report uploaded"),
						indicator: "green",
						message: __(
							"PDF report saved on {0}. Available in Customer records. Use Report → Replace or Delete to modify.",
							[m.report_uploaded_on || __("now")]
						),
					});
					frm.reload_doc();
				},
			});
		},
	});
	d.show();
	if (instacertify.add_file_manager_hint) {
		instacertify.add_file_manager_hint(d, "test_report");
	}
};

instacertify.render_sample_report_actions = function (frm) {
	if (!frm.fields_dict.report_actions_html) return;
	const url = frm.doc.test_report;
	const status = frm.doc.status;
	if (
		!["Report Available", "Report Uploaded", "Report Shared with Customer"].includes(status) &&
		!url
	) {
		frm.fields_dict.report_actions_html.$wrapper.empty();
		return;
	}
	const buttons = [];
	if (!url) {
		buttons.push(
			`<button type="button" class="btn btn-primary btn-sm ic-upload-report-pdf">${__(
				"Upload Test Report PDF"
			)}</button>`
		);
	} else {
		buttons.push(
			`<a class="btn btn-default btn-sm" href="${frappe.utils.escape_html(
				url
			)}" target="_blank" rel="noopener">${__("Open PDF")}</a>`
		);
		buttons.push(
			`<button type="button" class="btn btn-default btn-sm ic-replace-report-pdf">${__(
				"Replace PDF"
			)}</button>`
		);
		buttons.push(
			`<button type="button" class="btn btn-danger btn-sm ic-delete-report-pdf">${__(
				"Delete PDF"
			)}</button>`
		);
	}
	const meta = url
		? `<div class="text-muted" style="margin-top:6px;font-size:12px;">${__(
				"Uploaded on {0} by {1}",
				[
					frappe.datetime.str_to_user(frm.doc.report_uploaded_on) || "—",
					frm.doc.report_uploaded_by || "—",
				]
		  )}</div>`
		: `<div class="text-muted" style="margin-top:6px;font-size:12px;">${__(
				"No report yet — PDF required"
		  )}</div>`;
	frm.fields_dict.report_actions_html.$wrapper.html(
		`<div class="ic-report-actions" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">${buttons.join(
			""
		)}</div>${meta}`
	);
	frm.fields_dict.report_actions_html.$wrapper
		.find(".ic-upload-report-pdf, .ic-replace-report-pdf")
		.on("click", () => instacertify.open_sample_report_upload(frm));
	frm.fields_dict.report_actions_html.$wrapper.find(".ic-delete-report-pdf").on("click", () => {
		frappe.confirm(__("Delete the uploaded PDF report?"), () => {
			frappe.call({
				method: "instacertify.testing.events.delete_sample_report",
				args: { sample: frm.doc.name },
				freeze: true,
				callback() {
					frm.reload_doc();
				},
			});
		});
	});
};

// Opportunity — raise ticket from deal context
frappe.ui.form.on("Opportunity", {
	refresh(frm) {
		if (frm.is_new()) return;
		instacertify.add_helpdesk_buttons(frm, {
			opportunity: frm.doc.name,
			customer: frm.doc.opportunity_from === "Customer" ? frm.doc.party_name : null,
			lead: frm.doc.opportunity_from === "Lead" ? frm.doc.party_name : null,
			channel: "Internal",
			subject: frm.doc.title || `Opportunity ${frm.doc.name}`,
		});
	},
});

// --- Project Progress Tracker (saved editable log) ---
instacertify.PROJECT_STAGES = [
	"Project Initiated",
	"Customer Documents Pending",
	"Documents Under Review",
	"Application Submitted",
	"Sample Awaited",
	"Sample Received",
	"Sample Dispatched to Laboratory",
	"Testing in Progress",
	"Report Awaited",
	"Report Available",
	"Certification in Progress",
	"Certificate Available",
	"Delivered to Customer",
	"Project Completed",
];

instacertify.render_project_progress_tracker = function (frm) {
	if (!frm.fields_dict.ic_progress_html) return;

	const stages = instacertify.PROJECT_STAGES;
	const current = frm.doc.ic_project_stage;
	const idx = stages.indexOf(current);
	let stages_html = '<div class="ic-stage-tracker">';
	stages.forEach((s, i) => {
		let cls = "stage";
		if (i < idx) cls += " done";
		if (i === idx) cls += " active";
		stages_html += `<span class="${cls}">${frappe.utils.escape_html(s)}</span>`;
	});
	stages_html += "</div>";
	stages_html += `<div class="ic-progress" style="margin-top:12px;"><span style="width:${
		frm.doc.ic_progress_percentage || 0
	}%"></span></div>`;
	stages_html += `<div class="text-muted" style="font-size:12px;margin-top:4px;">${__(
		"Progress"
	)}: <b>${frappe.utils.escape_html(String(frm.doc.ic_progress_percentage || 0))}%</b>`;
	if (frm.doc.ic_pending_action) {
		stages_html += ` · ${__("Pending")}: ${frappe.utils.escape_html(frm.doc.ic_pending_action)}`;
	}
	stages_html += "</div>";

	const log_shell = frm.is_new()
		? `<div class="ic-progress-log"><div class="text-muted">${__(
				"Save the project to start the Progress Log."
		  )}</div></div>`
		: `<div class="ic-progress-log" id="ic-progress-log-${frappe.utils.escape_html(frm.doc.name)}">
			<div class="ic-progress-log-head">
				<div>
					<strong>${__("Progress Log")}</strong>
					<span class="text-muted"> · ${__("Saved history — add or edit entries anytime")}</span>
				</div>
				<button type="button" class="btn btn-xs btn-primary ic-progress-add">${__("Add entry")}</button>
			</div>
			<div class="ic-progress-log-body"><div class="text-muted">${__("Loading…")}</div></div>
		</div>`;

	frm.set_df_property("ic_progress_html", "options", stages_html + log_shell);

	if (frm.is_new()) return;

	const $host = frm.fields_dict.ic_progress_html.$wrapper;
	$host.find(".ic-progress-add").off("click").on("click", () => {
		instacertify.open_progress_log_dialog(frm);
	});
	instacertify.load_project_progress_log(frm);
};

instacertify.load_project_progress_log = function (frm) {
	const $body = $(`#ic-progress-log-${frm.doc.name} .ic-progress-log-body`);
	if (!$body.length) return;
	frappe.call({
		method: "instacertify.project.progress.get_progress_log",
		args: { project: frm.doc.name, limit: 80 },
		callback(r) {
			const entries = (r.message && r.message.entries) || [];
			if (!entries.length) {
				$body.html(
					`<div class="ic-progress-log-empty text-muted">${__(
						"No progress log yet. Click Add entry to record stage notes, blockers, or milestones."
					)}</div>`
				);
				return;
			}
			$body.html(
				entries
					.map((e) => {
						const pct =
							e.progress_percentage || e.progress_percentage === 0
								? `${frappe.utils.escape_html(String(e.progress_percentage))}%`
								: "";
						const stage = e.project_stage
							? `<span class="ic-progress-pill">${frappe.utils.escape_html(e.project_stage)}</span>`
							: "";
						const when = e.update_date
							? frappe.datetime.str_to_user(e.update_date)
							: "";
						const plain = frappe.utils.escape_html((e.plain || "").slice(0, 280));
						const pending = e.pending_action
							? `<div class="ic-progress-pending">${__("Pending")}: ${frappe.utils.escape_html(
									e.pending_action
							  )}</div>`
							: "";
						const attach = e.attachment
							? ` <a href="${frappe.utils.escape_html(
									e.attachment
							  )}" target="_blank" rel="noopener">${__("Attachment")}</a>`
							: "";
						return `<div class="ic-progress-entry" data-name="${frappe.utils.escape_html(e.name)}">
							<div class="ic-progress-entry-top">
								<div class="ic-progress-entry-title">${frappe.utils.escape_html(e.subject || e.name)}</div>
								<div class="ic-progress-entry-actions">
									<button type="button" class="btn btn-xs btn-default ic-progress-edit">${__("Edit")}</button>
									<button type="button" class="btn btn-xs btn-default ic-progress-open">${__("Open")}</button>
								</div>
							</div>
							<div class="ic-progress-entry-meta">
								${frappe.utils.escape_html(when)}
								${e.updated_by_name ? ` · ${frappe.utils.escape_html(e.updated_by_name)}` : ""}
								${pct ? ` · ${pct}` : ""}
								${stage}
							</div>
							${plain ? `<div class="ic-progress-entry-body">${plain}${attach}</div>` : attach ? `<div>${attach}</div>` : ""}
							${pending}
						</div>`;
					})
					.join("")
			);
			$body.find(".ic-progress-edit").on("click", function () {
				const name = $(this).closest(".ic-progress-entry").data("name");
				const entry = entries.find((x) => x.name === name);
				instacertify.open_progress_log_dialog(frm, entry);
			});
			$body.find(".ic-progress-open").on("click", function () {
				const name = $(this).closest(".ic-progress-entry").data("name");
				frappe.set_route("Form", "IC Project Update", name);
			});
		},
	});
};

instacertify.open_progress_log_dialog = function (frm, entry) {
	if (frm.is_new()) {
		frappe.msgprint(__("Save the project first."));
		return;
	}
	entry = entry || {};
	const is_edit = !!entry.name;
	const d = new frappe.ui.Dialog({
		title: is_edit ? __("Edit Progress Log Entry") : __("Add Progress Log Entry"),
		size: "large",
		fields: [
			{
				fieldname: "subject",
				fieldtype: "Data",
				label: __("Subject"),
				reqd: 1,
				default: entry.subject || "",
			},
			{
				fieldname: "update_date",
				fieldtype: "Datetime",
				label: __("Update Date"),
				default: entry.update_date || frappe.datetime.now_datetime(),
			},
			{ fieldtype: "Column Break" },
			{
				fieldname: "project_stage",
				fieldtype: "Select",
				label: __("Project Stage"),
				options: ["", ...instacertify.PROJECT_STAGES].join("\n"),
				default: entry.project_stage || frm.doc.ic_project_stage || "",
			},
			{
				fieldname: "progress_percentage",
				fieldtype: "Percent",
				label: __("Progress %"),
				default:
					entry.progress_percentage != null && entry.progress_percentage !== ""
						? entry.progress_percentage
						: frm.doc.ic_progress_percentage || 0,
			},
			{
				fieldname: "pending_action",
				fieldtype: "Data",
				label: __("Pending Action"),
				default: entry.pending_action || frm.doc.ic_pending_action || "",
			},
			{ fieldtype: "Section Break" },
			{
				fieldname: "remarks",
				fieldtype: "Text Editor",
				label: __("Notes / Narration"),
				default: entry.remarks || "",
			},
			{
				fieldname: "attachment",
				fieldtype: "Attach",
				label: __("Attachment"),
				default: entry.attachment || "",
			},
			{
				fieldname: "apply_to_project",
				fieldtype: "Check",
				label: __("Apply stage / progress / pending action to Project"),
				default: 1,
			},
		],
		primary_action_label: __("Save to Progress Log"),
		primary_action(values) {
			frappe.call({
				method: "instacertify.project.progress.save_progress_entry",
				args: {
					project: frm.doc.name,
					name: entry.name || null,
					subject: values.subject,
					remarks: values.remarks,
					project_stage: values.project_stage,
					progress_percentage: values.progress_percentage,
					pending_action: values.pending_action,
					update_date: values.update_date,
					attachment: values.attachment,
					apply_to_project: values.apply_to_project ? 1 : 0,
				},
				freeze: true,
				freeze_message: __("Saving progress log…"),
				callback() {
					d.hide();
					frappe.show_alert({ message: __("Progress log saved"), indicator: "green" });
					frm.reload_doc();
				},
			});
		},
	});
	if (is_edit && frappe.model.can_delete("IC Project Update")) {
		d.set_secondary_action(__("Delete"), () => {
			frappe.confirm(__("Delete this progress log entry?"), () => {
				frappe.call({
					method: "instacertify.project.progress.delete_progress_entry",
					args: { name: entry.name },
					freeze: true,
					callback() {
						d.hide();
						frappe.show_alert({ message: __("Entry deleted"), indicator: "orange" });
						instacertify.load_project_progress_log(frm);
					},
				});
			});
		});
	}
	d.show();
};

// --- Project team chat / collaboration ---
instacertify.render_project_chat_panel = function (frm) {
	if (frm.is_new() || !frm.fields_dict.ic_progress_html) return;
	const wrap_id = "ic-project-chat-inline";
	let host = frm.fields_dict.ic_progress_html.$wrapper;
	if (!host || !host.length) return;
	if (!host.find("#" + wrap_id).length) {
		host.append(`
			<div id="${wrap_id}" class="ic-project-chat">
				<div class="ic-project-chat-head">
					<div>
						<strong>${__("Team chat")}</strong>
						<span class="text-muted"> · ${__("Discuss this project with teammates")}</span>
					</div>
					<a href="/app/team-collaboration" class="btn btn-xs btn-default">${__("All project chats")}</a>
				</div>
				<div class="ic-project-chat-log" id="ic-project-chat-log-${frm.doc.name}"></div>
				<div class="ic-project-chat-compose">
					<textarea class="form-control" rows="2" placeholder="${__("Write a message…")}"></textarea>
					<button class="btn btn-primary btn-sm ic-chat-send">${__("Send")}</button>
				</div>
			</div>
		`);
		host.find(".ic-chat-send").on("click", () => {
			const $ta = host.find("textarea");
			const message = ($ta.val() || "").trim();
			if (!message) return;
			frappe.call({
				method: "instacertify.collaboration.api.post_project_message",
				args: { project: frm.doc.name, message },
				freeze: true,
				callback() {
					$ta.val("");
					instacertify.load_project_chat(frm);
				},
			});
		});
	}
	instacertify.load_project_chat(frm);
};

instacertify.load_project_chat = function (frm) {
	const $log = $(`#ic-project-chat-log-${frm.doc.name}`);
	if (!$log.length) return;
	frappe.call({
		method: "instacertify.collaboration.api.get_project_messages",
		args: { project: frm.doc.name, limit: 60 },
		callback(r) {
			const rows = (r.message && r.message.messages) || [];
			if (!rows.length) {
				$log.html(`<div class="text-muted">${__("No messages yet — start the conversation.")}</div>`);
				return;
			}
			$log.html(
				rows
					.map((m) => {
						const mine = m.is_mine ? "mine" : "";
						const attach = m.attachment
							? ` <a href="${frappe.utils.escape_html(m.attachment)}" target="_blank">${__("Attachment")}</a>`
							: "";
						return `<div class="ic-chat-bubble ${mine}">
							<div class="ic-chat-meta">${frappe.utils.escape_html(m.sender_name || m.sender || "")} · ${frappe.utils.escape_html(m.time_label || "")}</div>
							<div class="ic-chat-body">${m.message || frappe.utils.escape_html(m.plain || "")}${attach}</div>
						</div>`;
					})
					.join("")
			);
			$log.scrollTop($log[0].scrollHeight);
		},
	});
};

instacertify.open_project_document_share_dialog = function (frm) {
	if (!frm.doc.customer) {
		frappe.msgprint({
			title: __("Customer required"),
			message: __("Set a Customer on this project before sharing a document list."),
			indicator: "orange",
		});
		return;
	}

	const d = new frappe.ui.Dialog({
		title: __("Generate / Share Document List with Customer"),
		size: "large",
		fields: [
			{
				fieldtype: "HTML",
				fieldname: "intro",
				options: `<p class="text-muted">${__(
					"Pick a document checklist from the dropdown (or leave blank for the default list). This generates the share link for the customer."
				)}</p>`,
			},
			{
				fieldname: "title",
				fieldtype: "Data",
				label: __("List title"),
				default: __("Documents for {0}", [frm.doc.project_name || frm.doc.name]),
			},
			{
				fieldname: "template",
				fieldtype: "Link",
				label: __("Document checklist (dropdown)"),
				options: "IC Document Checklist Template",
				get_query() {
					return { filters: { is_active: 1 } };
				},
				description: __("Select from saved document lists — e.g. BIS Certification Documents"),
			},
			{
				fieldname: "preview_html",
				fieldtype: "HTML",
				label: __("Documents in selected list"),
			},
			{
				fieldname: "force_new",
				fieldtype: "Check",
				label: __("Always create a new document request"),
				default: 0,
			},
			{
				fieldname: "replace_items",
				fieldtype: "Check",
				label: __("Replace document list with selected checklist"),
				default: 1,
			},
		],
		primary_action_label: __("Generate & Share Link"),
		primary_action(values) {
			frappe.call({
				method: "instacertify.documents.api.create_document_request_for_project",
				args: {
					project: frm.doc.name,
					title: values.title,
					template: values.template || null,
					force_new: values.force_new ? 1 : 0,
					replace_items: values.replace_items ? 1 : 0,
				},
				freeze: true,
				freeze_message: __("Generating document list…"),
				callback(r) {
					const m = r.message || {};
					const url = m.url;
					const docs = m.documents || [];
					const rows = docs
						.map(
							(x, i) =>
								`<tr><td>${i + 1}</td><td>${frappe.utils.escape_html(
									x.document_name || ""
								)}</td><td>${frappe.utils.escape_html(
									x.category || ""
								)}</td><td>${x.is_mandatory ? __("Yes") : __("No")}</td></tr>`
						)
						.join("");
					d.hide();
					frappe.msgprint({
						title: __("Document list shared with customer"),
						message: `
							<p>${__("Share this link so the customer can upload the documents:")}</p>
							<p><a href="${frappe.utils.escape_html(url)}" target="_blank" rel="noopener"><b>${frappe.utils.escape_html(
							url
						)}</b></a></p>
							<p class="text-muted">${__("Request")}: ${frappe.utils.escape_html(m.document_request || "")}</p>
							<table class="table table-bordered" style="margin-top:12px;">
								<thead><tr><th>#</th><th>${__("Document")}</th><th>${__("Category")}</th><th>${__(
							"Mandatory"
						)}</th></tr></thead>
								<tbody>${rows || `<tr><td colspan="4">${__("No documents")}</td></tr>`}</tbody>
							</table>
						`,
						indicator: "green",
					});
					if (url && navigator.clipboard) {
						navigator.clipboard.writeText(url).catch(() => {});
						frappe.show_alert({ message: __("Link copied"), indicator: "green" });
					}
					if (m.document_request) {
						frappe.set_route("Form", "IC Document Request", m.document_request);
					}
				},
			});
		},
	});

	const render_preview = (template) => {
		const $wrap = $(d.fields_dict.preview_html.wrapper);
		if (!template) {
			$wrap.html(
				`<p class="text-muted">${__(
					"No checklist selected — a default document list will be used."
				)}</p>`
			);
			return;
		}
		$wrap.html(`<p class="text-muted">${__("Loading…")}</p>`);
		frappe.call({
			method: "instacertify.documents.api.preview_checklist_template",
			args: { template },
			callback(r) {
				const items = (r.message && r.message.items) || [];
				if (!items.length) {
					$wrap.html(`<p class="text-muted">${__("This checklist has no documents.")}</p>`);
					return;
				}
				const rows = items
					.map(
						(x, i) =>
							`<tr><td>${i + 1}</td><td>${frappe.utils.escape_html(
								x.document_name || ""
							)}</td><td>${frappe.utils.escape_html(x.category || "")}</td><td>${
								x.is_mandatory ? __("Yes") : __("No")
							}</td></tr>`
					)
					.join("");
				$wrap.html(`
					<table class="table table-bordered table-condensed" style="margin:0;">
						<thead><tr><th>#</th><th>${__("Document")}</th><th>${__("Category")}</th><th>${__(
					"Mandatory"
				)}</th></tr></thead>
						<tbody>${rows}</tbody>
					</table>
				`);
			},
		});
	};

	d.fields_dict.template.df.onchange = () => {
		render_preview(d.get_value("template"));
	};
	d.show();
	render_preview(null);
};

instacertify.open_project_chat = function (frm) {
	const d = new frappe.ui.Dialog({
		title: __("Team chat — {0}", [frm.doc.project_name || frm.doc.name]),
		size: "large",
		fields: [{ fieldtype: "HTML", fieldname: "chat_html" }],
	});
	d.show();
	const $body = $(d.fields_dict.chat_html.wrapper);
	$body.html(`
		<div class="ic-project-chat dialog">
			<div class="ic-project-chat-log" id="ic-chat-dialog-log"></div>
			<div class="ic-project-chat-compose">
				<textarea class="form-control" rows="3" placeholder="${__("Write a message…")}"></textarea>
				<button class="btn btn-primary btn-sm" id="ic-chat-dialog-send">${__("Send")}</button>
			</div>
		</div>
	`);
	const refresh = () => {
		frappe.call({
			method: "instacertify.collaboration.api.get_project_messages",
			args: { project: frm.doc.name, limit: 100 },
			callback(r) {
				const $log = $body.find("#ic-chat-dialog-log");
				const rows = (r.message && r.message.messages) || [];
				$log.html(
					rows.length
						? rows
								.map((m) => {
									const mine = m.is_mine ? "mine" : "";
									return `<div class="ic-chat-bubble ${mine}">
										<div class="ic-chat-meta">${frappe.utils.escape_html(m.sender_name || m.sender || "")} · ${frappe.utils.escape_html(m.time_label || "")}</div>
										<div class="ic-chat-body">${m.message || frappe.utils.escape_html(m.plain || "")}</div>
									</div>`;
								})
								.join("")
						: `<div class="text-muted">${__("No messages yet.")}</div>`
				);
				$log.scrollTop($log[0].scrollHeight);
			},
		});
	};
	$body.find("#ic-chat-dialog-send").on("click", () => {
		const message = ($body.find("textarea").val() || "").trim();
		if (!message) return;
		frappe.call({
			method: "instacertify.collaboration.api.post_project_message",
			args: { project: frm.doc.name, message },
			callback() {
				$body.find("textarea").val("");
				refresh();
				instacertify.load_project_chat(frm);
			},
		});
	});
	refresh();
};

// --- Team calendar / Event sessions ---
frappe.ui.form.on("Event", {
	refresh(frm) {
		if (frm.is_new()) {
			if (!frm.doc.event_category) frm.set_value("event_category", "Meeting");
			if (frm.doc.send_reminder == null) frm.set_value("send_reminder", 1);
			if (frm.fields_dict.ic_notify_minutes && !frm.doc.ic_notify_minutes) {
				frm.set_value("ic_notify_minutes", 30);
			}
		}
		frm.add_custom_button(__("Add Team Members"), () => {
			instacertify.pick_team_participants(frm);
		}, __("Participants"));
		frm.add_custom_button(__("Open Calendar View"), () => {
			frappe.set_route("List", "Event", "Calendar");
		}, __("View"));
	},
});

instacertify.pick_team_participants = function (frm) {
	frappe.call({
		method: "instacertify.calendar.events.get_team_users",
		callback(r) {
			const users = r.message || [];
			const d = new frappe.ui.Dialog({
				title: __("Add teammates to this session"),
				fields: [
					{
						fieldname: "users",
						fieldtype: "MultiCheck",
						label: __("Team members"),
						options: users.map((u) => ({
							label: `${u.full_name || u.name} (${u.name})`,
							value: u.name,
							checked: false,
						})),
						columns: 1,
					},
				],
				primary_action_label: __("Add"),
				primary_action(values) {
					const selected = values.users || [];
					const existing = new Set(
						(frm.doc.event_participants || [])
							.filter((p) => p.reference_doctype === "User")
							.map((p) => p.reference_docname)
					);
					selected.forEach((user) => {
						if (existing.has(user)) return;
						frm.add_child("event_participants", {
							reference_doctype: "User",
							reference_docname: user,
							email: user,
						});
					});
					frm.refresh_field("event_participants");
					d.hide();
					frappe.show_alert({ message: __("Participants added — save to notify them"), indicator: "green" });
				},
			});
			d.show();
		},
	});
};

instacertify.schedule_team_session = function () {
	frappe.call({
		method: "instacertify.calendar.events.get_team_users",
		callback(r) {
			const users = r.message || [];
			const start = moment().add(1, "hour").startOf("hour");
			const d = new frappe.ui.Dialog({
				title: __("Schedule team session"),
				fields: [
					{ fieldname: "subject", fieldtype: "Data", label: __("Subject"), reqd: 1 },
					{ fieldname: "starts_on", fieldtype: "Datetime", label: __("Starts on"), reqd: 1, default: start.format("YYYY-MM-DD HH:mm:ss") },
					{ fieldname: "ends_on", fieldtype: "Datetime", label: __("Ends on"), default: start.clone().add(1, "hour").format("YYYY-MM-DD HH:mm:ss") },
					{ fieldname: "location", fieldtype: "Data", label: __("Location / Meet link") },
					{
						fieldname: "event_type",
						fieldtype: "Select",
						label: __("Visibility"),
						options: "Public\nPrivate",
						default: "Public",
						description: __("Public = visible on team calendar. Private = participants only."),
					},
					{
						fieldname: "participants",
						fieldtype: "MultiCheck",
						label: __("Book for teammates"),
						options: users.map((u) => ({
							label: `${u.full_name || u.name}`,
							value: u.name,
							checked: false,
						})),
						columns: 1,
					},
					{ fieldname: "description", fieldtype: "Small Text", label: __("Notes") },
				],
				primary_action_label: __("Book session"),
				primary_action(values) {
					frappe.call({
						method: "instacertify.calendar.events.create_team_session",
						args: {
							subject: values.subject,
							starts_on: values.starts_on,
							ends_on: values.ends_on,
							location: values.location,
							event_type: values.event_type,
							description: values.description,
							participants: values.participants || [],
						},
						freeze: true,
						freeze_message: __("Booking session…"),
						callback(res) {
							d.hide();
							const name = res.message && res.message.name;
							frappe.show_alert({
								message: __("Session booked. Participants get a 30‑minute reminder before start."),
								indicator: "green",
							});
							if (name) frappe.set_route("Form", "Event", name);
						},
					});
				},
			});
			d.show();
		},
	});
};

// Home dashboard: Schedule session link
$(document).on("click", "a.ic-schedule-session", function (e) {
	e.preventDefault();
	if (instacertify.schedule_team_session) {
		instacertify.schedule_team_session();
	} else {
		frappe.new_doc("Event");
	}
});

frappe.listview_settings["IC Testing Request"] = {
	add_fields: ["library_buying_price", "suggested_selling_price", "price_currency"],
	onload(listview) {
		listview.page.add_actions_menu_item(__("Edit Price"), () => {
			const selected = listview.get_checked_items();
			if (!selected.length) {
				frappe.msgprint(__("Select one Testing Request first."));
				return;
			}
			const row = selected[0];
			instacertify.edit_testing_request_prices(row.name, {
				library_buying_price: row.library_buying_price,
				suggested_selling_price: row.suggested_selling_price,
				price_currency: row.price_currency || "INR",
				on_save() {
					listview.refresh();
				},
			});
		});
	},
	button: {
		show(doc) {
			return true;
		},
		get_label() {
			return __("Edit Price");
		},
		get_description(doc) {
			return __("Edit buying / selling / currency");
		},
		action(doc) {
			instacertify.edit_testing_request_prices(doc.name, {
				library_buying_price: doc.library_buying_price,
				suggested_selling_price: doc.suggested_selling_price,
				price_currency: doc.price_currency || "INR",
			});
		},
	},
};

/* ==========================================================================
   Guided Lead -> Quote -> Document Collection -> Project Delivery Flow
   Library-driven, low-logic next-step actions & team alignment everywhere
   ========================================================================== */

instacertify._fetch_workflow_context = function (doctype, name, cb) {
	frappe.call({
		method: "instacertify.crm.workflow.get_workflow_context",
		args: { doctype, name },
		callback(r) {
			cb((r && r.message) || {});
		},
	});
};

instacertify._render_doc_pack_preview_html = function (templates, selectedName) {
	const row = (templates || []).find((t) => t.name === selectedName);
	if (!row) {
		return `<div class="ic-flow-hint">${__(
			"Select a certification document pack from the library to preview required uploads and data fields."
		)}</div>`;
	}
	const esc = frappe.utils.escape_html;
	const items = row.items || [];
	const uploads = items.filter((i) => i.entry_type !== "Fill Field");
	const fills = items.filter((i) => i.entry_type === "Fill Field");
	const previewRows = items
		.slice(0, 6)
		.map((i) => {
			const isFill = i.entry_type === "Fill Field";
			return `<li><span class="ic-doclib-badge ${isFill ? "is-fill" : "is-upload"}">${
				isFill ? __("Fill") : __("Upload")
			}</span><span>${esc(i.document_name || "")}${i.is_mandatory ? " *" : ""}</span></li>`;
		})
		.join("");
	const more =
		items.length > 6
			? `<div class="ic-flow-hint" style="margin-top:6px;">${__("+{0} more checklist item(s)", [
					items.length - 6,
			  ])}</div>`
			: "";
	return `
		<div class="ic-doc-dlg-preview">
			<div class="ic-doc-dlg-preview-head">
				<strong>${esc(row.display_name || row.template_name || row.name)}</strong>
				<span>${esc(row.category || "General")} · ${__("{0} uploads · {1} fields", [
					uploads.length,
					fills.length,
				])}</span>
			</div>
			${row.notes ? `<p class="ic-doc-dlg-preview-desc">${esc(row.notes)}</p>` : ""}
			<ul class="ic-flow-preview-list">${previewRows}</ul>
			${more}
		</div>
	`;
};

instacertify._render_quote_template_preview_html = function (templates, selectedName) {
	const row = (templates || []).find((t) => t.name === selectedName);
	if (!row) {
		return `<div class="ic-flow-hint">${__(
			"Choose a pre-formatted Quote Template from the library, or leave blank to start a standard quotation."
		)}</div>`;
	}
	const esc = frappe.utils.escape_html;
	return `
		<div class="ic-doc-dlg-preview">
			<div class="ic-doc-dlg-preview-head">
				<strong>${esc(row.display_name || row.template_name || row.name)}</strong>
				<span>${esc(row.quotation_type || "Consulting")}${
					row.service_family ? ` · ${esc(row.service_family)}` : ""
				}</span>
			</div>
			${
				row.service_name
					? `<p class="ic-doc-dlg-preview-desc">${__("Service")}: <b>${esc(row.service_name)}</b></p>`
					: ""
			}
			<div class="ic-flow-hint">${__(
				"Auto-fills deliverables, terms, timelines, commercials, and print format from this library template."
			)}</div>
		</div>
	`;
};

instacertify._show_kickoff_result_dialog = function (title, res) {
	const esc = frappe.utils.escape_html;
	const docUrl = (res && (res.doc_share_url || res.url || res.share_url)) || "";
	const waText = docUrl
		? encodeURIComponent(
				`Hello, thank you for confirming with Instacertify! Please upload the required certification documents and fill your details using this secure link:\n${docUrl}`
		  )
		: "";
	const summaryChips = [];
	if (res.project) {
		summaryChips.push(
			`<div class="ic-flow-result-row"><span>${__("Delivery Project")}</span><b>${esc(
				res.project_name || res.project
			)}</b><a class="btn btn-xs btn-default" href="/app/project/${encodeURIComponent(
				res.project
			)}">${__("Open Project")}</a></div>`
		);
	}
	if (res.document_request) {
		summaryChips.push(
			`<div class="ic-flow-result-row"><span>${__("Document Sheet")}</span><b>${esc(
				res.document_request
			)}</b><a class="btn btn-xs btn-default" href="/app/ic-document-request/${encodeURIComponent(
				res.document_request
			)}">${__("Open Sheet")}</a></div>`
		);
	}
	if (res.invoice) {
		summaryChips.push(
			`<div class="ic-flow-result-row"><span>${__("Draft Invoice")}</span><b>${esc(
				res.invoice
			)}</b><a class="btn btn-xs btn-default" href="/app/sales-invoice/${encodeURIComponent(
				res.invoice
			)}">${__("Open Invoice")}</a></div>`
		);
	}
	if ((res.testing_requests || []).length) {
		summaryChips.push(
			`<div class="ic-flow-result-row"><span>${__("Testing Requests")}</span><b>${esc(
				res.testing_requests.join(", ")
			)}</b><a class="btn btn-xs btn-default" href="/app/testing-samples">${__("Open Testing")}</a></div>`
		);
	}

	const d = new frappe.ui.Dialog({
		title: title || __("Ready for Delivery"),
		fields: [
			{
				fieldtype: "HTML",
				options: `
					<div class="ic-flow-result-list">${summaryChips.join("")}</div>
					${
						docUrl
							? `
								<div style="margin-top:12px;">
									<div style="font-size:12px;font-weight:700;margin-bottom:4px;">${__(
										"Customer Document Collection Portal Link"
									)}</div>
									<div class="ic-share-link-box"><a href="${esc(docUrl)}" target="_blank" rel="noopener">${esc(
										docUrl
									)}</a></div>
									<div class="ic-share-link-actions">
										<button type="button" class="btn btn-primary btn-sm ic-flow-copy-url">${__("Copy Link")}</button>
										<a class="btn btn-default btn-sm" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener">${__(
											"Send via WhatsApp"
										)}</a>
										<a class="btn btn-default btn-sm" href="${esc(docUrl)}" target="_blank" rel="noopener">${__(
											"Open Portal"
										)}</a>
									</div>
								</div>
							`
							: ""
					}
				`,
			},
		],
		primary_action_label: res.project ? __("Open Project") : __("Done"),
		primary_action() {
			d.hide();
			if (res.project) frappe.set_route("Form", "Project", res.project);
		},
	});
	d.$body.find(".ic-flow-copy-url").on("click", () => {
		if (docUrl && navigator.clipboard && navigator.clipboard.writeText) {
			navigator.clipboard.writeText(docUrl).then(() => {
				frappe.show_alert({ message: __("Document portal link copied"), indicator: "green" });
			});
		}
	});
	if (docUrl && navigator.clipboard && navigator.clipboard.writeText) {
		navigator.clipboard.writeText(docUrl).catch(() => {});
	}
	d.show();
};

/** 1-click Quote from Library modal launched from a Lead form or CRM Kanban drawer. */
instacertify.open_lead_quote_from_library = function (leadName, opts) {
	opts = opts || {};
	instacertify._fetch_workflow_context("Lead", leadName, (ctx) => {
		const qTemplates = ctx.quote_templates || [];
		const qOptions = [""]
			.concat(qTemplates.map((t) => t.name))
			.join("\n");
		const suggested = ctx.suggested_quote_template || "";
		const esc = frappe.utils.escape_html;

		const d = new frappe.ui.Dialog({
			title: __("Share Quote from Library"),
			size: "large",
			fields: [
				{
					fieldtype: "HTML",
					options: `<div class="ic-flow-dlg-banner">
						${ctx.source ? `<span class="ic-flow-pill is-source">${__("Source")}: ${esc(ctx.source)}</span>` : ""}
						${ctx.inquiry ? `<span class="ic-flow-pill is-inquiry">${__("Inquiry")}: ${esc(ctx.inquiry)}</span>` : ""}
						${
							suggested
								? `<span class="ic-flow-pill is-suggest">${__("Suggested match pre-selected")}</span>`
								: ""
						}
					</div>`,
				},
				{
					fieldname: "template",
					fieldtype: "Select",
					label: __("Choose Quote Format from Library"),
					options: qOptions,
					default: suggested,
					description: __("Pre-formatted certification & testing quotation templates."),
					onchange() {
						const val = d.get_value("template");
						d.fields_dict.tpl_preview.$wrapper.html(
							instacertify._render_quote_template_preview_html(qTemplates, val)
						);
						const match = qTemplates.find((t) => t.name === val);
						if (match && match.quotation_type) {
							d.set_value("quotation_type", match.quotation_type);
						}
					},
				},
				{
					fieldname: "tpl_preview",
					fieldtype: "HTML",
					options: instacertify._render_quote_template_preview_html(qTemplates, suggested),
				},
				{ fieldtype: "Section Break", label: __("Align & Share") },
				{
					fieldname: "quotation_type",
					fieldtype: "Select",
					label: __("Quotation Type"),
					options: "Consulting\nTesting\nRenewal\nService\nMultiple Products / Multiple Services\nOther",
					default:
						(qTemplates.find((t) => t.name === suggested) || {}).quotation_type || "Consulting",
				},
				{ fieldtype: "Column Break" },
				{
					fieldname: "primary_assignee",
					fieldtype: "Link",
					options: "User",
					label: __("Align Person (Owner)"),
					default: ctx.aligned_primary || frappe.session.user,
				},
				{ fieldtype: "Section Break" },
				{
					fieldname: "share_now",
					fieldtype: "Check",
					label: __("Generate customer portal share link immediately (skip opening draft first)"),
					default: 0,
				},
				{
					fieldname: "handoff_note",
					fieldtype: "Small Text",
					label: __("Quick note for aligned teammate (optional)"),
				},
			],
			primary_action_label: __("Create Quotation"),
			primary_action(values) {
				frappe.call({
					method: "instacertify.crm.workflow.create_quotation_from_lead_library",
					args: {
						lead: leadName,
						template: values.template || null,
						quotation_type: values.quotation_type || "Consulting",
						primary_assignee: values.primary_assignee || null,
						share_now: values.share_now ? 1 : 0,
						handoff_note: values.handoff_note || null,
					},
					freeze: true,
					freeze_message: __("Creating quotation from library…"),
					callback(r) {
						d.hide();
						const res = (r && r.message) || {};
						if (opts.on_done) opts.on_done(res);
						if (opts.frm && typeof opts.frm.reload_doc === "function") opts.frm.reload_doc();
						if (res.url) {
							const wa = encodeURIComponent(
								`Hello, please review your Instacertify quotation (${res.quotation}):\n${res.url}`
							);
							const sd = new frappe.ui.Dialog({
								title: __("Quotation Created & Ready to Share"),
								fields: [
									{
										fieldtype: "HTML",
										options: `
											<p class="text-muted">${__("Quotation {0} is ready for {1}.", [
												esc(res.quotation),
												esc(res.customer_name || ""),
											])}</p>
											<div class="ic-share-link-box"><a href="${esc(res.url)}" target="_blank" rel="noopener">${esc(
												res.url
											)}</a></div>
											<div class="ic-share-link-actions">
												<button type="button" class="btn btn-primary btn-sm ic-ql-copy">${__("Copy Link")}</button>
												<a class="btn btn-default btn-sm" href="https://wa.me/?text=${wa}" target="_blank" rel="noopener">${__(
													"Share via WhatsApp"
												)}</a>
												<a class="btn btn-default btn-sm" href="/app/quotation/${encodeURIComponent(
													res.quotation
												)}">${__("Open Quotation")}</a>
											</div>
										`,
									},
								],
							});
							sd.$body.find(".ic-ql-copy").on("click", () => {
								if (navigator.clipboard && navigator.clipboard.writeText) {
									navigator.clipboard.writeText(res.url).then(() => {
										frappe.show_alert({ message: __("Quotation link copied"), indicator: "green" });
									});
								}
							});
							sd.show();
						} else if (res.quotation) {
							frappe.show_alert({
								message: __("Quotation {0} created from library", [res.quotation]),
								indicator: "green",
							});
							frappe.set_route("Form", "Quotation", res.quotation);
						}
					},
				});
			},
		});
		d.$wrapper.find(".modal-footer").prepend(
			`<button type="button" class="btn btn-default btn-sm ic-browse-qlib" style="margin-right:auto;">${__(
				"Browse Quote Library"
			)}</button>`
		);
		d.$wrapper.find(".ic-browse-qlib").on("click", () => {
			d.hide();
			frappe.set_route("quote-format-library");
		});
		d.show();
	});
};

/** 1-click Start Project directly from a Lead (+ Align Team + Optional Document Collection Pack). */
instacertify.open_start_project_from_lead = function (leadName, opts) {
	opts = opts || {};
	instacertify._fetch_workflow_context("Lead", leadName, (ctx) => {
		const docTemplates = ctx.doc_templates || [];
		const docOptions = [""].concat(docTemplates.map((t) => t.name)).join("\n");
		const suggestedDoc = ctx.suggested_doc_template || "";
		const esc = frappe.utils.escape_html;

		const d = new frappe.ui.Dialog({
			title: __("Start Delivery Project from Lead"),
			size: "large",
			fields: [
				{
					fieldtype: "HTML",
					options: `<div class="ic-flow-dlg-banner">
						${ctx.source ? `<span class="ic-flow-pill is-source">${__("Source")}: ${esc(ctx.source)}</span>` : ""}
						${ctx.inquiry ? `<span class="ic-flow-pill is-inquiry">${__("Inquiry")}: ${esc(ctx.inquiry)}</span>` : ""}
						<span class="ic-flow-pill">${__("Customer record will be linked automatically")}</span>
					</div>`,
				},
				{
					fieldname: "project_name",
					fieldtype: "Data",
					label: __("Project Title (leave blank to auto-name)"),
					default: ctx.inquiry ? `${ctx.inquiry}` : "",
				},
				{ fieldtype: "Column Break" },
				{
					fieldname: "primary_assignee",
					fieldtype: "Link",
					options: "User",
					label: __("Align Primary Owner"),
					default: ctx.aligned_primary || frappe.session.user,
					reqd: 1,
				},
				{ fieldtype: "Section Break", label: __("Ask Customer for Documents Now (Optional)") },
				{
					fieldname: "doc_template",
					fieldtype: "Select",
					label: __("Certification Document Pack from Library"),
					options: docOptions,
					default: suggestedDoc,
					onchange() {
						d.fields_dict.doc_preview.$wrapper.html(
							instacertify._render_doc_pack_preview_html(docTemplates, d.get_value("doc_template"))
						);
					},
				},
				{
					fieldname: "doc_preview",
					fieldtype: "HTML",
					options: instacertify._render_doc_pack_preview_html(docTemplates, suggestedDoc),
				},
				{
					fieldname: "share_docs",
					fieldtype: "Check",
					label: __("Generate customer document upload link right away"),
					default: 1,
					depends_on: "eval:doc.doc_template",
				},
				{
					fieldname: "handoff_note",
					fieldtype: "Small Text",
					label: __("Handoff note for aligned owner (optional)"),
				},
			],
			primary_action_label: __("Start Project"),
			primary_action(values) {
				frappe.call({
					method: "instacertify.crm.workflow.start_project_from_lead",
					args: {
						lead: leadName,
						project_name: values.project_name || null,
						primary_assignee: values.primary_assignee || null,
						doc_template: values.doc_template || null,
						share_docs: values.share_docs ? 1 : 0,
						handoff_note: values.handoff_note || null,
					},
					freeze: true,
					freeze_message: __("Starting project & preparing documents…"),
					callback(r) {
						d.hide();
						const res = (r && r.message) || {};
						if (opts.on_done) opts.on_done(res);
						if (opts.frm && typeof opts.frm.reload_doc === "function") opts.frm.reload_doc();
						instacertify._show_kickoff_result_dialog(__("Project Started"), res);
					},
				});
			},
		});
		d.show();
	});
};

/** 1-click "Customer Accepted -> Kick Off Project + Align Team + Ask Documents" modal on Quotation. */
instacertify.open_quote_accepted_kickoff_dialog = function (frm) {
	if (!frm || !frm.doc || frm.is_new()) {
		frappe.msgprint(__("Save the quotation first."));
		return;
	}
	instacertify._fetch_workflow_context("Quotation", frm.doc.name, (ctx) => {
		const docTemplates = ctx.doc_templates || [];
		const docOptions = [""].concat(docTemplates.map((t) => t.name)).join("\n");
		const suggestedDoc = ctx.suggested_doc_template || "";
		const alreadyAccepted = frm.doc.ic_workflow_status === "Accepted";
		const existingProj = ctx.project || "";
		const esc = frappe.utils.escape_html;

		const d = new frappe.ui.Dialog({
			title: alreadyAccepted
				? __("Kick Off Delivery & Customer Documents")
				: __("Customer Accepted — Kick Off Delivery"),
			size: "large",
			fields: [
				{
					fieldtype: "HTML",
					options: `<div class="ic-flow-dlg-banner">
						<span class="ic-flow-pill is-suggest">${
							alreadyAccepted
								? __("Quotation Accepted")
								: __("Marks Quotation Accepted & launches selected steps")
						}</span>
						${
							existingProj
								? `<span class="ic-flow-pill">${__("Linked Project")}: ${esc(existingProj)}</span>`
								: ""
						}
					</div>`,
				},
				{
					fieldname: "start_project",
					fieldtype: "Check",
					label: existingProj
						? __("Use existing Project ({0})", [existingProj])
						: __("Start Delivery Project (with starter tasks & testing requests)"),
					default: 1,
				},
				{
					fieldname: "primary_assignee",
					fieldtype: "Link",
					options: "User",
					label: __("Align Primary Delivery Owner"),
					default: ctx.aligned_primary || frappe.session.user,
				},
				{ fieldtype: "Column Break" },
				{
					fieldname: "extra_teammate",
					fieldtype: "Link",
					options: "User",
					label: __("Also Align Teammate (optional)"),
				},
				{
					fieldname: "create_invoice",
					fieldtype: "Check",
					label: __("Also create Draft Sales Invoice"),
					default: 0,
				},
				{ fieldtype: "Section Break", label: __("Ask Customer for Certification Documents") },
				{
					fieldname: "doc_template",
					fieldtype: "Select",
					label: __("Select Document Pack from Library"),
					options: docOptions,
					default: suggestedDoc,
					description: __("Pre-formatted certification checklist. Leave blank to skip document request for now."),
					onchange() {
						d.fields_dict.doc_preview.$wrapper.html(
							instacertify._render_doc_pack_preview_html(docTemplates, d.get_value("doc_template"))
						);
					},
				},
				{
					fieldname: "doc_preview",
					fieldtype: "HTML",
					options: instacertify._render_doc_pack_preview_html(docTemplates, suggestedDoc),
				},
				{
					fieldname: "share_docs",
					fieldtype: "Check",
					label: __("Generate customer portal upload link immediately"),
					default: 1,
					depends_on: "eval:doc.doc_template",
				},
				{
					fieldname: "acceptance_note",
					fieldtype: "Small Text",
					label: __("Confirmation / handoff note (optional)"),
					placeholder: __("e.g. Customer confirmed over WhatsApp, urgent BIS timeline…"),
				},
			],
			primary_action_label: __("Confirm & Launch"),
			primary_action(values) {
				const team = [];
				if (values.primary_assignee) team.push(values.primary_assignee);
				if (values.extra_teammate && values.extra_teammate !== values.primary_assignee) {
					team.push(values.extra_teammate);
				}
				frappe.call({
					method: "instacertify.crm.workflow.accept_quotation_and_kickoff",
					args: {
						quotation: frm.doc.name,
						acceptance_note: values.acceptance_note || null,
						start_project: values.start_project ? 1 : 0,
						primary_assignee: values.primary_assignee || null,
						team_users: JSON.stringify(team),
						doc_template: values.doc_template || null,
						share_docs: values.share_docs ? 1 : 0,
						create_invoice: values.create_invoice ? 1 : 0,
					},
					freeze: true,
					freeze_message: __("Launching delivery project & customer checklist…"),
					callback(r) {
						d.hide();
						const res = (r && r.message) || {};
						frm.reload_doc();
						instacertify._show_kickoff_result_dialog(__("Delivery Kicked Off"), res);
					},
				});
			},
		});
		d.$wrapper.find(".modal-footer").prepend(
			`<button type="button" class="btn btn-default btn-sm ic-open-dlib" style="margin-right:auto;">${__(
				"Browse Document Library"
			)}</button>`
		);
		d.$wrapper.find(".ic-open-dlib").on("click", () => {
			d.hide();
			frappe.route_options = { customer: ctx.customer || undefined, project: ctx.project || undefined };
			frappe.set_route("document-collection-library");
		});
		d.show();
	});
};

/** Universal 1-click "Ask Customer for Documents" from Lead, Quotation, Project, or Customer. */
instacertify.open_record_document_request_dialog = function (doctype, name, opts) {
	opts = opts || {};
	instacertify._fetch_workflow_context(doctype, name, (ctx) => {
		const docTemplates = ctx.doc_templates || [];
		const docOptions = docTemplates.map((t) => t.name).join("\n");
		const suggestedDoc = ctx.suggested_doc_template || (docTemplates[0] && docTemplates[0].name) || "";

		const d = new frappe.ui.Dialog({
			title: __("Ask Customer for Documents"),
			size: "large",
			fields: [
				{
					fieldname: "template",
					fieldtype: "Select",
					label: __("Choose Pre-Formatted Pack from Document Library"),
					options: docOptions,
					default: suggestedDoc,
					reqd: 1,
					onchange() {
						const v = d.get_value("template");
						d.fields_dict.doc_preview.$wrapper.html(
							instacertify._render_doc_pack_preview_html(docTemplates, v)
						);
						const match = docTemplates.find((t) => t.name === v);
						if (match) {
							d.set_value("title", __("Documents — {0}", [match.display_name || match.template_name || v]));
						}
					},
				},
				{
					fieldname: "doc_preview",
					fieldtype: "HTML",
					options: instacertify._render_doc_pack_preview_html(docTemplates, suggestedDoc),
				},
				{
					fieldname: "title",
					fieldtype: "Data",
					label: __("Sheet Title"),
					default: suggestedDoc ? __("Documents — {0}", [suggestedDoc]) : "",
				},
				{ fieldtype: "Column Break" },
				{
					fieldname: "align_user",
					fieldtype: "Link",
					options: "User",
					label: __("Align Coordinator to Follow Up"),
					default: ctx.aligned_primary || frappe.session.user,
				},
				{ fieldtype: "Section Break" },
				{
					fieldname: "share",
					fieldtype: "Check",
					label: __("Generate customer portal upload link now"),
					default: 1,
				},
			],
			primary_action_label: __("Create & Get Share Link"),
			primary_action(values) {
				frappe.call({
					method: "instacertify.crm.workflow.request_documents_from_record",
					args: {
						doctype,
						name,
						template: values.template,
						title: values.title || null,
						project: ctx.project || null,
						align_user: values.align_user || null,
						share: values.share ? 1 : 0,
					},
					freeze: true,
					freeze_message: __("Creating customer document checklist…"),
					callback(r) {
						d.hide();
						const res = (r && r.message) || {};
						if (opts.on_done) opts.on_done(res);
						if (opts.frm && typeof opts.frm.reload_doc === "function") opts.frm.reload_doc();
						instacertify._show_kickoff_result_dialog(__("Document Collection Link Ready"), res);
					},
				});
			},
		});
		d.$wrapper.find(".modal-footer").prepend(
			`<button type="button" class="btn btn-default btn-sm ic-open-dlib-full" style="margin-right:auto;">${__(
				"Open Full Document Library"
			)}</button>`
		);
		d.$wrapper.find(".ic-open-dlib-full").on("click", () => {
			d.hide();
			frappe.route_options = { customer: ctx.customer || undefined, project: ctx.project || undefined };
			frappe.set_route("document-collection-library");
		});
		d.show();
	});
};

/** Universal 1-click "Align Teammate" modal for Lead, Quotation, Project, or IC Document Request. */
instacertify.open_align_team_dialog = function (doctype, name, opts) {
	opts = opts || {};
	const d = new frappe.ui.Dialog({
		title: __("Align Teammate — {0}", [name]),
		fields: [
			{
				fieldname: "primary_user",
				fieldtype: "Link",
				options: "User",
				label: __("Primary Person to Align"),
				reqd: 1,
				default: opts.default_user || frappe.session.user,
			},
			{
				fieldname: "support_user",
				fieldtype: "Link",
				options: "User",
				label: __("Additional Teammate (optional)"),
			},
			{
				fieldname: "note",
				fieldtype: "Small Text",
				label: __("What needs to be done? (sent as alert + ToDo)"),
				placeholder: __("e.g. Please share BIS CRS quote or follow up on pending factory license…"),
			},
		],
		primary_action_label: __("Align & Notify"),
		primary_action(values) {
			const users = [values.primary_user];
			if (values.support_user && values.support_user !== values.primary_user) {
				users.push(values.support_user);
			}
			frappe.call({
				method: "instacertify.crm.workflow.align_teammates",
				args: {
					doctype,
					name,
					primary_user: values.primary_user,
					team_users: JSON.stringify(users),
					note: values.note || null,
				},
				freeze: true,
				freeze_message: __("Aligning teammate…"),
				callback(r) {
					d.hide();
					frappe.show_alert({
						message: __("Aligned {0} and sent notification", [values.primary_user]),
						indicator: "green",
					});
					if (opts.on_done) opts.on_done(r && r.message);
					if (opts.frm && typeof opts.frm.reload_doc === "function") opts.frm.reload_doc();
				},
			});
		},
	});
	d.show();
};

/** Guided Next-Step Action Strip rendered cleanly at top of saved Lead forms. */
instacertify.render_lead_flow_bar = function (frm) {
	if (!frm || !frm.doc || frm.is_new() || !frm.$wrapper) return;
	const $host = frm.$wrapper.find(".form-layout").first();
	if (!$host.length) return;
	const source = (frm.doc.ic_lead_source_detail || frm.doc.source || "").trim();
	const inquiry = (frm.doc.ic_project_type || "").trim();
	const stage = (frm.doc.ic_pipeline_stage || "Lead").trim();
	const owner = (frm.doc.ic_assigned_salesperson || frm.doc.owner || "").trim();
	const customer = (frm.doc.customer || "").trim();
	const sig = `${frm.doc.name}|${source}|${inquiry}|${stage}|${owner}|${customer}`;

	let $bar = $host.children(".ic-flow-bar[data-flow='lead']");
	if ($bar.length && $bar.data("sig") === sig) return;
	if (!$bar.length) {
		$bar = $('<div class="ic-flow-bar" data-flow="lead"></div>').prependTo($host);
	}
	$bar.data("sig", sig);

	const esc = frappe.utils.escape_html;
	const steps = [
		{ label: __("Lead"), done: true },
		{ label: __("Quote"), done: ["Quotation", "Order", "Project / Case"].includes(stage) || cint(frm.doc.ic_quote_sent) === 1 },
		{ label: __("Customer"), done: !!customer },
		{ label: __("Delivery"), done: stage === "Project / Case" },
	];

	$bar.html(`
		<div class="ic-flow-bar-left">
			<div class="ic-flow-badges">
				<span class="ic-flow-pill is-source">${__("Source")}: <b>${esc(source || __("Direct"))}</b></span>
				${inquiry ? `<span class="ic-flow-pill is-inquiry">${esc(inquiry)}</span>` : ""}
				<span class="ic-flow-pill">${__("Owner")}: ${esc(owner || "—")}</span>
			</div>
			<div class="ic-flow-stepper">
				${steps
					.map(
						(s) => `<span class="ic-flow-step ${s.done ? "is-done" : ""}">${esc(s.label)}</span>`
					)
					.join('<span class="ic-flow-sep">→</span>')}
			</div>
		</div>
		<div class="ic-flow-bar-actions">
			<button type="button" class="btn btn-primary btn-sm ic-lf-quote">${__("Share Quote")}</button>
			<button type="button" class="btn btn-default btn-sm ic-lf-project">${__("Start Project")}</button>
			<button type="button" class="btn btn-default btn-sm ic-lf-docs">${__("Collect Docs")}</button>
			<button type="button" class="btn btn-default btn-sm ic-lf-align">${__("Align Team")}</button>
		</div>
	`);

	$bar.find(".ic-lf-quote").on("click", () => instacertify.open_lead_quote_from_library(frm.doc.name, { frm }));
	$bar.find(".ic-lf-project").on("click", () => instacertify.open_start_project_from_lead(frm.doc.name, { frm }));
	$bar.find(".ic-lf-docs").on("click", () => instacertify.open_record_document_request_dialog("Lead", frm.doc.name, { frm }));
	$bar.find(".ic-lf-align").on("click", () =>
		instacertify.open_align_team_dialog("Lead", frm.doc.name, { frm, default_user: owner })
	);
};

/** Guided Delivery Command Strip rendered cleanly at top of saved Project forms. */
instacertify.render_project_flow_bar = function (frm) {
	if (!frm || !frm.doc || frm.is_new() || !frm.$wrapper) return;
	const $host = frm.$wrapper.find(".form-layout").first();
	if (!$host.length) return;
	const stage = (frm.doc.ic_project_stage || "Project Initiated").trim();
	const customer = (frm.doc.customer || "").trim();
	const quote = (frm.doc.ic_quotation || "").trim();
	const team = (frm.doc.ic_team_members || []).map((r) => r.full_name || r.user).filter(Boolean);
	const sig = `${frm.doc.name}|${stage}|${customer}|${quote}|${team.join(",")}`;

	let $bar = $host.children(".ic-flow-bar[data-flow='project']");
	if ($bar.length && $bar.data("sig") === sig) return;
	if (!$bar.length) {
		$bar = $('<div class="ic-flow-bar" data-flow="project"></div>').prependTo($host);
	}
	$bar.data("sig", sig);

	const esc = frappe.utils.escape_html;
	$bar.html(`
		<div class="ic-flow-bar-left">
			<div class="ic-flow-badges">
				<span class="ic-flow-pill is-suggest">${esc(stage)}</span>
				${customer ? `<a class="ic-flow-pill" href="/app/customer/${encodeURIComponent(customer)}">${__("Customer")}: ${esc(customer)}</a>` : ""}
				${quote ? `<a class="ic-flow-pill" href="/app/quotation/${encodeURIComponent(quote)}">${__("Quote")}: ${esc(quote)}</a>` : ""}
				${
					team.length
						? `<span class="ic-flow-pill">${__("Team")}: ${esc(team.slice(0, 3).join(", "))}${
								team.length > 3 ? ` +${team.length - 3}` : ""
						  }</span>`
						: ""
				}
			</div>
		</div>
		<div class="ic-flow-bar-actions">
			<button type="button" class="btn btn-primary btn-sm ic-pf-docs">${__("Ask Customer Docs")}</button>
			<button type="button" class="btn btn-default btn-sm ic-pf-align">${__("Align Team")}</button>
			<button type="button" class="btn btn-default btn-sm ic-pf-test">${__("Testing & Samples")}</button>
			<button type="button" class="btn btn-default btn-sm ic-pf-log">${__("Log Update")}</button>
		</div>
	`);

	$bar.find(".ic-pf-docs").on("click", () =>
		instacertify.open_record_document_request_dialog("Project", frm.doc.name, { frm })
	);
	$bar.find(".ic-pf-align").on("click", () =>
		instacertify.open_align_team_dialog("Project", frm.doc.name, {
			frm,
			default_user: frm.doc.ic_assigned_employee || frappe.session.user,
		})
	);
	$bar.find(".ic-pf-test").on("click", () => {
		frappe.route_options = { customer: frm.doc.customer, project: frm.doc.name };
		frappe.set_route("testing-samples");
	});
	$bar.find(".ic-pf-log").on("click", () => {
		if (typeof instacertify.open_progress_log_dialog === "function") {
			instacertify.open_progress_log_dialog(frm);
		}
	});
};

