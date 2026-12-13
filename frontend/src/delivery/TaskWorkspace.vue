<template>
  <div class="flex h-screen bg-surface-gray-1 text-ink-gray-9">
    <button v-if="menuOpen" type="button" class="fixed inset-0 z-20 bg-black/30 md:hidden" aria-label="Close menu" @click="menuOpen = false"></button>
    <aside class="work-side fixed inset-y-0 left-0 z-30 w-56 shrink-0 flex-col border-r border-outline-gray-1 bg-surface-white" :class="{ 'work-side-open': menuOpen }">
      <router-link to="/" class="flex items-center gap-2 px-3 py-3" @click="menuOpen = false">
        <span class="flex size-8 items-center justify-center rounded-md bg-[#315cf5] text-sm font-bold text-white">IC</span>
        <span>
          <span class="block text-sm font-semibold">Instacertify</span>
          <span class="block text-xs text-ink-gray-5">{{ user || "Delivery" }}</span>
        </span>
      </router-link>
      <nav class="min-h-0 flex-1 overflow-y-auto px-2 pb-4" @click="menuOpen = false">
        <router-link to="/delivery/tasks" class="mb-0.5 flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-surface-gray-2" :class="view === 'all' ? 'bg-surface-gray-2 font-semibold' : ''">
          <FeatherIcon name="list" class="h-4 w-4" /> All tasks
        </router-link>
        <router-link to="/delivery/tasks?mine=1" class="mb-0.5 flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-surface-gray-2" :class="view === 'mine' ? 'bg-surface-gray-2 font-semibold' : ''">
          <FeatherIcon name="user" class="h-4 w-4" /> My tasks
        </router-link>
        <router-link to="/delivery/events" class="mb-0.5 flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-surface-gray-2" :class="view === 'events' ? 'bg-surface-gray-2 font-semibold' : ''">
          <FeatherIcon name="calendar" class="h-4 w-4" /> Events
        </router-link>
        <div class="mb-1 mt-4 flex items-center justify-between px-2">
          <span class="text-xs font-semibold uppercase tracking-wide text-ink-gray-5">Projects</span>
          <router-link to="/delivery/projects" class="text-xs font-semibold text-[#315cf5]">All</router-link>
        </div>
        <router-link
          v-for="project in projects"
          :key="project.name"
          :to="`/delivery/projects/${encodeURIComponent(project.name)}`"
          class="mb-0.5 flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-surface-gray-2"
          :class="view === 'project' && projectName === project.name ? 'bg-surface-gray-2 font-semibold' : ''"
        >
          <FeatherIcon name="briefcase" class="h-4 w-4 shrink-0" />
          <span class="flex-1 truncate">{{ project.project_name || project.name }}</span>
          <span v-if="openCount(project.name)" class="text-xs text-ink-gray-5">{{ openCount(project.name) }}</span>
        </router-link>
        <p v-if="!projects.length && !loading && !error" class="px-2 py-2 text-xs text-ink-gray-5">No projects yet.</p>
        <div class="mb-1 mt-4 px-2 text-xs font-semibold uppercase tracking-wide text-ink-gray-5">Workspace</div>
        <router-link to="/" class="mb-0.5 block rounded-md px-2 py-1.5 text-sm hover:bg-surface-gray-2">Dashboard</router-link>
        <router-link to="/sales" class="mb-0.5 block rounded-md px-2 py-1.5 text-sm hover:bg-surface-gray-2">Sales</router-link>
        <router-link to="/hrms" class="mb-0.5 block rounded-md px-2 py-1.5 text-sm hover:bg-surface-gray-2">HRMS</router-link>
      </nav>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col">
      <header class="flex flex-wrap items-center gap-2 border-b border-outline-gray-1 bg-surface-white px-4 py-2">
        <button type="button" class="text-sm font-semibold text-[#315cf5] md:hidden" @click="menuOpen = !menuOpen">Menu</button>
        <h1 class="mr-auto truncate text-lg font-semibold">{{ heading }}</h1>
        <Button v-if="view !== 'task' && view !== 'event'" variant="outline" :loading="loading" @click="load">Refresh</Button>
        <Button v-if="view === 'all' || view === 'mine' || view === 'project'" variant="solid" icon-left="plus" @click="creating = !creating">Add task</Button>
        <Button v-if="view === 'projects'" variant="solid" icon-left="plus" @click="creating = !creating">Add project</Button>
      </header>

      <p v-if="error" class="mx-4 mt-3 rounded-lg border border-[#fecaca] bg-[#fff0f0] px-4 py-3 text-sm">{{ error }}</p>

      <div v-if="view === 'task' || view === 'event'" class="min-h-0 flex-1 overflow-auto">
        <DocForm :area="view === 'task' ? 'tasks' : 'calendar'" :name="recordName" />
      </div>

      <div v-else class="min-h-0 flex-1 overflow-auto px-4 pb-8 pt-4">
        <div v-if="view !== 'projects' && view !== 'events'" class="mb-4 flex flex-wrap items-center gap-2">
          <TabButtons v-model="scope" :buttons="[{ label: 'All', value: 'All' }, { label: 'Mine', value: 'Mine' }]" />
          <Select v-model="statusFilter" :options="statusFilterOptions" />
          <Select v-model="priorityFilter" :options="priorityFilterOptions" />
          <span v-if="!error" class="ml-auto text-sm text-ink-gray-5">{{ shownTasks.length }} tasks</span>
          <Select v-model="sortBy" :options="sortOptions" />
        </div>

        <div v-if="creating" class="mb-4 flex flex-wrap items-end gap-2 rounded-lg border border-outline-gray-1 bg-surface-white p-3">
          <label class="text-sm">
            {{ view === 'projects' ? 'Project name' : 'Subject' }}
            <input v-model="draft" class="mt-1 block rounded-md border border-outline-gray-2 px-2 py-1" />
          </label>
          <Button variant="solid" :loading="saving" @click="createRecord">Create</Button>
          <Button variant="outline" @click="creating = false">Cancel</Button>
          <span v-if="createError" class="text-sm text-[#be3535]">{{ createError }}</span>
        </div>

        <div v-if="loading" class="space-y-2">
          <div v-for="n in 6" :key="n" class="h-10 animate-pulse rounded-lg bg-surface-gray-2"></div>
        </div>

        <div v-else-if="view === 'projects' || view === 'events'" class="space-y-4">
          <section v-for="group in recordGroups" :key="group.key">
            <button type="button" class="flex w-full items-baseline rounded-md bg-surface-white px-3 py-2 text-left hover:bg-surface-gray-2" @click="toggle(group.key)">
              <span class="font-medium">{{ group.key }}</span>
              <span class="ml-2 text-sm text-ink-gray-5">{{ group.rows.length }}</span>
            </button>
            <div v-if="isOpen(group.key)">
              <button
                v-for="row in group.rows"
                :key="row.name"
                type="button"
                class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-surface-gray-2"
                @click="openRecord(row)"
              >
                <Badge :label="row.status || 'Open'" :theme="themeFor(row.status)" />
                <span class="min-w-0 flex-1 truncate">{{ row.project_name || row.subject || row.name }}</span>
                <span class="shrink-0 text-ink-gray-5">{{ shortDate(row.expected_end_date || row.starts_on) }}</span>
              </button>
            </div>
          </section>
          <p v-if="!recordGroups.length && !error" class="py-16 text-center text-sm text-ink-gray-5">Nothing in this list yet.</p>
        </div>

        <div v-else class="space-y-4">
          <section v-for="group in taskGroups" :key="group.key">
            <button type="button" class="flex w-full items-baseline rounded-md bg-surface-white px-3 py-2 text-left hover:bg-surface-gray-2" @click="toggle(group.key)">
              <span class="font-medium">{{ group.key }}</span>
              <span class="ml-2 text-sm text-ink-gray-5">{{ group.rows.length }}</span>
            </button>
            <div v-if="isOpen(group.key)">
              <button
                v-for="task in group.rows"
                :key="task.name"
                type="button"
                class="grid w-full grid-cols-[auto_minmax(0,1fr)_8rem_7rem_6rem] items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-surface-gray-2"
                @click="router.push(`/delivery/tasks/${encodeURIComponent(task.name)}`)"
              >
                <Badge :label="task.status || 'Open'" :theme="themeFor(task.status)" />
                <span class="truncate font-medium text-ink-gray-8">{{ task.subject || task.name }}</span>
                <span class="truncate text-ink-gray-5">{{ task.project || "—" }}</span>
                <span class="text-ink-gray-5">{{ shortDate(task.exp_end_date) }}</span>
                <span class="text-right" :class="priorityClass(task.priority)">{{ task.priority || "—" }}</span>
              </button>
            </div>
          </section>
          <p v-if="!taskGroups.length && !error" class="py-16 text-center text-sm text-ink-gray-5">No tasks in this view.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import Badge from "frappe-ui/src/components/Badge/Badge.vue";
