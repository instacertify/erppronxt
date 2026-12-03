// Fast Frappe-CRM-style Lead Pipeline Kanban board (single-RPC, optimistic DnD, instant client filtering)
frappe.pages["crm-kanban"].on_page_load = function (wrapper) {
	const page = frappe.ui.make_app_page({
		parent: wrapper,
		title: __("CRM Pipeline"),
		single_column: true,
	});

	frappe.breadcrumbs.add({ label: __("Leads"), route: "/app/lead" });
	page.set_title(__("CRM Pipeline"));
	page.main.addClass("ic-crm-kanban-page");

	const esc = (v) => frappe.utils.escape_html(v == null ? "" : String(v));
	const initials = (name) => {
		const parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
		if (!parts.length) return "?";
		return (parts[0][0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
	};
	const fmtDate = (d) => {
		if (!d) return "";
		try {
			return frappe.datetime.str_to_user(d);
		} catch (e) {
			return d;
		}
	};

	const state = {
		stages: [],
		cards: [],
		cardMap: new Map(),
		owners: [],
		sources: [],
		me: frappe.session.user,
		today: frappe.datetime.get_today(),
		search: "",
		quickFilter: "all", // all | mine | due
		ownerFilter: "",
		sourceFilter: "",
		showAllStages: false,
		selectedCard: null,
		draggingName: null,
		loading: false,
	};

	page.main.html(`
		<div class="ic-kb-shell">
			<div class="ic-kb-toolbar">
				<div class="ic-kb-toolbar-left">
					<div class="ic-kb-view-switch" role="tablist" aria-label="${__("View mode")}">
						<button type="button" class="ic-kb-switch-btn is-active" data-view="kanban">${__("Kanban")}</button>
						<button type="button" class="ic-kb-switch-btn" data-view="list">${__("List")}</button>
					</div>
					<div class="ic-kb-search-wrap">
						<input type="search" class="ic-kb-search" id="ic-kb-search" placeholder="${__("Search leads, companies, services…  ( / )")}" autocomplete="off" />
					</div>
					<div class="ic-kb-pills" id="ic-kb-quick-pills">
						<button type="button" class="ic-kb-pill is-active" data-q="all">${__("All")}</button>
						<button type="button" class="ic-kb-pill" data-q="mine">${__("My Leads")}</button>
						<button type="button" class="ic-kb-pill" data-q="due">${__("Follow-up Due")}</button>
					</div>
				</div>
				<div class="ic-kb-toolbar-right">
					<select class="ic-kb-select" id="ic-kb-owner" aria-label="${__("Filter by owner")}">
						<option value="">${__("All owners")}</option>
					</select>
					<select class="ic-kb-select" id="ic-kb-source" aria-label="${__("Filter by source")}">
						<option value="">${__("All sources")}</option>
					</select>
					<button type="button" class="ic-kb-btn-ghost" id="ic-kb-stage-scope" title="${__("Toggle post-order lifecycle columns")}">${__("Core 6 stages")}</button>
					<button type="button" class="ic-kb-btn-ghost" id="ic-kb-refresh" title="${__("Refresh")}">${__("Refresh")}</button>
					<button type="button" class="ic-kb-btn-primary" id="ic-kb-new-lead">+ ${__("New Lead")}</button>
				</div>
			</div>
			<div class="ic-kb-meta-strip">
				<span id="ic-kb-summary">${__("Loading pipeline…")}</span>
				<span class="ic-kb-hint">${__("Drag cards between columns to update stage instantly")}</span>
			</div>
			<div class="ic-kb-board-wrap">
				<div class="ic-kb-board" id="ic-kb-board"></div>
			</div>
		</div>
		<div class="ic-kb-drawer-backdrop" id="ic-kb-drawer-backdrop" hidden></div>
		<aside class="ic-kb-drawer" id="ic-kb-drawer" aria-hidden="true"></aside>
	`);

	const $root = page.main;
	const boardEl = $root.find("#ic-kb-board")[0];
	const summaryEl = $root.find("#ic-kb-summary")[0];
	const drawerEl = $root.find("#ic-kb-drawer")[0];
	const backdropEl = $root.find("#ic-kb-drawer-backdrop")[0];

	function visibleStages() {
		return state.showAllStages ? state.stages : state.stages.filter((s) => s.core !== false);
	}

	function filteredCards() {
		const q = state.search.trim().toLowerCase();
		const out = [];
		for (let i = 0; i < state.cards.length; i++) {
			const c = state.cards[i];
			if (state.quickFilter === "mine" && c.owner !== state.me) continue;
			if (state.quickFilter === "due" && c.due_state !== "overdue" && c.due_state !== "today") continue;
			if (state.ownerFilter && c.owner !== state.ownerFilter) continue;
			if (state.sourceFilter && c.source !== state.sourceFilter) continue;
			if (q) {
				const hay = (
					c.title +
					" " +
					c.company +
					" " +
					c.service +
					" " +
					c.source +
					" " +
					c.owner_name +
					" " +
					c.phone +
					" " +
					c.email +
					" " +
					c.name
				).toLowerCase();
				if (!hay.includes(q)) continue;
			}
			out.push(c);
		}
		return out;
	}

	function cardHTML(c) {
		const dueBadge =
			c.due_state === "overdue"
				? `<span class="ic-kb-badge is-overdue" title="${__("Follow-up overdue")}">${esc(fmtDate(c.next_contact))}</span>`
				: c.due_state === "today"
					? `<span class="ic-kb-badge is-today">${__("Today")}</span>`
					: c.next_contact
						? `<span class="ic-kb-badge">${esc(fmtDate(c.next_contact))}</span>`
						: "";

		const tags = [];
		if (c.service) tags.push(`<span class="ic-kb-tag is-service">${esc(c.service)}</span>`);
		if (c.source) tags.push(`<span class="ic-kb-tag">${esc(c.source)}</span>`);

		const checks = [];
		if (c.email_sent) checks.push(`<span class="ic-kb-mini-ok" title="${__("Email sent")}">Mail</span>`);
		if (c.quote_sent) checks.push(`<span class="ic-kb-mini-ok is-quote" title="${__("Quote sent")}">Quote</span>`);

		return `
			<article class="ic-kb-card" draggable="true" data-name="${esc(c.name)}" data-stage="${esc(c.stage)}">
				<div class="ic-kb-card-top">
					<div class="ic-kb-card-title">${esc(c.title)}</div>
					${dueBadge}
				</div>
				${c.company ? `<div class="ic-kb-card-sub">${esc(c.company)}</div>` : ""}
				${tags.length ? `<div class="ic-kb-card-tags">${tags.join("")}</div>` : ""}
				<div class="ic-kb-card-foot">
					<span class="ic-kb-owner" title="${esc(c.owner_name || __("Unassigned"))}">
						<span class="ic-kb-avatar">${esc(initials(c.owner_name))}</span>
						<span class="ic-kb-owner-name">${esc((c.owner_name || "").split(" ")[0] || "—")}</span>
					</span>
					<div class="ic-kb-card-actions">
						${checks.join("")}
						<button type="button" class="ic-kb-call-btn" data-log-call="${esc(c.name)}" title="${__("Log +1 call")}">
							<span class="ic-kb-call-count">${c.calls}</span>
							<span class="ic-kb-call-lbl">${c.calls === 1 ? __("call") : __("calls")}</span>
						</button>
					</div>
				</div>
			</article>
		`;
	}

	function renderBoard() {
		const stages = visibleStages();
		const cards = filteredCards();
		const byStage = new Map();
		stages.forEach((s) => byStage.set(s.id, []));

		let shownCount = 0;
		for (let i = 0; i < cards.length; i++) {
			const list = byStage.get(cards[i].stage);
			if (list) {
				list.push(cards[i]);
				shownCount++;
			}
		}

		const hiddenCount = state.showAllStages ? 0 : Math.max(0, cards.length - shownCount);
		const $scopeBtn = $root.find("#ic-kb-stage-scope");
		$scopeBtn.text(
			state.showAllStages
				? __("All {0} stages", [state.stages.length])
				: hiddenCount
					? __("Core 6 stages (+{0})", [hiddenCount])
					: __("Core 6 stages")
		);

		const dueCount = cards.filter((c) => c.due_state === "overdue" || c.due_state === "today").length;
		summaryEl.innerHTML = `<strong>${shownCount}</strong> ${__("leads across")} <strong>${stages.length}</strong> ${__("stages")}${
			dueCount ? ` · <span class="ic-kb-summary-due">${dueCount} ${__("follow-ups due")}</span>` : ""
		}`;

		boardEl.innerHTML = stages
			.map((s) => {
				const items = byStage.get(s.id) || [];
				return `
					<section class="ic-kb-col" data-stage="${esc(s.id)}">
						<header class="ic-kb-col-head">
							<span class="ic-kb-dot" style="background:${esc(s.color)}"></span>
							<span class="ic-kb-col-title">${esc(s.label)}</span>
							<span class="ic-kb-col-count" data-count-for="${esc(s.id)}">${items.length}</span>
							<button type="button" class="ic-kb-col-add" data-add-stage="${esc(s.id)}" title="${__("Add lead in {0}", [s.label])}">+</button>
						</header>
						<div class="ic-kb-col-body" data-drop-stage="${esc(s.id)}">
							${items.length ? items.map(cardHTML).join("") : `<div class="ic-kb-empty">${__("Drop lead here")}</div>`}
						</div>
					</section>
				`;
			})
			.join("");
	}

	function populateSelects() {
		const ownerSel = $root.find("#ic-kb-owner")[0];
		const sourceSel = $root.find("#ic-kb-source")[0];
		const curOwner = state.ownerFilter;
		const curSource = state.sourceFilter;
		ownerSel.innerHTML =
			`<option value="">${__("All owners")}</option>` +
			state.owners.map((o) => `<option value="${esc(o.id)}">${esc(o.name)}</option>`).join("");
		sourceSel.innerHTML =
			`<option value="">${__("All sources")}</option>` +
			state.sources.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
		ownerSel.value = curOwner;
		sourceSel.value = curSource;
	}

	function applyPayload(data) {
		state.stages = data.stages || [];
		state.cards = data.cards || [];
		state.cardMap = new Map(state.cards.map((c) => [c.name, c]));
		state.owners = data.owners || [];
		state.sources = data.sources || [];
		if (data.me) state.me = data.me;
		if (data.today) state.today = data.today;
		populateSelects();
		renderBoard();
		if (state.selectedCard && state.cardMap.has(state.selectedCard)) {
			openDrawer(state.selectedCard);
		}
	}

	function load(silent) {
		if (state.loading) return;
		state.loading = true;
		if (!silent && !state.cards.length) {
			summaryEl.textContent = __("Loading pipeline…");
		}
		frappe.call({
			method: "instacertify.crm.kanban.get_lead_kanban",
			args: { limit: 250 },
			callback(r) {
				state.loading = false;
				const data = r && r.message;
				if (!data) return;
				window.__ic_crm_kanban_cache = { ts: Date.now(), data };
				applyPayload(data);
			},
			error() {
				state.loading = false;
			},
		});
	}

	function moveCardOptimistic(leadName, targetStage) {
		const card = state.cardMap.get(leadName);
		if (!card || card.stage === targetStage) return;
		const prevStage = card.stage;

		// 0ms optimistic update
		card.stage = targetStage;
		renderBoard();
		if (state.selectedCard === leadName) openDrawer(leadName);

		frappe.call({
			method: "instacertify.crm.kanban.move_lead_stage",
			args: { lead: leadName, stage: targetStage },
			callback(r) {
				if (r && r.message && r.message.status) {
					card.status = r.message.status;
				}
				if (window.__ic_crm_kanban_cache) {
					window.__ic_crm_kanban_cache.ts = Date.now();
				}
				frappe.show_alert(
					{ message: __("Moved {0} to {1}", [card.title, targetStage]), indicator: "green" },
					2
				);
			},
			error() {
				// Clean rollback on server rejection
				card.stage = prevStage;
				renderBoard();
				if (state.selectedCard === leadName) openDrawer(leadName);
				frappe.show_alert({ message: __("Could not move lead. Reverted."), indicator: "red" }, 4);
			},
		});
	}

	function logCallOptimistic(leadName) {
		const card = state.cardMap.get(leadName);
		if (!card) return;
		const prev = card.calls;
		card.calls = prev + 1;
		renderBoard();
		if (state.selectedCard === leadName) openDrawer(leadName);

		frappe.call({
			method: "instacertify.crm.kanban.quick_log_call",
			args: { lead: leadName },
			callback(r) {
				if (r && r.message && typeof r.message.calls === "number") {
					card.calls = r.message.calls;
				}
				frappe.show_alert({ message: __("Logged call #{0}", [card.calls]), indicator: "green" }, 2);
			},
			error() {
				card.calls = prev;
				renderBoard();
				if (state.selectedCard === leadName) openDrawer(leadName);
			},
		});
	}

	function openDrawer(leadName) {
		const c = state.cardMap.get(leadName);
		if (!c) return;
		state.selectedCard = leadName;
		backdropEl.hidden = false;
		drawerEl.setAttribute("aria-hidden", "false");
		drawerEl.classList.add("is-open");

		const stageButtons = state.stages
			.map(
				(s) => `
				<button type="button" class="ic-kb-drawer-stage ${s.id === c.stage ? "is-active" : ""}" data-drawer-stage="${esc(s.id)}">
					<span class="ic-kb-dot" style="background:${esc(s.color)}"></span>${esc(s.label)}
				</button>`
			)
			.join("");

		drawerEl.innerHTML = `
			<div class="ic-kb-drawer-head">
				<div>
					<div class="ic-kb-drawer-id">${esc(c.name)}</div>
					<h3 class="ic-kb-drawer-title">${esc(c.title)}</h3>
					${c.company ? `<div class="ic-kb-drawer-company">${esc(c.company)}</div>` : ""}
				</div>
				<button type="button" class="ic-kb-drawer-close" id="ic-kb-drawer-close" aria-label="${__("Close")}">&times;</button>
			</div>
			<div class="ic-kb-drawer-body">
				<div class="ic-kb-drawer-actions">
					<button type="button" class="ic-kb-btn-primary" id="ic-kb-drawer-quote">${__("Share Quote")}</button>
					<button type="button" class="ic-kb-btn-ghost" id="ic-kb-drawer-project">${__("Start Project")}</button>
					<button type="button" class="ic-kb-btn-ghost" id="ic-kb-drawer-docs">${__("Collect Docs")}</button>
					<button type="button" class="ic-kb-btn-ghost" id="ic-kb-drawer-align">${__("Align Team")}</button>
					<button type="button" class="ic-kb-btn-ghost" id="ic-kb-drawer-call">+1 ${__("Call")} (${c.calls})</button>
					<button type="button" class="ic-kb-btn-ghost" id="ic-kb-open-full">${__("Open Lead")}</button>
				</div>
				<div class="ic-kb-drawer-section">
					<div class="ic-kb-drawer-label">${__("Pipeline Stage")}</div>
					<div class="ic-kb-drawer-stages">${stageButtons}</div>
				</div>
				<div class="ic-kb-drawer-section">
					<div class="ic-kb-drawer-label">${__("Details")}</div>
					<dl class="ic-kb-drawer-meta">
						<div><dt>${__("Status")}</dt><dd>${esc(c.status)}</dd></div>
						<div><dt>${__("Owner")}</dt><dd>${esc(c.owner_name || "—")}</dd></div>
						<div><dt>${__("Service")}</dt><dd>${esc(c.service || "—")}</dd></div>
						<div><dt>${__("Source")}</dt><dd>${esc(c.source || "—")}</dd></div>
						<div><dt>${__("Follow-up")}</dt><dd>${esc(fmtDate(c.next_contact) || "—")}</dd></div>
						<div><dt>${__("Phone")}</dt><dd>${c.phone ? `<a href="tel:${esc(c.phone)}">${esc(c.phone)}</a>` : "—"}</dd></div>
						<div><dt>${__("Email")}</dt><dd>${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : "—"}</dd></div>
					</dl>
				</div>
			</div>
		`;
	}

	function closeDrawer() {
		state.selectedCard = null;
		backdropEl.hidden = true;
		drawerEl.classList.remove("is-open");
		drawerEl.setAttribute("aria-hidden", "true");
	}

	function openQuickAdd(defaultStage) {
		if (window.instacertify && typeof instacertify.open_quick_lead === "function") {
			instacertify.open_quick_lead({
				default_stage: defaultStage,
				on_saved: () => load(true),
			});
		} else {
			frappe.new_doc("Lead", defaultStage ? { ic_pipeline_stage: defaultStage } : {});
		}
	}

	// Event delegation on the board (zero per-card listener overhead)
	boardEl.addEventListener("dragstart", (e) => {
		const card = e.target.closest(".ic-kb-card");
		if (!card) return;
		state.draggingName = card.getAttribute("data-name");
		card.classList.add("is-dragging");
		if (e.dataTransfer) {
			e.dataTransfer.effectAllowed = "move";
			e.dataTransfer.setData("text/plain", state.draggingName);
		}
	});

	boardEl.addEventListener("dragend", () => {
		state.draggingName = null;
		boardEl.querySelectorAll(".is-dragging, .is-drop-over").forEach((el) => {
			el.classList.remove("is-dragging", "is-drop-over");
		});
	});

	boardEl.addEventListener("dragover", (e) => {
		const col = e.target.closest(".ic-kb-col");
		if (!col) return;
		e.preventDefault();
		if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
		if (!col.classList.contains("is-drop-over")) {
			boardEl.querySelectorAll(".ic-kb-col.is-drop-over").forEach((el) => el.classList.remove("is-drop-over"));
			col.classList.add("is-drop-over");
		}
	});

	boardEl.addEventListener("drop", (e) => {
		const col = e.target.closest(".ic-kb-col");
		if (!col) return;
		e.preventDefault();
		col.classList.remove("is-drop-over");
		const targetStage = col.getAttribute("data-stage");
		const leadName = state.draggingName || (e.dataTransfer && e.dataTransfer.getData("text/plain"));
		if (leadName && targetStage) {
			moveCardOptimistic(leadName, targetStage);
		}
	});

	boardEl.addEventListener("click", (e) => {
		const callBtn = e.target.closest("[data-log-call]");
		if (callBtn) {
			e.stopPropagation();
			logCallOptimistic(callBtn.getAttribute("data-log-call"));
			return;
		}
		const addBtn = e.target.closest("[data-add-stage]");
		if (addBtn) {
			e.stopPropagation();
			openQuickAdd(addBtn.getAttribute("data-add-stage"));
			return;
		}
		const card = e.target.closest(".ic-kb-card");
		if (card) {
			openDrawer(card.getAttribute("data-name"));
		}
	});

	// Drawer interactions
	backdropEl.addEventListener("click", closeDrawer);
	drawerEl.addEventListener("click", (e) => {
		if (e.target.closest("#ic-kb-drawer-close")) {
			closeDrawer();
			return;
		}
		const stBtn = e.target.closest("[data-drawer-stage]");
		if (stBtn && state.selectedCard) {
			moveCardOptimistic(state.selectedCard, stBtn.getAttribute("data-drawer-stage"));
			return;
		}
		if (e.target.closest("#ic-kb-open-full") && state.selectedCard) {
			const name = state.selectedCard;
			closeDrawer();
			frappe.set_route("Form", "Lead", name);
			return;
		}
		if (e.target.closest("#ic-kb-drawer-call") && state.selectedCard) {
			logCallOptimistic(state.selectedCard);
			return;
		}
		if (e.target.closest("#ic-kb-drawer-quote") && state.selectedCard) {
			const name = state.selectedCard;
			closeDrawer();
			if (window.instacertify && typeof instacertify.open_lead_quote_from_library === "function") {
				instacertify.open_lead_quote_from_library(name, { on_done: () => load(true) });
			} else {
				frappe.model.open_mapped_doc({
					method: "erpnext.crm.doctype.lead.lead.make_quotation",
					source_name: name,
				});
			}
			return;
		}
		if (e.target.closest("#ic-kb-drawer-project") && state.selectedCard) {
			const name = state.selectedCard;
			closeDrawer();
			if (window.instacertify && typeof instacertify.open_start_project_from_lead === "function") {
				instacertify.open_start_project_from_lead(name, { on_done: () => load(true) });
			}
			return;
		}
		if (e.target.closest("#ic-kb-drawer-docs") && state.selectedCard) {
			const name = state.selectedCard;
			closeDrawer();
			if (window.instacertify && typeof instacertify.open_record_document_request_dialog === "function") {
				instacertify.open_record_document_request_dialog("Lead", name, { on_done: () => load(true) });
			}
			return;
		}
		if (e.target.closest("#ic-kb-drawer-align") && state.selectedCard) {
			const name = state.selectedCard;
			const card = state.cardMap.get(name);
			closeDrawer();
			if (window.instacertify && typeof instacertify.open_align_team_dialog === "function") {
				instacertify.open_align_team_dialog("Lead", name, {
					default_user: (card && card.owner) || frappe.session.user,
					on_done: () => load(true),
				});
			}
		}
	});

	// Toolbar controls (instant <1ms re-render)
	$root.find(".ic-kb-switch-btn").on("click", function () {
		const view = $(this).data("view");
		if (view === "list") {
			frappe.set_route("List", "Lead");
		}
	});

	$root.find("#ic-kb-search").on("input", function () {
		state.search = this.value || "";
		renderBoard();
	});

	$root.find("#ic-kb-quick-pills").on("click", ".ic-kb-pill", function () {
		$root.find("#ic-kb-quick-pills .ic-kb-pill").removeClass("is-active");
		$(this).addClass("is-active");
		state.quickFilter = $(this).data("q");
		renderBoard();
	});

	$root.find("#ic-kb-owner").on("change", function () {
		state.ownerFilter = this.value || "";
		renderBoard();
	});

	$root.find("#ic-kb-source").on("change", function () {
		state.sourceFilter = this.value || "";
		renderBoard();
	});

	$root.find("#ic-kb-stage-scope").on("click", function () {
		state.showAllStages = !state.showAllStages;
		$(this).text(state.showAllStages ? __("All 9 stages") : __("Core 6 stages"));
		$(this).toggleClass("is-active", state.showAllStages);
		renderBoard();
	});

	$root.find("#ic-kb-refresh").on("click", () => load(false));
	$root.find("#ic-kb-new-lead").on("click", () => openQuickAdd("Lead"));

	// Keyboard shortcuts (/ focuses search, Escape closes drawer)
	$(document).off("keydown.icCrmKanban").on("keydown.icCrmKanban", (e) => {
		if (!page.wrapper.is(":visible")) return;
		if (e.key === "Escape" && state.selectedCard) {
			closeDrawer();
		} else if (
			e.key === "/" &&
			!["INPUT", "TEXTAREA", "SELECT"].includes((document.activeElement && document.activeElement.tagName) || "")
		) {
			e.preventDefault();
			$root.find("#ic-kb-search").focus();
		}
	});

	// Instant stale-while-revalidate render
	if (window.__ic_crm_kanban_cache && window.__ic_crm_kanban_cache.data) {
		applyPayload(window.__ic_crm_kanban_cache.data);
		load(true);
	} else {
		load(false);
	}

	wrapper._ic_reload = () => load(true);
};

frappe.pages["crm-kanban"].on_page_show = function (wrapper) {
	if (wrapper && typeof wrapper._ic_reload === "function") {
		wrapper._ic_reload();
	}
};
