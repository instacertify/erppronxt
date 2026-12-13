<template>
  <div class="flex h-screen bg-surface-gray-1 text-ink-gray-9">
    <button
      v-if="menuOpen"
      type="button"
      class="fixed inset-0 z-20 bg-black/30 md:hidden"
      aria-label="Close menu"
      @click="menuOpen = false"
    ></button>
    <Sidebar v-model:collapsed="collapsed" :class="{ 'ic-app-side-open': menuOpen }" @click="menuOpen = false">
      <SidebarHeader :subtitle="user || 'Sales'" :logo="brandLogo" :menu-items="workspaceMenu" />
      <div class="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-1.5 py-1">
        <SidebarItem
          v-for="item in crmNav"
          :key="item.area"
          :label="item.label"
          :icon="item.icon"
          :route="crmTo(item.area)"
          :active="active(item.area)"
        />
        <SidebarLabel divider>Pinned views</SidebarLabel>
        <SidebarItem label="Open deals" icon="star" :active="pin === 'open'" @click="setPin('open')" />
        <SidebarItem label="Closing this month" icon="calendar" :active="pin === 'month'" @click="setPin('month')" />
        <SidebarLabel divider>More</SidebarLabel>
        <SidebarItem
          v-for="item in moreNav"
          :key="item.area"
          :label="item.label"
          :icon="item.icon"
          :route="areaPath(item.area)"
          :active="active(item.area)"
        />
        <SidebarSection label="Workspace" collapsible>
          <SidebarItem label="HRMS" icon="users" route="/hrms" />
          <SidebarItem label="Testing and labs" icon="clipboard" route="/testing-labs" />
        </SidebarSection>
      </div>
      <SidebarCard class="mx-2 mb-1 mt-auto" v-bind="deskCard" />
      <div class="px-1.5 pb-2">
        <SidebarCollapseToggle />
      </div>
    </Sidebar>
    <div class="flex min-w-0 flex-1 flex-col">
      <div class="border-b border-outline-gray-1 bg-surface-gray-1 px-3 py-2">
        <button type="button" class="ic-menu mb-2 md:hidden" @click="menuOpen = !menuOpen">Menu</button>
        <ActionBar
          eyebrow="Sales"
          :title="title"
          quiet-label="Refresh"
          quiet-icon="refresh-cw"
          :quiet-loading="loading && !name"
          :primary-label="canCreate && !name ? newLabel : ''"
          primary-icon="plus"
          :menu="deskMenu"
          @quiet="load"
          @primary="openCreate()"
        >
          <TabButtons
            v-if="board && !name"
            v-model="view"
            :buttons="[{ label: 'Board', value: 'Board' }, { label: 'List', value: 'List' }]"
          />
          <input
            v-if="!name && board && view === 'Board'"
            v-model="query"
            type="search"
            placeholder="Search"
            class="w-40 rounded-md border border-outline-gray-2 bg-surface-white px-2 py-1 text-sm outline-none focus-visible:focus-ring-blue"
          />
        </ActionBar>
      </div>
      <p v-if="moveError" class="ic-alert mx-4 mt-3">{{ moveError }}</p>
      <p v-if="error && (name || area === 'notifications' || (board && view === 'Board'))" class="ic-alert mx-4 mt-3">{{ error }}</p>
      <div v-if="name" class="min-h-0 flex-1 overflow-auto">
        <DocForm :area="area" :name="name" />
      </div>
      <div v-else-if="area === 'notifications'" class="min-h-0 flex-1 overflow-auto p-4">
        <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <router-link
            v-for="item in notices"
            :key="item.key"
            :to="areaPath(item.area)"
            class="ic-raise rounded-lg border border-outline-gray-1 bg-surface-white p-4"
          >
            <div class="text-sm text-ink-gray-6">{{ item.label }}</div>
            <div class="mt-2 text-2xl font-semibold text-ink-gray-9">{{ noticeValues[item.key] ?? "—" }}</div>
          </router-link>
        </div>
      </div>
      <div v-else-if="loading && board && view === 'Board'" class="grid flex-1 grid-cols-4 gap-3 p-4">
        <div v-for="n in 4" :key="n" class="h-64 animate-pulse rounded-lg bg-surface-gray-2"></div>
      </div>
      <DealBoard
        v-else-if="board && view === 'Board'"
        class="min-h-0 flex-1"
        :rows="visibleRows"
        :card="board"
        @move="moveCard"
        @add="addInColumn"
      />
      <div v-else class="min-h-0 flex-1 overflow-auto p-4">
        <RecordBrowser
          :rows="pinnedRows"
          :loading="loading"
          :error="error"
          :crumbs="[{ label: 'Home', route: '/' }, { label: 'Sales', route: '/sales' }, { label: title }]"
          :name-field="listShape.nameField"
          :status-field="listShape.statusField"
          :detail-field="listShape.detailField"
          :detail-label="listShape.detailLabel"
          icon="file-text"
          @open="openRow"
        />
      </div>
      <div v-if="creating" class="border-t border-outline-gray-1 bg-surface-white p-4">
        <div class="flex flex-wrap items-end gap-2">
          <label v-for="field in listArea.create" :key="field.fieldname" class="text-sm">
            {{ field.label }}
            <input v-model="draft[field.fieldname]" class="mt-1 block rounded-md border border-outline-gray-2 px-2 py-1 outline-none" :class="createError ? 'focus-visible:focus-ring-red' : 'focus-visible:focus-ring-blue'" />
          </label>
          <span v-if="createStatus" class="pb-1 text-sm text-ink-gray-6">Status: {{ createStatus }}</span>
          <Button variant="subtle" theme="gray" size="sm" :loading="saving" label="Create" @click="create" />
          <Button variant="subtle" theme="gray" size="sm" label="Cancel" @click="creating = false" />
          <span v-if="createError" class="text-sm text-[#be3535]">{{ createError }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import Button from "frappe-ui/src/components/Button/Button.vue";
import TabButtons from "frappe-ui/src/components/TabButtons/TabButtons.vue";
import DocForm from "../pages/DocForm.vue";
import DealBoard from "./DealBoard.vue";
import RecordBrowser from "../components/RecordBrowser.vue";
import Sidebar from "../components/sidebar/Sidebar.vue";
import SidebarHeader from "../components/sidebar/SidebarHeader.vue";
import SidebarItem from "../components/sidebar/SidebarItem.vue";
import SidebarLabel from "../components/sidebar/SidebarLabel.vue";
import SidebarSection from "../components/sidebar/SidebarSection.vue";
import SidebarCard from "../components/sidebar/SidebarCard.vue";
import SidebarCollapseToggle from "../components/sidebar/SidebarCollapseToggle.vue";
import { brandLogo, deskCard, workspaceMenu } from "../components/sidebar/context";
import { crmNav, moreNav, boards, pageTitle } from "./pages";
import ActionBar from "../components/ActionBar.vue";
import { areaPath, deskPath, findArea } from "../areas";
import { countDocs, createDoc, listDocs, saveDoc, sessionUser } from "../api";
import { createPayload } from "../form-data";
import { sections } from "../dashboard";

const props = defineProps({ area: String, name: String });
const route = useRoute();
const router = useRouter();
const menuOpen = ref(false);
const collapsed = ref(false);
const view = ref("Board");
const query = ref("");
const rows = ref([]);
const loading = ref(false);
const saving = ref(false);
const creating = ref(false);
const createStatus = ref("");
const error = ref("");
const moveError = ref("");
const createError = ref("");
const user = ref("");
const draft = reactive({});
const noticeValues = reactive({});
const pin = computed(() => String(route.query.pin || ""));

const board = computed(() => boards[props.area] || null);
const listArea = computed(() => findArea(props.area));
const title = computed(() => pageTitle(props.area));
const canCreate = computed(() => Boolean(listArea.value?.create?.length));
const newLabel = computed(() => {
  if (props.area === "opportunities") return "New deal";
  if (props.area === "leads") return "New lead";
  return "New";
});
const deskMenu = computed(() => {
  const doctype = board.value?.doctype || listArea.value?.doctype;
  if (!doctype || props.name) return [];
  return [{ label: "Open in desk", icon: "external-link", onClick: () => window.location.assign(deskPath(doctype)) }];
});
const notices = sections.find((section) => section.id === "sales")?.insights || [];

const pinnedRows = computed(() => {
  let list = rows.value;
  if (props.area === "opportunities" && pin.value === "open") {
    list = list.filter((row) => ["Open", "Replied", "Quotation"].includes(row.status));
  }
  if (props.area === "opportunities" && pin.value === "month") {
    const month = new Date().toISOString().slice(0, 7);
    list = list.filter((row) => String(row.expected_closing || "").startsWith(month));
  }
  return list;
});
const visibleRows = computed(() => {
  const needle = query.value.trim().toLowerCase();
  if (!needle) return pinnedRows.value;
  return pinnedRows.value.filter((row) => JSON.stringify(row).toLowerCase().includes(needle));
});
const listShape = computed(() => {
  const current = listArea.value;
  const fields = current?.fields || board.value?.fields || [];
  const labels = current?.labels || [];
  const nameField = current?.titleField && fields.includes(current.titleField)
    ? current.titleField
    : fields.find((field) => !["name", "status", "modified", "owner"].includes(field)) || "name";
  const statusField = fields.includes("status") ? "status" : "";
  const detailField = [...fields].reverse().find((field) => !["name", "status", "modified", "owner", nameField].includes(field)) || "";
  return { nameField, statusField, detailField, detailLabel: labels[fields.indexOf(detailField)] || "Detail" };
});

function active(area) {
  return props.area === area;
}

function crmTo(area) {
  if (area === "notifications") return "/sales/notifications";
  if (area === "tasks") return "/delivery/tasks";
  return areaPath(area);
}

function setPin(next) {
  const value = pin.value === next ? undefined : next;
  router.push({ path: "/sales/opportunities", query: value ? { pin: value } : {} });
}

function openRow(row) {
  router.push(areaPath(props.area, row.name));
}

function openCreate(status = "") {
  createError.value = "";
  createStatus.value = status;
  (listArea.value?.create || []).forEach((field) => {
    draft[field.fieldname] = "";
  });
  creating.value = true;
}

function addInColumn(status) {
  if (!canCreate.value) return;
  openCreate(status);
}

async function load() {
  if (!props.area) {
    router.replace("/sales/opportunities");
    return;
  }
  if (props.area === "tasks") {
    router.replace("/delivery/tasks");
    return;
  }
  error.value = "";
  moveError.value = "";
  if (props.name || props.area === "notifications") {
    if (props.area === "notifications") {
      await Promise.all(notices.map(async (item) => {
        try {
          noticeValues[item.key] = await countDocs(item.doctype, item.filters);
        } catch {
          noticeValues[item.key] = "—";
        }
      }));
    }
    return;
  }
  const spec = board.value;
  const area = listArea.value;
  if (!spec && !area) {
    error.value = "That page is not part of sales.";
    rows.value = [];
    return;
  }
  loading.value = true;
  try {
    if (!user.value) user.value = await sessionUser().catch(() => "");
    const doctype = spec?.doctype || area.doctype;
    const fields = [...new Set([...(spec?.fields || area.fields || []), "modified", "owner"])];
    rows.value = await listDocs(doctype, fields, 0, 100);
  } catch (err) {
    rows.value = [];
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

async function moveCard({ row, status }) {
  const previous = row.status;
  row.status = status;
  moveError.value = "";
  try {
    await saveDoc(board.value.doctype, row.name, { status });
  } catch (err) {
    row.status = previous;
    moveError.value = err.message;
  }
}

async function create() {
  const missing = (listArea.value?.create || []).filter((field) => field.reqd && !String(draft[field.fieldname] || "").trim());
  if (missing.length) {
    createError.value = `Enter ${missing.map((field) => field.label).join(", ")}.`;
    return;
  }
  if (saving.value) return;
  saving.value = true;
  createError.value = "";
  const values = createPayload(listArea.value.create, draft);
  if (props.area === "opportunities") {
    values.opportunity_from = "Customer";
    values.status = createStatus.value || "Open";
  } else if (props.area === "leads" && createStatus.value) {
    values.status = createStatus.value;
  }
  try {
    const doc = await createDoc(listArea.value.doctype, values);
    creating.value = false;
    if (doc?.name) router.push(areaPath(props.area, doc.name));
  } catch (err) {
    createError.value = err.message;
  } finally {
    saving.value = false;
  }
}

watch(() => [props.area, props.name], () => {
  query.value = "";
  creating.value = false;
  if (board.value) view.value = "Board";
  else view.value = "List";
  load();
}, { immediate: true });

sessionUser().then((name) => {
  user.value = name || "";
}).catch(() => {});
</script>