import Button from "frappe-ui/src/components/Button/Button.vue";
import FeatherIcon from "frappe-ui/src/components/FeatherIcon.vue";
import Select from "frappe-ui/src/components/Select/Select.vue";
import TabButtons from "frappe-ui/src/components/TabButtons/TabButtons.vue";
import DocForm from "../pages/DocForm.vue";
import { createDoc, listDocs, sessionUser } from "../api";

const route = useRoute();
const router = useRouter();
const menuOpen = ref(false);
const loading = ref(false);
const saving = ref(false);
const creating = ref(false);
const createError = ref("");
const draft = ref("");
const error = ref("");
const user = ref("");
const tasks = ref([]);
const projects = ref([]);
const events = ref([]);
const scope = ref("All");
const statusFilter = ref("");
const priorityFilter = ref("");
const sortBy = ref("priority");
const closedGroups = ref({});

const taskStatuses = ["Working", "Pending Review", "Open", "Overdue", "Completed", "Cancelled"];
const closed = new Set(["Completed", "Cancelled", "Closed"]);
const priorityRank = { Urgent: 0, High: 1, Medium: 2, Low: 3 };

const view = computed(() => {
  if (route.path.startsWith("/delivery/events/")) return "event";
  if (route.path.startsWith("/delivery/events")) return "events";
  if (route.path.startsWith("/delivery/projects/")) return "project";
  if (route.path.startsWith("/delivery/projects")) return "projects";
  if (route.path.startsWith("/delivery/tasks/")) return "task";
  return route.query.mine ? "mine" : "all";
});
const recordName = computed(() => route.params.name || "");
const projectName = computed(() => (view.value === "project" ? route.params.name : ""));
const heading = computed(() => {
  if (view.value === "task") return recordName.value || "Task";
  if (view.value === "event") return recordName.value || "Event";
  if (view.value === "events") return "Events";
  if (view.value === "projects") return "Projects";
  if (view.value === "project") {
    const project = projects.value.find((item) => item.name === projectName.value);
    return project?.project_name || projectName.value || "Project";
  }
  return view.value === "mine" ? "My tasks" : "All tasks";
});

