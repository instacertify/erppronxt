<template>
  <div :class="embedded ? '' : 'mx-auto max-w-6xl p-4 sm:p-6'">
    <div v-if="!area" class="rounded-xl border border-[#e7ebf2] bg-white p-6">
      <h1 class="text-xl font-bold text-[#065175]">Page not found</h1>
      <p class="mt-2 text-sm text-[#64748b]">That area is not part of this frontend.</p>
      <router-link class="mt-4 inline-block text-sm font-semibold text-[#315cf5]" to="/">Back home</router-link>
    </div>
    <template v-else>
      <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div v-if="!embedded">
          <h1 class="text-xl font-bold text-[#065175]">{{ area.title }}</h1>
          <p class="text-sm text-[#64748b]">{{ area.doctype }}</p>
        </div>
        <div class="flex gap-2" :class="embedded ? 'ml-auto' : ''">
          <Button variant="outline" :loading="loading" @click="load">Refresh</Button>
          <Button v-if="area.create" variant="solid" icon-left="plus" @click="openCreate">New</Button>
        </div>
      </div>
      <input
        v-model="query"
        type="search"
        placeholder="Search this list"
        class="mb-3 w-full max-w-sm rounded-md border border-[#e7ebf2] bg-white px-3 py-2 text-sm outline-none focus:border-[#315cf5] focus:ring-2 focus:ring-[#315cf5]/20"
      />
      <p v-if="!loading && !error && (page || hasMore)" class="mb-3 text-sm text-[#64748b]">
        Latest records, 50 at a time. Search looks through this page.
      </p>
      <p v-if="error" class="mb-3 rounded-lg border border-[#fecaca] bg-[#fff0f0] px-4 py-3 text-sm">
        {{ error }}
      </p>
      <div v-if="loading" class="space-y-2">
        <div v-for="n in 4" :key="n" class="h-10 animate-pulse rounded-lg bg-[#e7ebf2]"></div>
      </div>
      <div v-else-if="!error" class="overflow-x-auto rounded-xl border border-[#e7ebf2] bg-white shadow-sm">
        <table class="w-full min-w-[640px] text-left text-sm">
          <thead class="bg-[#f8fafc] text-xs uppercase tracking-wide text-[#64748b]">
            <tr>
              <th v-for="label in area.labels" :key="label" class="px-3 py-2 font-semibold">{{ label }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="!filtered.length">
              <td class="px-3 py-8 text-[#64748b]" :colspan="area.labels.length">
                {{ query ? "Nothing matches that search." : "No records yet." }}
              </td>
            </tr>
            <tr
              v-for="row in filtered"
              :key="row.name"
              class="cursor-pointer border-t border-[#e7ebf2] hover:bg-[#f8fafc]"
              @click="open(row)"
            >
              <td v-for="field in area.fields" :key="field" class="px-3 py-2">{{ display(row[field]) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="!loading && (page || hasMore)" class="mt-3 flex items-center gap-2">
        <Button variant="outline" :disabled="!page" @click="newer">Newer</Button>
        <span class="text-sm text-[#64748b]">Page {{ page + 1 }}</span>
        <Button variant="outline" :disabled="!hasMore" @click="older">Older</Button>
      </div>
      <div v-if="creating" class="mt-4 max-w-md rounded-xl border border-[#e7ebf2] bg-white p-4 shadow-sm">
        <h2 class="mb-3 font-semibold">New {{ area.title }}</h2>
        <label v-for="field in area.create" :key="field.fieldname" class="mb-3 block text-sm">
          {{ field.label }}
          <input v-model="draft[field.fieldname]" class="mt-1 w-full rounded-md border border-[#e7ebf2] px-3 py-2" />
        </label>
        <p v-if="createError" class="mb-2 text-sm text-[#be3535]">{{ createError }}</p>
        <div class="flex gap-2">
          <Button variant="solid" :loading="saving" @click="create">Create</Button>
          <Button variant="outline" @click="creating = false">Cancel</Button>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import { useRouter } from "vue-router";
import Button from "frappe-ui/src/components/Button/Button.vue";
import { areaPath, findArea } from "../areas";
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
const query = ref("");
const draft = reactive({});
const page = ref(0);
const hasMore = ref(false);
let requestId = 0;

const filtered = computed(() => {
  const needle = query.value.trim().toLowerCase();
  if (!needle) return rows.value;
  return rows.value.filter((row) =>
    (area.value?.fields || []).some((field) => String(row[field] ?? "").toLowerCase().includes(needle))
  );
});

function display(value) {
  if (value == null || value === "") return "—";
  return value;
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
  const fields = area.value.fields;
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
  query.value = "";
  creating.value = false;
  page.value = 0;
  load();
}, { immediate: true });
</script>
