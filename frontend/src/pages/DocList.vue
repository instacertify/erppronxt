<template>
  <div class="p-6">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-bold text-[#065175]">{{ area?.title || "Records" }}</h1>
        <p class="text-sm text-[#64748b]">{{ area?.doctype }}</p>
      </div>
      <div class="flex gap-2">
        <Button variant="outline" @click="load">Refresh</Button>
        <Button v-if="area?.create" variant="solid" icon-left="plus" @click="creating = true">
          New
        </Button>
      </div>
    </div>
    <p v-if="error" class="mb-3 rounded-lg border border-[#fecaca] bg-[#fff0f0] px-4 py-3 text-sm">
      {{ error }}
    </p>
    <div v-if="loading" class="text-sm text-[#64748b]">Loading {{ area?.title }}…</div>
    <div v-else class="overflow-hidden rounded-xl border border-[#e7ebf2] bg-white">
      <table class="w-full text-left text-sm">
        <thead class="bg-[#f8fafc] text-xs uppercase tracking-wide text-[#64748b]">
          <tr>
            <th v-for="label in area?.labels || []" :key="label" class="px-3 py-2 font-semibold">
              {{ label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="!rows.length">
            <td class="px-3 py-6 text-[#64748b]" :colspan="area?.labels?.length || 1">
              No records yet.
            </td>
          </tr>
          <tr
            v-for="row in rows"
            :key="row.name"
            class="cursor-pointer border-t border-[#e7ebf2] hover:bg-[#f8fafc]"
            @click="open(row)"
          >
            <td v-for="field in area?.fields || []" :key="field" class="px-3 py-2">
              {{ row[field] ?? "" }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-if="creating" class="mt-4 max-w-md rounded-xl border border-[#e7ebf2] bg-white p-4">
      <h2 class="mb-3 font-semibold">New {{ area.title }}</h2>
      <label v-for="field in area.create" :key="field.fieldname" class="mb-3 block text-sm">
        {{ field.label }}
        <input
          v-model="draft[field.fieldname]"
          class="mt-1 w-full rounded-md border border-[#e7ebf2] px-3 py-2"
        />
      </label>
      <div class="flex gap-2">
        <Button variant="solid" :loading="saving" @click="create">Create</Button>
        <Button variant="outline" @click="creating = false">Cancel</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import { useRouter } from "vue-router";
import Button from "frappe-ui/src/components/Button/Button.vue";
import { findArea } from "../areas";
import { createDoc, listDocs } from "../api";

const props = defineProps({ area: String });
const router = useRouter();
const area = computed(() => findArea(props.area));
const rows = ref([]);
const loading = ref(false);
const error = ref("");
const creating = ref(false);
const saving = ref(false);
const draft = reactive({});

async function load() {
  if (!area.value) return;
  loading.value = true;
  error.value = "";
  try {
    rows.value = await listDocs(area.value.doctype, area.value.fields);
  } catch (err) {
    rows.value = [];
    error.value =
      err.status === 403 || err.status === 401
        ? "Sign in to the desk to load these records."
        : err.message;
  } finally {
    loading.value = false;
  }
}

function open(row) {
  router.push(`/list/${props.area}/${encodeURIComponent(row.name)}`);
}

async function create() {
  saving.value = true;
  error.value = "";
  try {
    const doc = await createDoc(area.value.doctype, { ...draft });
    creating.value = false;
    router.push(`/list/${props.area}/${encodeURIComponent(doc.name)}`);
  } catch (err) {
    error.value = err.message;
  } finally {
    saving.value = false;
  }
}

watch(() => props.area, load, { immediate: true });
</script>
