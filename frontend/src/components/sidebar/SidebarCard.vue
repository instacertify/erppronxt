<template>
  <div v-show="!collapsed" data-slot="sidebar-card" class="ic-raise rounded-lg border border-outline-gray-2 bg-white p-3">
    <div class="truncate text-sm font-medium text-ink-gray-8">{{ title }}</div>
    <p v-if="description" class="mt-1 text-xs leading-5 text-ink-gray-6">{{ description }}</p>
    <Button
      v-if="action?.label"
      class="mt-3 w-full"
      variant="subtle"
      theme="gray"
      size="sm"
      :label="action.label"
      @click="action.onClick && action.onClick()"
    />
  </div>
</template>

<script setup>
import Button from "frappe-ui/src/components/Button/Button.vue";
import { useSidebarCollapsed } from "./context";

defineProps({
  title: { type: String, default: "" },
  description: { type: String, default: "" },
  action: { type: Object, default: null },
});

const collapsed = useSidebarCollapsed();
</script>
