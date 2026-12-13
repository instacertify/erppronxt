<template>
  <div>
    <Breadcrumbs v-if="crumbs.length" :items="crumbs" class="mb-3" />
    <div class="mb-3 flex flex-wrap items-center gap-2">
      <label class="relative block w-64">
        <FeatherIcon name="search" class="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-gray-5" />
        <input
          v-model="query"
          type="search"
          placeholder="Search"
          class="w-full rounded-md border border-outline-gray-2 bg-surface-white py-1 pl-8 pr-2 text-sm outline-none focus-visible:focus-ring-blue"
        />
      </label>
      <Select v-if="statusOptions.length > 1" v-model="status" :options="statusOptions" class="outline-none focus-visible:!ring-0 focus-visible:focus-ring-blue" />
    </div>
    <p v-if="error" class="ic-alert mb-3">{{ error }}</p>
    <div v-if="loading" class="space-y-2">
      <div v-for="n in 5" :key="n" class="h-10 animate-pulse rounded-lg bg-surface-gray-2"></div>
    </div>
    <div v-else-if="!error && groups.length" class="overflow-x-auto">
      <div class="min-w-[720px]">
        <div class="sticky top-0 grid grid-cols-[minmax(0,1.4fr)_10rem_9rem_8rem] gap-2 bg-surface-gray-1 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-ink-gray-5">
          <button type="button" class="text-left" @click="toggleSort('name')">Name {{ mark('name') }}</button>
          <span>Status</span>
          <button type="button" class="text-left" @click="toggleSort('modified')">Modified {{ mark('modified') }}</button>
          <span class="text-right">{{ detailLabel }}</span>
        </div>
        <section v-for="group in groups" :key="group.key" class="mt-3">
          <h3 class="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-ink-gray-5">{{ group.label }}</h3>
          <button
            v-for="row in group.items"
            :key="row.name"
            type="button"
            class="grid w-full grid-cols-[minmax(0,1.4fr)_10rem_9rem_8rem] items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-surface-gray-1"
            @click="$emit('open', row)"
          >
            <span class="flex min-w-0 items-center gap-2">
              <FeatherIcon :name="icon" class="h-4 w-4 shrink-0 text-ink-gray-5" />
              <span class="truncate text-ink-gray-8">{{ nameOf(row) }}</span>
            </span>
            <span class="min-w-0">
              <span v-if="statusOf(row)" class="chip" :class="statusPill(statusOf(row))">{{ statusOf(row) }}</span>
              <span v-else class="text-ink-gray-6">—</span>
            </span>
            <span class="text-ink-gray-6">{{ relativeLabel(daysAgo(row.modified)) }}</span>
            <span class="truncate text-right text-ink-gray-6">{{ detailOf(row) || "—" }}</span>
          </button>
        </section>
      </div>
    </div>
    <div v-else-if="!error" class="flex flex-col items-center gap-1 py-16 text-center">
      <FeatherIcon :name="filtering ? 'search' : 'folder'" class="h-6 w-6 text-ink-gray-4" />
      <p class="text-sm font-medium text-ink-gray-7">{{ filtering ? "Nothing matches" : "Nothing here yet" }}</p>
      <p class="text-sm text-ink-gray-5">{{ filtering ? "Try a different search or status." : "New records will show up in this list." }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import Breadcrumbs from "frappe-ui/src/components/Breadcrumbs/Breadcrumbs.vue";
import Select from "frappe-ui/src/components/Select/Select.vue";
import FeatherIcon from "frappe-ui/src/components/FeatherIcon.vue";
import { statusPill } from "./statusTone";

const props = defineProps({
  rows: { type: Array, default: () => [] },
  loading: Boolean,
  error: String,
  crumbs: { type: Array, default: () => [] },
  nameField: { type: String, default: "name" },
  statusField: { type: String, default: "status" },
  detailField: { type: String, default: "" },
  detailLabel: { type: String, default: "Detail" },
  icon: { type: String, default: "file-text" },
});
defineEmits(["open"]);

const query = ref("");
const status = ref("all");
const sortField = ref("modified");
const sortDirection = ref("asc");

const buckets = [
  { key: "today", label: "Today", match: (days) => days <= 0 },
  { key: "yesterday", label: "Yesterday", match: (days) => days === 1 },
  { key: "this-week", label: "This week", match: (days) => days >= 2 && days <= 6 },
  { key: "last-week", label: "Last week", match: (days) => days >= 7 && days <= 13 },
  { key: "earlier", label: "Earlier", match: (days) => days >= 14 },
];

const statusOptions = computed(() => {
  const values = [...new Set(props.rows.map((row) => statusOf(row)).filter(Boolean))];
  return [{ label: "All statuses", value: "all" }, ...values.map((value) => ({ label: value, value }))];
});

const filtering = computed(() => Boolean(query.value.trim()) || status.value !== "all");

function nameOf(row) {
  return row[props.nameField] || row.name || "—";
}
function statusOf(row) {
  return row[props.statusField] == null ? "" : String(row[props.statusField]);
}
function detailOf(row) {
  if (!props.detailField) return "";
  const value = row[props.detailField];
  return value == null || value === "" ? "" : String(value);
}
function daysAgo(value) {
  if (!value) return 99;
  const then = new Date(String(value).replace(" ", "T"));
  if (Number.isNaN(then.getTime())) return 99;
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const day = new Date(then);
  day.setHours(0, 0, 0, 0);
  return Math.round((start - day) / 86400000);
}
function relativeLabel(days) {
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 14) return "Last week";
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  const months = Math.floor(days / 30);
  return `${months} ${months === 1 ? "month" : "months"} ago`;
}
function toggleSort(field) {
  if (sortField.value === field) sortDirection.value = sortDirection.value === "asc" ? "desc" : "asc";
  else {
    sortField.value = field;
    sortDirection.value = "asc";
  }
}
function mark(field) {
  if (sortField.value !== field) return "";
  return sortDirection.value === "asc" ? "↑" : "↓";
}
function compare(a, b) {
  const factor = sortDirection.value === "desc" ? -1 : 1;
  if (sortField.value === "name") return factor * String(nameOf(a)).localeCompare(String(nameOf(b)));
  return factor * (daysAgo(a.modified) - daysAgo(b.modified)) || String(nameOf(a)).localeCompare(String(nameOf(b)));
}

const groups = computed(() => {
  const needle = query.value.trim().toLowerCase();
  const visible = props.rows.filter((row) => {
    const matchesStatus = status.value === "all" || statusOf(row) === status.value;
    const matchesQuery = !needle || JSON.stringify(row).toLowerCase().includes(needle);
    return matchesStatus && matchesQuery;
  });
  const sorted = [...visible].sort(compare);
  return buckets
    .map((bucket) => ({ ...bucket, items: sorted.filter((row) => bucket.match(daysAgo(row.modified))) }))
    .filter((group) => group.items.length);
});
</script>
