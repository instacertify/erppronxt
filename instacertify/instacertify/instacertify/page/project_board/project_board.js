// Fast Stage Kanban Board for Projects (single-RPC, optimistic DnD, instant client filtering)
frappe.pages["project-board"].on_page_load = function (wrapper) {
	const page = frappe.ui.make_app_page({
		parent: wrapper,
		title: __("Project Kanban"),
		single_column: true,
	});

	frappe.breadcrumbs.add({
		label: __("Projects"),
		route: "/app/project",
	});

	page.set_title(__("Project Kanban"));
	page.main.addClass("ic-crm-kanban-page ic-project-board-page");

	const esc = (v) => frappe.utils.escape_html(v == null ? "" : String(v));
	const state = {
		stages: [],
		projects: [],
		projMap: new Map(),
		search: "",
		priority: "",
		showEmpty: false,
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
						<input type="search" class="ic-kb-search" id="ic-board-search" placeholder="${__("Search projects or customers…")}" autocomplete="off" />
					</div>
					<select class="ic-kb-select" id="ic-board-priority" aria-label="${__("Filter by priority")}">
						<option value="">${__("All priorities")}</option>
						<option>Urgent</option>
						<option>High</option>
						<option>Medium</option>
						<option>Low</option>
					</select>
				</div>
				<div class="ic-kb-toolbar-right">
					<button type="button" class="ic-kb-btn-ghost" id="ic-board-empty-toggle">${__("Hide empty stages")}</button>
					<button type="button" class="ic-kb-btn-ghost" id="ic-board-refresh">${__("Refresh")}</button>
					<a class="ic-kb-btn-primary" href="/app/project/new">+ ${__("New Project")}</a>
				</div>
			</div>
			<div class="ic-kb-meta-strip">
				<span id="ic-board-summary">${__("Loading projects…")}</span>
				<span class="ic-kb-hint">${__("Drag project cards between stages to update progress automatically")}</span>
			</div>
			<div class="ic-kb-board-wrap">
				<div class="ic-kb-board" id="ic-project-kanban-board"></div>
			</div>
		</div>
	`);

	const $root = page.main;
	const boardEl = $root.find("#ic-project-kanban-board")[0];
	const summaryEl = $root.find("#ic-board-summary")[0];

	function filteredProjects() {
		const q = state.search.trim().toLowerCase();
		return state.projects.filter((p) => {
			if (state.priority && (p.ic_priority || "") !== state.priority) return false;
			if (q) {
				const hay = `${p.project_name || ""} ${p.name || ""} ${p.customer || ""} ${p.stage || ""}`.toLowerCase();
				if (!hay.includes(q)) return false;
			}
			return true;
		});
	}

	function priorityClass(prio) {
		const p = String(prio || "").toLowerCase();
		if (p === "urgent") return "is-overdue";
		if (p === "high") return "is-today";
		return "";
	}

	function cardHTML(p) {
		const pct = Math.max(0, Math.min(100, Math.round(Number(p.progress || p.ic_progress_percentage || 0))));
		const prio = p.ic_priority || "";
		return `
			<article class="ic-kb-card" draggable="true" data-name="${esc(p.name)}" data-stage="${esc(p.stage)}">
				<div class="ic-kb-card-top">
					<div class="ic-kb-card-title">${esc(p.project_name || p.name)}</div>
					${prio ? `<span class="ic-kb-badge ${priorityClass(prio)}">${esc(prio)}</span>` : ""}
				</div>
				${p.customer ? `<div class="ic-kb-card-sub">${esc(p.customer)}</div>` : ""}
				${p.ic_pending_action ? `<div class="ic-kb-card-tags"><span class="ic-kb-tag">${esc(p.ic_pending_action)}</span></div>` : ""}
				<div class="ic-kb-progress-row">
					<div class="ic-kb-progress-track"><span class="ic-kb-progress-fill" style="width:${pct}%"></span></div>
					<span class="ic-kb-progress-pct">${pct}%</span>
				</div>
			</article>
		`;
	}

	function renderBoard() {
		const projects = filteredProjects();
		const byStage = new Map();
		state.stages.forEach((s) => byStage.set(s.id, []));
		projects.forEach((p) => {
			const bucket = byStage.get(p.stage) || byStage.get("Project Initiated");
			if (bucket) bucket.push(p);
		});

		let visibleStages = state.stages;
		if (!state.showEmpty && !state.draggingName) {
			const nonEmpty = state.stages.filter((s) => (byStage.get(s.id) || []).length > 0);
			if (nonEmpty.length >= 3) visibleStages = nonEmpty;
		}

		summaryEl.innerHTML = `<strong>${projects.length}</strong> ${__("projects across")} <strong>${visibleStages.length}</strong> ${__("stages")}`;
		$root
			.find("#ic-board-empty-toggle")
			.text(state.showEmpty ? __("All {0} stages", [state.stages.length]) : __("Active stages"))
			.toggleClass("is-active", state.showEmpty);

		boardEl.innerHTML = visibleStages
			.map((s) => {
				const items = byStage.get(s.id) || [];
				return `
					<section class="ic-kb-col" data-stage="${esc(s.id)}">
						<header class="ic-kb-col-head">
							<span class="ic-kb-dot" style="background:${esc(s.color)}"></span>
							<span class="ic-kb-col-title">${esc(s.label)}</span>
							<span class="ic-kb-col-count">${items.length}</span>
						</header>
						<div class="ic-kb-col-body" data-drop-stage="${esc(s.id)}">
							${items.length ? items.map(cardHTML).join("") : `<div class="ic-kb-empty">${__("Drop project here")}</div>`}
						</div>
					</section>
				`;
			})
			.join("");
	}

	function applyData(data) {
		state.stages = data.stages || [];
		state.projects = data.projects || [];
		state.projMap = new Map(state.projects.map((p) => [p.name, p]));
		renderBoard();
	}

	function load(silent) {
		if (state.loading) return;
		state.loading = true;
		if (!silent && !state.projects.length) {
			summaryEl.textContent = __("Loading projects…");
		}
		frappe.call({
			method: "instacertify.crm.kanban.get_project_kanban",
			args: { limit: 150 },
			callback(r) {
				state.loading = false;
				const data = r && r.message;
				if (!data) return;
				window.__ic_project_kanban_cache = { ts: Date.now(), data };
				applyData(data);
			},
			error() {
				state.loading = false;
			},
		});
	}

	function moveProjectOptimistic(projName, targetStage) {
		const p = state.projMap.get(projName);
		if (!p || p.stage === targetStage) return;
		const prevStage = p.stage;
		const prevProgress = p.progress;
		p.stage = targetStage;
		p.ic_project_stage = targetStage;
		renderBoard();

		frappe.call({
			method: "instacertify.crm.kanban.move_project_stage",
			args: { project: projName, stage: targetStage },
			callback(r) {
				if (r && r.message && typeof r.message.progress === "number") {
					p.progress = r.message.progress;
					p.ic_progress_percentage = r.message.progress;
					renderBoard();
				}
				frappe.show_alert(
					{ message: __("Moved {0} to {1}", [p.project_name || p.name, targetStage]), indicator: "green" },
					2
				);
			},
			error() {
				p.stage = prevStage;
				p.ic_project_stage = prevStage;
				p.progress = prevProgress;
				renderBoard();
				frappe.show_alert({ message: __("Could not move project. Reverted."), indicator: "red" }, 4);
			},
		});
	}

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
		const projName = state.draggingName || (e.dataTransfer && e.dataTransfer.getData("text/plain"));
		if (projName && targetStage) moveProjectOptimistic(projName, targetStage);
	});
	boardEl.addEventListener("click", (e) => {
		const card = e.target.closest(".ic-kb-card");
		if (card) frappe.set_route("Form", "Project", card.getAttribute("data-name"));
	});

	$root.find(".ic-kb-switch-btn").on("click", function () {
		if ($(this).data("view") === "list") frappe.set_route("List", "Project");
	});
	$root.find("#ic-board-refresh").on("click", () => load(false));
	$root.find("#ic-board-priority").on("change", function () {
		state.priority = this.value || "";
		renderBoard();
	});
	$root.find("#ic-board-search").on("input", function () {
		state.search = this.value || "";
		renderBoard();
	});
	$root.find("#ic-board-empty-toggle").on("click", () => {
		state.showEmpty = !state.showEmpty;
		renderBoard();
	});

	if (window.__ic_project_kanban_cache && window.__ic_project_kanban_cache.data) {
		applyData(window.__ic_project_kanban_cache.data);
		load(true);
	} else {
		load(false);
	}
	wrapper._ic_reload = () => load(true);
};

frappe.pages["project-board"].on_page_show = function (wrapper) {
	if (wrapper && typeof wrapper._ic_reload === "function") wrapper._ic_reload();
};
