<template>
  <div data-slot="sidebar-section" class="mt-2 flex flex-col" :data-state="closed ? 'collapsed' : 'expanded'">
    <div v-if="label" class="relative flex items-center px-2 py-1.5">
      <h3 class="text-xs font-medium text-ink-gray-5 duration-300" :class="collapsed ? 'w-0 overflow-hidden opacity-0' : 'opacity-100'">
        <button
          v-if="collapsible"
          type="button"
          class="flex items-center gap-1 rounded"
          :aria-expanded="!closed"
          @click="closed = !closed"
        >
          {{ label }}
          <FeatherIcon name="chevron-right" class="h-3.5 w-3.5 transition" :class="closed ? '' : 'rotate-90'" />
        </button>
        <template v-else>{{ label }}</template>
      </h3>
      <div v-if="collapsed" aria-hidden="true" class="absolute inset-0 flex items-center px-2">
        <hr class="w-full border-t border-outline-gray-2" />
      </div>
    </div>
    <div v-show="!closed" role="group" class="flex flex-col gap-0.5">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import FeatherIcon from "frappe-ui/src/components/FeatherIcon.vue";
import { useSidebarCollapsed } from "./context";

defineProps({
  label: { type: String, default: "" },
  collapsible: { type: Boolean, default: false },
});

const collapsed = useSidebarCollapsed();
const closed = ref(false);
</script>
