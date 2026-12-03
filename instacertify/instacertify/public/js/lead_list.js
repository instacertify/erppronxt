/* Lead list: quick capture and clear columns (source, inquiry for, phone).
   The slim filter row comes from instacertify.LIST_KEEP_FILTERS. */
(function () {
	const base = frappe.listview_settings["Lead"] || {};
	const prev_onload = base.onload;
	const prev_formatters = base.formatters || {};

	const COLUMNS = [
		["ic_party_name", __("Person")],
		["company_name", __("Company")],
		["ic_remarks", __("Query")],
		["ic_pipeline_stage", __("State")],
		["ic_call_count", __("Calls")],
		["ic_email_sent", __("Email")],
		["ic_quote_sent", __("Quote")],
		["ic_lead_source_detail", __("Source")],
		["ic_project_type", __("Inquiry for")],
		["mobile_no", __("Phone")],
		["ic_next_contact_date", __("Next contact")],
	];

	/* Click a pill to show only leads with that source / product. */
	function pill(fieldname, value, kind, empty) {
		if (!value) {
			return `<span class="ic-lead-pill ic-lead-pill-empty">${empty}</span>`;
		}
		const safe = frappe.utils.escape_html(value);
		return `<span class="ic-lead-pill ic-lead-pill-${kind} ic-lead-pill-pick" data-ic-field="${fieldname}" data-ic-value="${safe}" title="${__(
			"Show only {0}",
			[safe]
		)}">${safe}</span>`;
	}

	/* Frappe's own ".filterable" click removes the filter and adds it again; when the list
	   was already filtered by that value the two steps raced and the filter was lost. */
	function pick(listview, fieldname, value) {
		const control = listview.page.fields_dict && listview.page.fields_dict[fieldname];
		if (control && control.get_value && control.get_value() === value) return;
		listview.filter_area.add([[listview.doctype, fieldname, "=", value]]);
	}

	function lead_columns(listview) {
		const kept = (listview.columns || []).filter((col) => ["Subject", "Tag", "Status"].includes(col.type));
		if (!kept.some((col) => col.type === "Status")) {
			kept.push({ type: "Status" });
		}
		COLUMNS.forEach(([fieldname, label]) => {
			const meta_df = frappe.meta.get_docfield("Lead", fieldname);
			if (!meta_df) return;
			kept.push({ type: "Field", df: Object.assign({}, meta_df, { label, in_list_view: 1 }) });
		});
		return kept;
	}

	frappe.listview_settings["Lead"] = Object.assign({}, base, {
		hide_name_column: true,
		add_fields: [
			"ic_party_name",
			"company_name",
			"ic_remarks",
			"ic_website_lead_id",
			"ic_pipeline_stage",
			"ic_call_count",
			"ic_email_sent",
			"ic_quote_sent",
			"ic_lead_source_detail",
			"ic_project_type",
			"ic_request_category",
			"ic_next_contact_date",
			"mobile_no",
			"email_id",
			"ic_call_remarks",
			"status",
		],
		formatters: Object.assign({}, prev_formatters, {
			ic_pipeline_stage(value) {
				const text = (value || "Lead").trim();
				return `<span class="ic-state-pill">${frappe.utils.escape_html(text)}</span>`;
			},
			ic_call_count(value) {
				const n = cint(value);
				return `<span class="ic-count-pill">${n} ${n === 1 ? __("call") : __("calls")}</span>`;
			},
			ic_email_sent(value) {
				const on = cint(value) === 1;
				return `<span class="ic-yesno-pill ${on ? "is-yes" : "is-no"}">${on ? __("Email sent") : __("No email")}</span>`;
			},
			ic_quote_sent(value) {
				const on = cint(value) === 1;
				return `<span class="ic-yesno-pill ${on ? "is-yes" : "is-no"}">${on ? __("Quote sent") : __("No quote")}</span>`;
			},
			ic_party_name(value) {
				const text = (value || "").trim();
				if (!text) return `<span class="ic-company-pill is-empty">${__("No person")}</span>`;
				return `<span class="ic-person-pill">${frappe.utils.escape_html(text)}</span>`;
			},
			company_name(value) {
				const text = (value || "").trim();
				if (!text) return `<span class="ic-company-pill is-empty">${__("No company")}</span>`;
				return `<span class="ic-company-pill">${frappe.utils.escape_html(text)}</span>`;
			},
			ic_remarks(value) {
				const parts =
					window.instacertify && instacertify.website_query_parts
						? instacertify.website_query_parts(value)
						: { message: String(value || "").replace(/<[^>]+>/g, " ").trim() };
				const text = (parts.message || parts.requirement || "").trim();
				if (!text) return `<span class="ic-company-pill is-empty">${__("No message")}</span>`;
				const shown = text.length > 180 ? text.slice(0, 177) + "…" : text;
				return `<span class="ic-query-cell" title="${frappe.utils.escape_html(text)}">${frappe.utils.escape_html(shown)}</span>`;
			},
			ic_lead_source_detail(value) {
				return pill("ic_lead_source_detail", value, "source", __("No source"));
			},
			ic_project_type(value) {
				return pill("ic_project_type", value, "service", __("No inquiry"));
			},
		}),
		get_indicator(doc) {
			const status = doc.status || "Lead";
			const colors = {
				Lead: "blue",
				Open: "blue",
				Replied: "orange",
				Interested: "yellow",
				Opportunity: "purple",
				Quotation: "orange",
				Converted: "green",
				"Do Not Contact": "red",
				Lost: "red",
			};
			return [__(status), colors[status] || "gray", "status,=," + status];
		},
		/* "Add Lead" opens the short capture box. The full form stays one click away. */
		primary_action() {
			if (window.instacertify && instacertify.open_quick_lead) {
				instacertify.open_quick_lead({
					on_done() {
						if (window.cur_list && cur_list.doctype === "Lead") cur_list.refresh();
					},
				});
			} else {
				frappe.new_doc("Lead");
			}
		},
		onload(listview) {
			if (typeof prev_onload === "function") prev_onload(listview);
			if (window.instacertify && instacertify.add_list_excel_button) {
				instacertify.add_list_excel_button(listview);
			}
			if (listview.page && listview.page.wrapper) {
				listview.page.wrapper.addClass("ic-lead-list-page");
			}

			if (!listview._ic_lead_columns) {
				listview._ic_lead_columns = 1;
				const setup_columns = listview.setup_columns.bind(listview);
				listview.setup_columns = function () {
					setup_columns();
					listview.columns = lead_columns(listview);
				};
				listview.columns = lead_columns(listview);
				if (listview.render_header) listview.render_header(true);
			}

			if (!listview._ic_lead_pick) {
				listview._ic_lead_pick = 1;
				listview.$result.on("click", ".ic-lead-pill-pick", (e) => {
					if (e.metaKey || e.ctrlKey) return;
					e.preventDefault();
					e.stopPropagation();
					const el = e.currentTarget;
					pick(listview, el.getAttribute("data-ic-field"), el.getAttribute("data-ic-value"));
				});
			}

			listview.page.add_inner_button(__("Kanban View"), () => frappe.set_route("crm-kanban"));
			listview.page.add_inner_button(__("Full form"), () => frappe.new_doc("Lead"));
		},
	});
})();
