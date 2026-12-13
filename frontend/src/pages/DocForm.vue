<template>
  <div class="mx-auto max-w-3xl p-4 sm:p-6">
    <button class="ic-link mb-3 text-sm" type="button" @click="back">
      Back to {{ area?.title || "home" }}
    </button>
    <ActionBar
      class="mb-4"
      :eyebrow="area ? `${area.title} · ${area.doctype}` : 'Record'"
      :title="name"
      :quiet-label="area ? 'Open in desk' : ''"
      quiet-icon="external-link"
      :primary-label="area && loaded && !loadError ? 'Save' : ''"
      :primary-loading="saving"
      :menu="area ? [{ label: 'Reload record', icon: 'refresh-cw', onClick: load }] : []"
      @quiet="openDesk"
      @primary="save"
    />
    <p v-if="saved" class="mb-3 rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] px-4 py-3 text-sm">Saved.</p>
    <p v-if="hint" class="mb-3 rounded-lg border border-[#e7ebf2] bg-white px-4 py-3 text-sm">{{ hint }}</p>
    <p v-if="loadError || saveError" class="ic-alert mb-3">
      {{ loadError || saveError }}
    </p>
    <div v-if="loading" class="space-y-2">
      <div v-for="n in 4" :key="n" class="h-12 animate-pulse rounded-lg bg-[#e7ebf2]"></div>
    </div>
    <div v-else-if="area && !loadError" class="ic-raise rounded-xl border border-[#e7ebf2] bg-white p-4">
      <label v-for="field in editable" :key="field" class="mb-3 block text-sm font-medium">
        {{ labelFor(field) }}
        <input
          v-if="!locked.has(field)"
          v-model="form[field]"
          class="mt-1 w-full rounded-md border border-[#e7ebf2] px-3 py-2 font-normal outline-none"
          :class="saveError ? 'focus-visible:focus-ring-red' : saved ? 'focus-visible:focus-ring-green' : 'focus-visible:focus-ring-blue'"
          @input="saved = false"
        />
        <div v-else class="mt-1 rounded-md bg-[#f8fafc] px-3 py-2 font-normal text-[#64748b]">{{ display(form[field]) }}</div>
      </label>
    </div>
    <p v-else-if="!area" class="text-sm text-[#64748b]">That record page is not part of this frontend.</p>
    <section v-if="area && name && !loadError" class="ic-raise mt-6 rounded-xl border border-[#e7ebf2] bg-white p-4">
      <h2 class="mb-4 text-sm font-semibold text-ink-gray-8">Comments</h2>
      <CommentThread :comments="thread" />
      <div class="mt-4">
        <textarea v-model="commentDraft" rows="3" placeholder="Write a comment" class="w-full rounded-md border border-[#e7ebf2] px-3 py-2 text-sm outline-none" :class="commentError ? 'focus-visible:focus-ring-red' : 'focus-visible:focus-ring-blue'"></textarea>
        <div class="mt-2 flex items-center gap-2">
          <Button variant="subtle" theme="gray" size="sm" :loading="commenting" label="Comment" @click="sendComment" />
          <span v-if="commentError" class="text-sm text-[#be3535]">{{ commentError }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import { useRouter } from "vue-router";
import Button from "frappe-ui/src/components/Button/Button.vue";
import CommentThread from "../components/CommentThread.vue";
import { areaPath, deskPath, findArea } from "../areas";
import ActionBar from "../components/ActionBar.vue";
import { createDoc, getDoc, listDocs, saveDoc } from "../api";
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
const notes = ref([]);
const commentDraft = ref("");
const commentError = ref("");
const commenting = ref(false);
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

function ago(value) {
  const then = new Date(String(value || "").replace(" ", "T"));
  if (Number.isNaN(then.getTime())) return "";
  const minutes = Math.max(1, Math.round((Date.now() - then.getTime()) / 60000));
  if (minutes < 60) return minutes === 1 ? "1 minute ago" : `${minutes} minutes ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
  const days = Math.round(hours / 24);
  return days === 1 ? "1 day ago" : `${days} days ago`;
}

const thread = computed(() =>
  notes.value.map((note) => ({
    id: note.name,
    name: note.owner || "Note",
    text: String(note.content || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
    time: ago(note.creation),
  })),
);

function display(value) {
  if (value == null || value === "") return "—";
  return value;
}

function back() {
  router.push(area.value ? areaPath(props.area) : "/");
}

function openDesk() {
  if (!area.value) return;
  window.location.assign(deskPath(area.value.doctype, props.name));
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
    notes.value = await listDocs(
      "Comment",
      ["name", "content", "owner", "creation"],
      0,
      30,
      [["reference_doctype", "=", doctype], ["reference_name", "=", name], ["comment_type", "=", "Comment"]],
      "creation asc",
    ).catch(() => []);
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

async function sendComment() {
  const text = commentDraft.value.trim();
  if (!text || !area.value || !props.name || commenting.value) return;
  commenting.value = true;
  commentError.value = "";
  try {
    await createDoc("Comment", {
      comment_type: "Comment",
      reference_doctype: area.value.doctype,
      reference_name: props.name,
      content: text,
    });
    commentDraft.value = "";
    notes.value = await listDocs(
      "Comment",
      ["name", "content", "owner", "creation"],
      0,
      30,
      [["reference_doctype", "=", area.value.doctype], ["reference_name", "=", props.name], ["comment_type", "=", "Comment"]],
      "creation asc",
    );
  } catch (err) {
    commentError.value = err.message;
  } finally {
    commenting.value = false;
  }
}

watch(() => [props.area, props.name], () => {
  notes.value = [];
  commentDraft.value = "";
  commentError.value = "";
  load();
}, { immediate: true });
</script>