const statusFilterOptions = [{ label: "Status", value: "" }, ...taskStatuses.map((status) => ({ label: status, value: status }))];
const priorityFilterOptions = ["", "Urgent", "High", "Medium", "Low"].map((value) => ({ label: value || "Priority", value }));
const sortOptions = [
  { label: "Priority", value: "priority" },
  { label: "Due date", value: "due" },
  { label: "Subject", value: "subject" },
];

const shownTasks = computed(() => {
  let list = tasks.value;
  if (view.value === "project") list = list.filter((task) => task.project === projectName.value);
  if (view.value === "mine" || scope.value === "Mine") list = list.filter((task) => task.owner === user.value);
  if (statusFilter.value) list = list.filter((task) => task.status === statusFilter.value);
  if (priorityFilter.value) list = list.filter((task) => task.priority === priorityFilter.value);
  return sortTasks(list);
});

const taskGroups = computed(() => groupRows(shownTasks.value, taskStatuses, (row) => row.status || "Open"));
const recordGroups = computed(() => {
  const rows = view.value === "projects" ? projects.value : events.value;
  const order = view.value === "projects" ? ["Open", "Completed", "Cancelled"] : ["Open", "Completed", "Closed", "Cancelled"];
  return groupRows(rows, order, (row) => row.status || "Open");
});

