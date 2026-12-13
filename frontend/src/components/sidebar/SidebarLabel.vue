<template>
  <div data-slot="sidebar-label" class="relative flex h-7 items-center ps-2">
    <h3 class="text-xs font-medium text-ink-gray-5 duration-300" :class="collapsed ? 'w-0 overflow-hidden opacity-0' : 'opacity-100'">
      <slot />
    </h3>
    <div v-if="divider && collapsed" aria-hidden="true" class="absolute inset-0 flex items-center px-2">
      <hr class="w-full border-t border-outline-gray-2" />
    </div>
  </div>
</template>

<script setup>
import { useSidebarCollapsed } from "./context";

defineProps({
  divider: { type: Boolean, default: false },
});

const collapsed = useSidebarCollapsed();
</script>
