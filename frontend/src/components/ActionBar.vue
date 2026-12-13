<template>
  <div class="ic-raise flex w-full flex-wrap items-center gap-3 rounded-lg border border-outline-gray-1 bg-white px-4 py-3">
    <div class="min-w-0">
      <div v-if="eyebrow" class="text-sm text-ink-gray-5">{{ eyebrow }}</div>
      <div class="truncate text-lg font-semibold text-ink-gray-9">{{ title }}</div>
    </div>
    <div class="ms-auto flex min-w-0 flex-wrap items-center gap-2">
      <slot />
      <SplitActions
        :quiet-label="quietLabel"
        :quiet-icon="quietIcon"
        :quiet-loading="quietLoading"
        :primary-label="primaryLabel"
        :primary-icon="primaryIcon"
        :primary-loading="primaryLoading"
        :menu="menu"
        @quiet="$emit('quiet')"
        @primary="$emit('primary')"
      />
    </div>
  </div>
</template>

<script setup>
import SplitActions from "./SplitActions.vue";

defineProps({
  eyebrow: { type: String, default: "" },
  title: { type: String, default: "" },
  quietLabel: { type: String, default: "" },
  quietIcon: { type: String, default: "" },
  quietLoading: { type: Boolean, default: false },
  primaryLabel: { type: String, default: "" },
  primaryIcon: { type: String, default: "" },
  primaryLoading: { type: Boolean, default: false },
  menu: { type: Array, default: () => [] },
});

defineEmits(["quiet", "primary"]);
</script>
