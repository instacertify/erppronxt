frappe.pages["document-collection-library"].on_page_load = function (wrapper) {
	const page = frappe.ui.make_app_page({
		parent: wrapper,
		title: __("Document Collection Library"),
		single_column: true,
	});

	frappe.breadcrumbs.add({
		label: __("Documents Collection Sheets"),
		route: "/app/ic-document-request",
	});

	page.set_title(__("Document Collection Library"));
	page.main.addClass("ic-doclib-page");

	const CATEGORIES = [
		{ key: "", label: __("All") },
		{ key: "BIS / CRS", label: __("BIS / CRS") },
		{ key: "TEC", label: __("TEC") },
		{ key: "WPC", label: __("WPC") },
		{ key: "EPR", label: __("EPR") },
		{ key: "LMPC", label: __("LMPC") },
		{ key: "BEE", label: __("BEE") },
		{ key: "Testing", label: __("Testing") },
		{ key: "International", label: __("International") },
		{ key: "Renewal", label: __("Renewal") },
		{ key: "General", label: __("General") },
		{ key: "Custom", label: __("Custom") },
	];

	page.main.html(`
		<div class="ic-doclib">
			<header class="ic-doclib-head">
				<div class="ic-doclib-head-copy">
					<div class="ic-doclib-kicker">${__("Certification Checklists")}</div>
					<h1 class="ic-doclib-title">${__("Document Collection Library")}</h1>
					<p class="ic-doclib-sub">${__(
						"Pre-formatted document & data checklists for every certification scheme. Preview or customize once, then Use for Customer to send a live collection portal link."
					)}</p>
				</div>
				<div class="ic-doclib-tools">
					<input type="search" class="form-control ic-doclib-search" id="ic-doclib-search"
						placeholder="${__("Search certification, BIS, WPC, document…")}" />
					<button type="button" class="btn btn-default btn-sm" id="ic-doclib-seed" title="${__(
						"Add any missing standard certification checklists (does not overwrite existing ones)"
					)}">${__("Load Standard Packs")}</button>
					<button type="button" class="btn btn-default btn-sm" id="ic-doclib-sheets">${__("All Sheets")}</button>
					<button type="button" class="btn btn-default btn-sm" id="ic-doclib-new-req">${__("New Request")}</button>
					<button type="button" class="btn btn-primary btn-sm" id="ic-doclib-new">${__("+ New Template")}</button>
				</div>
			</header>

			<div class="ic-doclib-cats" id="ic-doclib-cats" role="tablist"></div>

			<div class="ic-doclib-panel">
				<div class="ic-doclib-panel-head">
					<div>
						<div class="ic-doclib-panel-title" id="ic-doclib-panel-title">${__("All templates")}</div>
						<div class="ic-doclib-panel-sub" id="ic-doclib-panel-sub"></div>
					</div>
					<label class="ic-doclib-active-only">
						<input type="checkbox" id="ic-doclib-active" checked />
						${__("Active only")}
					</label>
				</div>
				<div class="ic-doclib-grid" id="ic-doclib-grid" aria-live="polite"></div>
			</div>
		</div>
	`);

	const state = {
		category: "",
		search: "",
		active_only: 1,
		rows: [],
		preset_customer: "",
		preset_project: "",
	};

	function esc(v) {
		return frappe.utils.escape_html(v == null ? "" : String(v));
	}

	function show_share_dialog(m, title) {
		if (window.instacertify && typeof instacertify.show_document_share_dialog === "function") {
			instacertify.show_document_share_dialog(m, title);
			return;
		}
		const url = (m && (m.url || m.share_url)) || "";
		if (!url) return;
		const waText = encodeURIComponent(
			`Hello, please upload the requested certification documents and fill your details using this secure Instacertify link${
				title ? ` (${title})` : ""
			}:\n${url}`
		);
		const dlg = new frappe.ui.Dialog({
			title: __("Customer Collection Link Ready"),
			fields: [
				{
					fieldtype: "HTML",
					options: `
						<p class="text-muted" style="margin-bottom:10px;">${__(
							"Share this secure link so the customer can upload documents and fill required details. Uploads map directly to their Customer Data Drive."
						)}</p>
						<div class="ic-share-link-box">
							<a href="${esc(url)}" target="_blank" rel="noopener">${esc(url)}</a>
						</div>
						<div class="ic-share-link-actions">
							<button type="button" class="btn btn-primary btn-sm ic-dl-copy">${__("Copy Link")}</button>
							<a class="btn btn-default btn-sm" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener">${__(
								"Share via WhatsApp"
							)}</a>
							<a class="btn btn-default btn-sm" href="${esc(url)}" target="_blank" rel="noopener">${__(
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
	}

	function category_counts() {
		const counts = { "": (state.rows || []).length };
		(state.rows || []).forEach((r) => {
			const c = (r.category || "General").trim();
			counts[c] = (counts[c] || 0) + 1;
		});
		return counts;
	}

	function render_cats() {
		const el = page.main.find("#ic-doclib-cats");
		const counts = category_counts();
		el.empty();
		CATEGORIES.forEach((c) => {
			const n = counts[c.key] || 0;
			// Always show All, selected category, or any category with templates
			if (c.key && n === 0 && state.category !== c.key) return;
			const btn = $(
				`<button type="button" class="ic-doclib-cat ${
					state.category === c.key ? "is-active" : ""
				}" data-cat="${esc(c.key)}">
					<span>${esc(c.label)}</span>
					<span class="ic-doclib-cat-count">${n}</span>
				</button>`
			);
			btn.on("click", () => {
				state.category = c.key;
				render_cats();
				render_grid();
			});
			el.append(btn);
		});
	}

	function filtered() {
		const q = (state.search || "").toLowerCase().trim();
		return (state.rows || []).filter((r) => {
			if (state.category && (r.category || "General") !== state.category) return false;
			if (!q) return true;
			const hay = [r.display_name, r.template_name, r.service_name, r.category, r.notes]
				.concat((r.items || []).map((i) => `${i.document_name || ""} ${i.remark || ""}`))
				.join(" ")
				.toLowerCase();
			return hay.includes(q);
		});
	}

	function preview_template(row) {
		if (!row) return;
		const shown = row.display_name || row.template_name || row.name;
		const items = row.items || [];
		const uploads = items.filter((i) => i.entry_type !== "Fill Field");
		const fills = items.filter((i) => i.entry_type === "Fill Field");

		const render_list = (arr, emptyMsg) => {
			if (!arr.length) return `<p class="text-muted" style="margin:6px 0;">${esc(emptyMsg)}</p>`;
			return `<div class="ic-doclib-prev-list">${arr
				.map(
					(i, idx) => `
					<div class="ic-doclib-prev-row">
						<span class="ic-doclib-prev-num">${idx + 1}</span>
						<div class="ic-doclib-prev-main">
							<div class="ic-doclib-prev-name">
								${esc(i.document_name || "")}
								${i.is_mandatory ? `<span class="ic-doclib-req">${__("Required")}</span>` : ""}
							</div>
							${i.remark ? `<div class="ic-doclib-prev-remark">${esc(i.remark)}</div>` : ""}
						</div>
					</div>`
				)
				.join("")}</div>`;
		};

		const d = new frappe.ui.Dialog({
			title: shown,
			size: "large",
			fields: [
				{
					fieldtype: "HTML",
					options: `
						<div class="ic-doclib-prev-meta">
							<span class="ic-doclib-card-cat">${esc(row.category || "General")}</span>
							${row.service_name ? `<span>${esc(row.service_name)}</span>` : ""}
							<span>${__("{0} document uploads · {1} fill fields", [uploads.length, fills.length])}</span>
						</div>
						${row.notes ? `<p class="text-muted" style="margin:8px 0 14px;">${esc(row.notes)}</p>` : ""}
						<h5 class="ic-doclib-prev-heading">${__("Documents to Upload ({0})", [uploads.length])}</h5>
						${render_list(uploads, __("No file upload rows in this template."))}
						<h5 class="ic-doclib-prev-heading" style="margin-top:16px;">${__("Customer Data Fields ({0})", [fills.length])}</h5>
						${render_list(fills, __("Uses standard company/product data fields."))}
					`,
				},
			],
			primary_action_label: __("Use for Customer"),
			primary_action() {
				d.hide();
				use_template(row);
			},
			secondary_action_label: __("Edit Template"),
			secondary_action() {
				d.hide();
				frappe.set_route("Form", "IC Document Checklist Template", row.name);
			},
		});
		d.show();
	}

	function render_grid() {
		const rows = filtered();
		page.main
			.find("#ic-doclib-panel-title")
			.text(state.category ? state.category : __("All Certification Templates"));
		page.main
			.find("#ic-doclib-panel-sub")
			.text(
				state.preset_customer
					? __("{0} template(s) · Selected customer: {1}", [rows.length, state.preset_customer])
					: __("{0} template(s) ready to share with customers", [rows.length])
			);
		const grid = page.main.find("#ic-doclib-grid");
		grid.empty();
		if (!rows.length) {
			grid.html(`
				<div class="ic-doclib-empty">
					<div style="font-weight:600;margin-bottom:6px;">${__("No matching templates")}</div>
					<div class="text-muted" style="margin-bottom:14px;">${__(
						"Load Instacertify's pre-formatted certification packs or create a custom checklist."
					)}</div>
					<button type="button" class="btn btn-primary btn-sm" id="ic-doclib-empty-seed">${__(
						"Load Standard Certification Packs"
					)}</button>
					<button type="button" class="btn btn-default btn-sm" id="ic-doclib-empty-new" style="margin-left:6px;">${__(
						"New Custom Template"
					)}</button>
				</div>
			`);
			grid.find("#ic-doclib-empty-seed").on("click", seed_packs);
			grid.find("#ic-doclib-empty-new").on("click", () => {
				frappe.new_doc("IC Document Checklist Template");
			});
			return;
		}
		rows.forEach((r) => {
			const shown = r.display_name || r.template_name || r.name;
			const items = r.items || [];
			const preview = items
				.slice(0, 5)
				.map((i) => {
					const isFill = i.entry_type === "Fill Field";
					const badge = isFill ? __("Fill") : __("Upload");
					return `<li>
						<span class="ic-doclib-badge ${isFill ? "is-fill" : "is-upload"}">${esc(badge)}</span>
						<span class="ic-doclib-item-txt">${esc(i.document_name || "")}${
						i.is_mandatory ? '<span class="ic-doclib-star" title="Mandatory">*</span>' : ""
					}</span>
					</li>`;
				})
				.join("");
			const more =
				items.length > 5
					? `<button type="button" class="ic-doclib-more-link" data-act="preview">${__(
							"+{0} more items — preview all",
							[items.length - 5]
					  )}</button>`
					: "";

			const card = $(`
				<article class="ic-doclib-card" data-name="${esc(r.name)}">
					<div class="ic-doclib-card-top">
						<div class="ic-doclib-card-head-main">
							<span class="ic-doclib-card-cat">${esc(r.category || "General")}</span>
							<div class="ic-doclib-card-title">${esc(shown)}</div>
							${r.service_name ? `<div class="ic-doclib-card-meta">${esc(r.service_name)}</div>` : ""}
						</div>
						<div class="ic-doclib-card-counts">
							<span class="ic-doclib-count-pill is-upload">${__("{0} docs", [r.upload_count || 0])}</span>
							<span class="ic-doclib-count-pill is-fill">${__("{0} fields", [r.fill_count || 0])}</span>
						</div>
					</div>
					<ul class="ic-doclib-preview">${preview}</ul>
					${more}
					<div class="ic-doclib-card-actions">
						<button type="button" class="btn btn-primary btn-sm" data-act="use">${__("Use for Customer")}</button>
						<button type="button" class="btn btn-default btn-sm" data-act="preview">${__("Preview")}</button>
						<button type="button" class="btn btn-default btn-sm" data-act="edit">${__("Edit")}</button>
						<div class="ic-doclib-more-wrap">
							<button type="button" class="btn btn-default btn-sm ic-doclib-more-btn" data-act="menu" aria-label="${__(
								"More actions"
							)}" title="${__("More actions")}">⋯</button>
							<div class="ic-doclib-menu" hidden>
								<button type="button" class="ic-doclib-menu-item" data-act="rename">${__("Rename")}</button>
								<button type="button" class="ic-doclib-menu-item" data-act="copy">${__("Duplicate")}</button>
								<button type="button" class="ic-doclib-menu-item is-danger" data-act="delete">${__("Delete")}</button>
							</div>
						</div>
					</div>
				</article>
			`);

			card.find('[data-act="use"]').on("click", () => use_template(r));
			card.find('[data-act="preview"]').on("click", () => preview_template(r));
			card.find('[data-act="edit"]').on("click", () => {
				frappe.set_route("Form", "IC Document Checklist Template", r.name);
			});
			card.find('[data-act="menu"]').on("click", function (e) {
				e.stopPropagation();
				const $menu = card.find(".ic-doclib-menu");
				const wasHidden = $menu.prop("hidden");
				page.main.find(".ic-doclib-menu").prop("hidden", true);
				$menu.prop("hidden", !wasHidden);
			});
			card.find('[data-act="rename"]').on("click", () => {
				card.find(".ic-doclib-menu").prop("hidden", true);
				rename_template(r);
			});
			card.find('[data-act="copy"]').on("click", () => {
				card.find(".ic-doclib-menu").prop("hidden", true);
				copy_template(r);
			});
			card.find('[data-act="delete"]').on("click", () => {
				card.find(".ic-doclib-menu").prop("hidden", true);
				delete_template(r);
			});
			grid.append(card);
		});
	}

	$(document)
		.off("click.icDoclibMenu")
		.on("click.icDoclibMenu", () => {
			page.main.find(".ic-doclib-menu").prop("hidden", true);
		});

	function seed_packs() {
		frappe.call({
			method: "instacertify.documents.api.seed_standard_certification_templates",
			freeze: true,
			freeze_message: __("Loading standard certification packs…"),
			callback(r) {
				const m = r.message || {};
				const created = (m.created || []).length;
				frappe.show_alert({
					message: created
						? __("Added {0} pre-formatted certification template(s)", [created])
						: __("All {0} standard certification packs are already in the library", [
								m.total_standard || 0,
						  ]),
					indicator: created ? "green" : "blue",
				});
				load();
			},
		});
	}

	function rename_template(row) {
		if (!row || !row.name) return;
		frappe.prompt(
			[
				{
					fieldname: "display_name",
					fieldtype: "Data",
					label: __("Display Name"),
					reqd: 1,
					default: row.display_name || row.template_name || "",
				},
			],
			(values) => {
				frappe.call({
					method: "instacertify.documents.api.rename_checklist_template_display_name",
					args: { template: row.name, display_name: values.display_name },
					freeze: true,
					callback() {
						frappe.show_alert({
							message: __("Display name updated"),
							indicator: "green",
						});
						load();
					},
				});
			},
			__("Rename Template"),
			__("Save")
		);
	}

	function copy_template(row) {
		if (!row || !row.name) return;
		const base = row.display_name || row.template_name || row.name;
		frappe.prompt(
			[
				{
					fieldname: "template_name",
					fieldtype: "Data",
					label: __("New Template Name"),
					reqd: 1,
					default: __("{0} Copy", [base]),
				},
			],
			(values) => {
				frappe.call({
					method: "instacertify.documents.api.duplicate_checklist_template",
					args: { template: row.name, new_name: values.template_name },
					freeze: true,
					freeze_message: __("Duplicating template…"),
					callback(r) {
						const name = (r.message || {}).template;
						frappe.show_alert({
							message: __("Template duplicated"),
							indicator: "green",
						});
						if (name) {
							frappe.set_route("Form", "IC Document Checklist Template", name);
						} else {
							load();
						}
					},
				});
			},
			__("Duplicate Document Template"),
			__("Duplicate")
		);
	}

	function delete_template(row) {
		if (!row || !row.name) return;
		const label = row.display_name || row.template_name || row.name;
		frappe.confirm(
			__("Delete template <b>{0}</b>? Existing customer sheets created from it will not be affected.", [
				esc(label),
			]),
			() => {
				frappe.call({
					method: "instacertify.documents.api.delete_checklist_template",
					args: { template: row.name },
					freeze: true,
					freeze_message: __("Deleting…"),
					callback() {
						frappe.show_alert({
							message: __("Template deleted"),
							indicator: "orange",
						});
						load();
					},
				});
			}
		);
	}

	function use_template(row) {
		const shown = row.display_name || row.template_name || row.name;
		const d = new frappe.ui.Dialog({
			title: __("Collect Documents from Customer"),
			fields: [
				{
					fieldtype: "HTML",
					options: `<p class="text-muted" style="margin-bottom:10px;">${__("Template")}: <b>${esc(
						shown
					)}</b> (${__("{0} uploads · {1} fill fields", [
						row.upload_count || 0,
						row.fill_count || 0,
					])}). ${__("Creates a customer-specific sheet without modifying the library template.")}</p>`,
				},
				{
					fieldname: "customer",
					fieldtype: "Link",
					options: "Customer",
					label: __("Customer"),
					default: state.preset_customer || "",
					reqd: 1,
				},
				{
					fieldname: "title",
					fieldtype: "Data",
					label: __("Sheet Title"),
					default: __("Documents — {0}", [shown]),
				},
				{
					fieldname: "project",
					fieldtype: "Link",
					options: "Project",
					label: __("Project (optional)"),
					default: state.preset_project || "",
					get_query() {
						const c = d.get_value("customer");
						return c ? { filters: { customer: c } } : {};
					},
				},
				{
					fieldname: "share",
					fieldtype: "Check",
					label: __("Generate customer portal share link now"),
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
						template: row.name,
						project: values.project,
						share: values.share ? 1 : 0,
					},
					freeze: true,
					freeze_message: __("Creating document collection sheet…"),
					callback(r) {
						d.hide();
						const m = r.message || {};
						if (m.url || m.share_url) {
							show_share_dialog(m, values.title || shown);
						} else if (m.document_request) {
							frappe.set_route("Form", "IC Document Request", m.document_request);
						}
					},
				});
			},
		});
		d.show();
	}

	function new_request_dialog() {
		const d = new frappe.ui.Dialog({
			title: __("New Document Collection Request"),
			fields: [
				{
					fieldname: "customer",
					fieldtype: "Link",
					options: "Customer",
					label: __("Customer"),
					default: state.preset_customer || "",
					reqd: 1,
				},
				{
					fieldname: "template",
					fieldtype: "Link",
					options: "IC Document Checklist Template",
					label: __("Certification Template"),
					get_query() {
						return { filters: { is_active: 1 } };
					},
				},
				{
					fieldname: "project",
					fieldtype: "Link",
					options: "Project",
					label: __("Project (optional)"),
					default: state.preset_project || "",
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
					label: __("Generate customer portal share link now"),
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
					callback(r) {
						d.hide();
						const m = r.message || {};
						if (m.url || m.share_url) {
							show_share_dialog(m, values.title || values.template || "");
						} else if (m.document_request) {
							frappe.set_route("Form", "IC Document Request", m.document_request);
						}
					},
				});
			},
		});
		d.show();
	}

	function load() {
		frappe.call({
			method: "instacertify.documents.api.get_document_collection_library",
			args: {
				active_only: state.active_only ? 1 : 0,
			},
			callback(r) {
				state.rows = r.message || [];
				render_cats();
				render_grid();
			},
		});
	}

	function apply_route_options() {
		if (!frappe.route_options) return;
		if (frappe.route_options.customer) state.preset_customer = frappe.route_options.customer;
		if (frappe.route_options.project) state.preset_project = frappe.route_options.project;
		if (frappe.route_options.category) state.category = frappe.route_options.category;
		frappe.route_options = null;
	}

	page.main.find("#ic-doclib-search").on("input", function () {
		state.search = this.value || "";
		render_grid();
	});
	page.main.find("#ic-doclib-active").on("change", function () {
		state.active_only = this.checked ? 1 : 0;
		load();
	});
	page.main.find("#ic-doclib-seed").on("click", seed_packs);
	page.main.find("#ic-doclib-new").on("click", () => {
		frappe.new_doc("IC Document Checklist Template", state.category ? { category: state.category } : {});
	});
	page.main.find("#ic-doclib-sheets").on("click", () => {
		frappe.set_route("List", "IC Document Request");
	});
	page.main.find("#ic-doclib-new-req").on("click", () => new_request_dialog());

	wrapper._ic_doclib_refresh = () => {
		apply_route_options();
		load();
	};

	apply_route_options();
	load();
};

frappe.pages["document-collection-library"].on_page_show = function (wrapper) {
	if (wrapper && typeof wrapper._ic_doclib_refresh === "function" && frappe.route_options) {
		wrapper._ic_doclib_refresh();
	}
};