function groupRows(rows, order, keyOf) {
  const known = new Set(order);
  const groups = order.map((key) => ({ key, rows: rows.filter((row) => keyOf(row) === key) }));
  const other = rows.filter((row) => !known.has(keyOf(row)));
  if (other.length) groups.push({ key: "Other", rows: other });
  return groups.filter((group) => group.rows.length);
}

function sortTasks(list) {
  const copy = [...list];
  if (sortBy.value === "due") {
    copy.sort((a, b) => String(a.exp_end_date || "9999").localeCompare(String(b.exp_end_date || "9999")));
  } else if (sortBy.value === "subject") {
    copy.sort((a, b) => String(a.subject || "").localeCompare(String(b.subject || "")));
  } else {
    copy.sort((a, b) => (priorityRank[a.priority] ?? 4) - (priorityRank[b.priority] ?? 4));
  }
  return copy;
}

function openCount(name) {
  return tasks.value.filter((task) => task.project === name && !closed.has(task.status)).length;
}
function themeFor(status) {
  if (status === "Working" || status === "Open") return status === "Working" ? "blue" : "gray";
  if (status === "Pending Review" || status === "Overdue") return "orange";
  if (status === "Completed") return "green";
  if (status === "Cancelled") return "red";
  return "gray";
}
function priorityClass(priority) {
  if (priority === "High" || priority === "Urgent") return "text-ink-red-4";
  if (priority === "Medium") return "text-ink-amber-3";
  return "text-ink-gray-5";
}
function shortDate(value) {
  if (!value) return "—";
  return String(value).slice(0, 10);
}
function isOpen(key) {
  if (key in closedGroups.value) return !closedGroups.value[key];
  return !closed.has(key);
}
function toggle(key) {
  closedGroups.value = { ...closedGroups.value, [key]: isOpen(key) };
}
function openRecord(row) {
  if (view.value === "projects") router.push(`/delivery/projects/${encodeURIComponent(row.name)}`);
  else router.push(`/delivery/events/${encodeURIComponent(row.name)}`);
}

async function load() {
  error.value = "";
  if (view.value === "task" || view.value === "event") return;
  loading.value = true;
  try {
    if (!user.value) user.value = await sessionUser().catch(() => "");
    const [taskRows, projectRows, eventRows] = await Promise.all([
      listDocs("Task", ["name", "subject", "status", "priority", "project", "exp_end_date", "owner"], 0, 100),
      listDocs("Project", ["name", "project_name", "status", "expected_end_date", "customer", "owner"], 0, 100),
      listDocs("Event", ["name", "subject", "status", "starts_on", "owner"], 0, 100),
    ]);
    tasks.value = taskRows;
    projects.value = projectRows;
    events.value = eventRows;
  } catch (err) {
    tasks.value = [];
    projects.value = [];
    events.value = [];
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

async function createRecord() {
  const title = draft.value.trim();
  if (!title) {
    createError.value = view.value === "projects" ? "Enter a project name." : "Enter a subject.";
    return;
  }
  saving.value = true;
  createError.value = "";
  try {
    const doc = view.value === "projects"
      ? await createDoc("Project", { project_name: title, status: "Open" })
      : await createDoc("Task", { subject: title, project: view.value === "project" ? projectName.value : undefined, status: "Open" });
    creating.value = false;
    draft.value = "";
    if (doc?.name && view.value !== "projects") router.push(`/delivery/tasks/${encodeURIComponent(doc.name)}`);
    else await load();
  } catch (err) {
    createError.value = err.message;
  } finally {
    saving.value = false;
  }
}

watch(() => route.fullPath, () => {
  creating.value = false;
  scope.value = route.query.mine ? "Mine" : "All";
  load();
}, { immediate: true });
</script>

<style scoped>
.work-side { display: none; }
.work-side.work-side-open { display: flex; }
@media (min-width: 768px) {
  .work-side { display: flex; position: static; }
}
</style>
