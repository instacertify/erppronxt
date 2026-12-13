<template>
  <div class="mx-auto max-w-3xl p-4 sm:p-6">
    <button class="text-sm font-semibold text-[#315cf5]" type="button" @click="back">
      Back to {{ area?.title || "home" }}
    </button>
    <div class="mt-2 mb-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-bold text-[#065175]">{{ name }}</h1>
        <p class="text-sm text-[#64748b]">{{ area?.title }} · {{ area?.doctype }}</p>
      </div>
      <Button v-if="area && loaded && !loadError" variant="solid" :loading="saving" @click="save">Save</Button>
    </div>
    <p v-if="saved" class="mb-3 rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] px-4 py-3 text-sm">Saved.</p>
    <p v-if="hint" class="mb-3 rounded-lg border border-[#e7ebf2] bg-white px-4 py-3 text-sm">{{ hint }}</p>
    <p v-if="loadError || saveError" class="mb-3 rounded-lg border border-[#fecaca] bg-[#fff0f0] px-4 py-3 text-sm">
      {{ loadError || saveError }}
    </p>
    <div v-if="loading" class="space-y-2">
      <div v-for="n in 4" :key="n" class="h-12 animate-pulse rounded-lg bg-[#e7ebf2]"></div>
    </div>
    <div v-else-if="area && !loadError" class="rounded-xl border border-[#e7ebf2] bg-white p-4 shadow-sm">
      <label v-for="field in editable" :key="field" class="mb-3 block text-sm font-medium">
        {{ labelFor(field) }}
        <input
          v-if="!locked.has(field)"
          v-model="form[field]"
          class="mt-1 w-full rounded-md border border-[#e7ebf2] px-3 py-2 font-normal outline-none focus:border-[#315cf5] focus:ring-2 focus:ring-[#315cf5]/20"
        />
        <div v-else class="mt-1 rounded-md bg-[#f8fafc] px-3 py-2 font-normal text-[#64748b]">{{ display(form[field]) }}</div>
      </label>
    </div>
    <p v-else-if="!area" class="text-sm text-[#64748b]">That record page is not part of this frontend.</p>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import { useRouter } from "vue-router";
import Button from "frappe-ui/src/components/Button/Button.vue";
import { areaPath, findArea } from "../areas";
import { getDoc, saveDoc } from "../api";
import { changedValues } from "../form-data";

const props = defineProps({ area: String, name: String });
const router = useRouter();
const area = computed(() => findArea(props.area));
const form = reactive({});
const baseline = reactive({});
const loading = ref(false);
const loaded = ref(false);
const saving = ref(false);
const saved = ref(false);
const hint = ref("");
const loadError = ref("");
const saveError = ref("");
let requestId = 0;
const skip = new Set(["name", "modified", "creation", "owner", "docstatus"]);
const locked = new Set([
  "status",
  "grand_total",
  "paid_amount",
  "opportunity_amount",
  "payment_type",
  "amount",
  "currency",
]);
const editable = computed(() => (area.value?.fields || []).filter((field) => !skip.has(field)));

function labelFor(field) {
  const index = area.value?.fields?.indexOf(field) ?? -1;
  return area.value?.labels?.[index] || field;
}

function display(value) {
  if (value == null || value === "") return "—";
  return value;
}

function back() {
  router.push(area.value ? areaPath(props.area) : "/");
}

async function load() {
  const id = ++requestId;
  saved.value = false;
  hint.value = "";
  loaded.value = false;
  if (!area.value) {
    loading.value = false;
    return;
  }
  const doctype = area.value.doctype;
  const name = props.name;
  loading.value = true;
  loadError.value = "";
  saveError.value = "";
  try {
    const doc = await getDoc(doctype, name);
    if (id !== requestId) return;
    if (!doc || typeof doc !== "object") throw new Error("The record did not load.");
    editable.value.forEach((field) => {
      const value = doc[field] ?? "";
      baseline[field] = value;
      form[field] = value;
    });
    loaded.value = true;
  } catch (err) {
    if (id !== requestId) return;
    loadError.value = err.message;
  } finally {
    if (id === requestId) loading.value = false;
  }
}

async function save() {
  if (!loaded.value || loading.value || saving.value || !area.value) return;
  const values = changedValues(form, baseline, editable.value, locked);
  hint.value = "";
  saved.value = false;
  saveError.value = "";
  if (!Object.keys(values).length) {
    hint.value = "No changes to save.";
    return;
  }
  const doctype = area.value.doctype;
  const name = props.name;
  saving.value = true;
  try {
    await saveDoc(doctype, name, values);
    if (name !== props.name || doctype !== area.value?.doctype) return;
    Object.assign(baseline, values);
    saved.value = true;
  } catch (err) {
    if (name === props.name) saveError.value = err.message;
  } finally {
    saving.value = false;
  }
}

watch(() => [props.area, props.name], load, { immediate: true });
</script>
