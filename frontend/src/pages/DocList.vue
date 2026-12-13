<template>
  <div :class="embedded ? '' : 'mx-auto max-w-6xl p-4 sm:p-6'">
    <div v-if="!area" class="rounded-xl border border-[#e7ebf2] bg-white p-6">
      <h1 class="ic-heading text-xl font-bold">Page not found</h1>
      <p class="mt-2 text-sm text-[#64748b]">That area is not part of this frontend.</p>
      <router-link class="ic-link mt-4 inline-block text-sm" to="/">Back home</router-link>
    </div>
    <template v-else>
      <ActionBar
        v-if="!embedded"
        class="mb-4"
        :eyebrow="area.doctype"
        :title="area.title"
        quiet-label="Refresh"
        quiet-icon="refresh-cw"
        :quiet-loading="loading"
        :primary-label="area.create ? 'New' : ''"
        primary-icon="plus"
        :menu="[{ label: 'Open in desk', icon: 'external-link', onClick: () => window.location.assign(deskPath(area.doctype)) }]"
        @quiet="load"
        @primary="openCreate"
      />
      <div v-else class="mb-4 flex justify-end">
        <SplitActions
          quiet-label="Refresh"
          quiet-icon="refresh-cw"
          :quiet-loading="loading"
          :primary-label="area.create ? 'New' : ''"
          primary-icon="plus"
          :menu="[{ label: 'Open in desk', icon: 'external-link', onClick: () => window.location.assign(deskPath(area.doctype)) }]"
          @quiet="load"
          @primary="openCreate"
        />
      </div>
      <p v-if="!loading && !error && (page || hasMore)" class="mb-3 text-sm text-ink-gray-5">
        Latest records, 50 at a time. Search looks through this page.
      </p>
      <RecordBrowser
        :rows="rows"
        :loading="loading"
        :error="error"
        :crumbs="crumbs"
        :name-field="shape.nameField"
        :status-field="shape.statusField"
        :detail-field="shape.detailField"
        :detail-label="shape.detailLabel"
        :icon="shape.icon"
        @open="open"
      />
      <div v-if="!loading && (page || hasMore)" class="mt-3 flex items-center gap-2">
        <Button variant="subtle" theme="gray" size="sm" :disabled="!page" label="Newer" @click="newer" />
        <span class="text-sm text-[#64748b]">Page {{ page + 1 }}</span>
        <Button variant="subtle" theme="gray" size="sm" :disabled="!hasMore" label="Older" @click="older" />
      </div>
      <div v-if="creating" class="ic-raise mt-4 max-w-md rounded-xl border border-[#e7ebf2] bg-white p-4">
        <h2 class="mb-3 font-semibold">New {{ area.title }}</h2>
        <label v-for="field in area.create" :key="field.fieldname" class="mb-3 block text-sm">
          {{ field.label }}
          <input v-model="draft[field.fieldname]" class="mt-1 w-full rounded-md border border-[#e7ebf2] px-3 py-2 outline-none" :class="createError ? 'focus-visible:focus-ring-red' : 'focus-visible:focus-ring-blue'" />
        </label>
        <p v-if="createError" class="mb-2 text-sm text-[#be3535]">{{ createError }}</p>
        <div class="flex gap-2">
          <Button variant="subtle" theme="gray" size="sm" :loading="saving" label="Create" @click="create" />
          <Button variant="subtle" theme="gray" size="sm" label="Cancel" @click="creating = false" />
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import { useRouter } from "vue-router";
import Button from "frappe-ui/src/components/Button/Button.vue";
import { areaPath, deskPath, findArea, findHubByArea } from "../areas";
import RecordBrowser from "../components/RecordBrowser.vue";
import ActionBar from "../components/ActionBar.vue";
import SplitActions from "../components/SplitActions.vue";
import { createDoc, listDocs } from "../api";
import { createPayload } from "../form-data";

const props = defineProps({ area: String, embedded: Boolean });
const router = useRouter();
const area = computed(() => findArea(props.area));
const rows = ref([]);
const loading = ref(false);
const error = ref("");
const creating = ref(false);
const saving = ref(false);
const createError = ref("");
const draft = reactive({});
const page = ref(0);
const hasMore = ref(false);
let requestId = 0;

const shape = computed(() => listShape(area.value));
const crumbs = computed(() => {
  const items = [{ label: "Home", route: "/" }];
  const hub = findHubByArea(props.area);
  if (hub) items.push({ label: hub.title, route: `/${hub.name}` });
  if (area.value) items.push({ label: area.value.title });
  return items;
});

function listShape(current) {
  const fields = current?.fields || [];
  const labels = current?.labels || [];
  const nameField = current?.titleField && fields.includes(current.titleField)
    ? current.titleField
    : fields.find((field) => field !== "name") || "name";
  const statusField = fields.includes("status") ? "status" : "";
  const detailField = [...fields].reverse().find((field) => !["name", "status", "modified", "owner", nameField].includes(field)) || "";
  const detailLabel = labels[fields.indexOf(detailField)] || "Detail";
  const icon = current?.doctype?.includes("Document") || current?.name === "notes" ? "file-text" : "file";
  return { nameField, statusField, detailField, detailLabel, icon };
}

async function load() {
  const id = ++requestId;
  if (!area.value) {
    rows.value = [];
    error.value = "";
    loading.value = false;
    hasMore.value = false;
    return;
  }
  const doctype = area.value.doctype;
  const fields = [...new Set([...(area.value.fields || []), "modified", "owner"])];
  const start = page.value * 50;
  loading.value = true;
  error.value = "";
  try {
    const next = await listDocs(doctype, fields, start);
    if (id !== requestId) return;
    rows.value = next;
    hasMore.value = next.length === 50;
  } catch (err) {
    if (id !== requestId) return;
    rows.value = [];
    hasMore.value = false;
    error.value = err.message;
  } finally {
    if (id === requestId) loading.value = false;
  }
}

function newer() {
  if (!page.value || loading.value) return;
  page.value -= 1;
  load();
}

function older() {
  if (!hasMore.value || loading.value) return;
  page.value += 1;
  load();
}

function open(row) {
  router.push(areaPath(props.area, row.name));
}

function openCreate() {
  createError.value = "";
  (area.value.create || []).forEach((field) => {
    draft[field.fieldname] = "";
  });
  creating.value = true;
}

async function create() {
  const missing = (area.value.create || []).filter((field) => field.reqd && !String(draft[field.fieldname] || "").trim());
  if (missing.length) {
    createError.value = `Enter ${missing.map((field) => field.label).join(", ")}.`;
    return;
  }
  if (saving.value) return;
  const areaName = props.area;
  const doctype = area.value.doctype;
  const values = createPayload(area.value.create, draft);
  saving.value = true;
  createError.value = "";
  try {
    const doc = await createDoc(doctype, values);
    if (!doc?.name) throw new Error("The record was saved but the site did not return its name.");
    creating.value = false;
    router.push(areaPath(areaName, doc.name));
  } catch (err) {
    createError.value = err.message;
  } finally {
    saving.value = false;
  }
}

watch(() => props.area, () => {
  creating.value = false;
  page.value = 0;
  load();
}, { immediate: true });
</script>
