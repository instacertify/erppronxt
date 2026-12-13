<template>
  <div class="p-6">
    <div class="mb-4 flex items-center justify-between gap-3">
      <div>
        <button class="text-sm text-[#315cf5]" type="button" @click="back">Back to list</button>
        <h1 class="text-xl font-bold text-[#065175]">{{ name }}</h1>
        <p class="text-sm text-[#64748b]">{{ area?.doctype }}</p>
      </div>
      <Button variant="solid" :loading="saving" @click="save">Save</Button>
    </div>
    <p v-if="error" class="mb-3 rounded-lg border border-[#fecaca] bg-[#fff0f0] px-4 py-3 text-sm">
      {{ error }}
    </p>
    <div v-if="loading" class="text-sm text-[#64748b]">Loading…</div>
    <div v-else class="max-w-2xl rounded-xl border border-[#e7ebf2] bg-white p-4">
      <label v-for="field in editable" :key="field" class="mb-3 block text-sm">
        {{ field }}
        <input v-model="form[field]" class="mt-1 w-full rounded-md border border-[#e7ebf2] px-3 py-2" />
      </label>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import { useRouter } from "vue-router";
import Button from "frappe-ui/src/components/Button/Button.vue";
import { findArea } from "../areas";
import { getDoc, saveDoc } from "../api";

const props = defineProps({ area: String, name: String });
const router = useRouter();
const area = computed(() => findArea(props.area));
const form = reactive({});
const loading = ref(false);
const saving = ref(false);
const error = ref("");
const skip = new Set(["name", "modified", "creation", "owner", "docstatus"]);
const editable = computed(() => (area.value?.fields || []).filter((field) => !skip.has(field)));

function back() {
  router.push(`/list/${props.area}`);
}

async function load() {
  if (!area.value) return;
  loading.value = true;
  error.value = "";
  try {
    const doc = await getDoc(area.value.doctype, props.name);
    editable.value.forEach((field) => {
      form[field] = doc[field] ?? "";
    });
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

async function save() {
  saving.value = true;
  error.value = "";
  try {
    const values = {};
    editable.value.forEach((field) => {
      values[field] = form[field];
    });
    await saveDoc(area.value.doctype, props.name, values);
  } catch (err) {
    error.value = err.message;
  } finally {
    saving.value = false;
  }
}

watch(() => [props.area, props.name], load, { immediate: true });
</script>
