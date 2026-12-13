<template>
  <div>
    <div class="truncate text-sm font-medium text-ink-gray-9">{{ title }}</div>
    <div v-if="subtitle" class="mt-0.5 truncate text-xs text-ink-gray-5">{{ subtitle }}</div>
    <div v-if="value" class="mt-2 text-sm font-semibold text-ink-gray-8">{{ value }}</div>
    <div class="mt-3 flex items-center gap-2">
      <span
        v-if="owner"
        class="flex size-6 items-center justify-center rounded-full bg-surface-gray-2 text-[10px] font-semibold text-ink-gray-7"
        :title="owner"
      >{{ initials }}</span>
      <span v-if="due" class="text-xs text-ink-gray-5">{{ due }}</span>
      <span v-if="tag" class="ml-auto truncate rounded-full bg-surface-gray-2 px-2 py-0.5 text-xs text-ink-gray-6">{{ tag }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  title: String,
  subtitle: String,
  value: String,
  owner: String,
  due: String,
  tag: String,
});

const initials = computed(() => {
  const parts = String(props.owner || "").trim().split(/\s+/).filter(Boolean);
  return parts.slice(0, 2).map((part) => part[0]?.toUpperCase() || "").join("") || "?";
});
</script>
