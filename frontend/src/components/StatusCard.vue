<template>
  <button
    type="button"
    class="w-full rounded-6 border border-outline-gray-2 p-4 text-left outline-none hover:bg-surface-gray-1"
    :class="[statusRing(badge), selected ? 'bg-surface-gray-2' : 'bg-surface-base']"
    :aria-current="selected ? 'true' : undefined"
    @click="$emit('open')"
  >
    <div class="flex items-center justify-between gap-3">
      <span class="min-w-0 truncate text-base font-medium text-ink-gray-8">{{ title }}</span>
      <span v-if="badge" class="shrink-0 rounded-full px-1.5 py-0.5 text-xs font-medium" :class="statusPill(badge)">
        {{ badge }}
      </span>
    </div>
    <p v-if="detail" class="mt-1 text-sm text-ink-gray-5">{{ detail }}</p>
  </button>
</template>

<script setup>
import { statusPill, statusRing } from "./statusTone";

defineProps({
  title: { type: String, default: "" },
  badge: { type: String, default: "" },
  detail: { type: String, default: "" },
  selected: { type: Boolean, default: false },
});

defineEmits(["open"]);
</script>
