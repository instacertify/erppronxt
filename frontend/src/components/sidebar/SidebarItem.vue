<template>
  <div
    data-slot="sidebar-item"
    :data-state="resolvedActive ? 'active' : 'inactive'"
    class="group/sidebar-item flex h-7 items-center rounded-md transition"
    :class="resolvedActive ? 'bg-white text-ink-gray-9 shadow-sm' : 'text-ink-gray-7 hover:bg-surface-gray-3'"
  >
    <router-link
      v-if="route"
      :to="route"
      class="flex h-full min-w-0 flex-1 items-center rounded-md ps-2"
      :aria-current="resolvedActive ? 'page' : undefined"
      :title="collapsed ? label : undefined"
      @click="onClick"
    >
      <span class="grid shrink-0 place-items-center">
        <FeatherIcon v-if="icon" :name="icon" class="h-4 w-4 text-ink-gray-6" />
        <span v-else class="size-4"></span>
      </span>
      <span class="min-w-0 flex-1 truncate text-sm duration-300" :class="collapsed ? 'ml-0 w-0 opacity-0' : 'ml-2 opacity-100'">
        <slot>{{ label }}</slot>
      </span>
    </router-link>
    <button
      v-else
      type="button"
      class="flex h-full min-w-0 flex-1 items-center rounded-md ps-2 text-left"
      :title="collapsed ? label : undefined"
      @click="onClick"
    >
      <span class="grid shrink-0 place-items-center">
        <FeatherIcon v-if="icon" :name="icon" class="h-4 w-4 text-ink-gray-6" />
        <span v-else class="size-4"></span>
      </span>
      <span class="min-w-0 flex-1 truncate text-sm duration-300" :class="collapsed ? 'ml-0 w-0 opacity-0' : 'ml-2 opacity-100'">
        <slot>{{ label }}</slot>
      </span>
    </button>
    <div class="flex shrink-0 items-center" :class="collapsed ? 'w-0 overflow-hidden opacity-0' : 'opacity-100'">
      <slot name="suffix">
        <span v-if="suffix" class="me-2 text-xs text-ink-gray-5">{{ suffix }}</span>
      </slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import FeatherIcon from "frappe-ui/src/components/FeatherIcon.vue";
import { useSidebarCollapsed } from "./context";

const props = defineProps({
  label: { type: String, default: "" },
  icon: { type: String, default: "" },
  route: { type: [String, Object], default: "" },
  suffix: { type: [String, Number], default: "" },
  active: { default: null },
});
const emit = defineEmits(["click"]);

const collapsed = useSidebarCollapsed();
const current = useRoute();
const router = useRouter();

const resolvedActive = computed(() => {
  if (props.active !== null && props.active !== undefined) return props.active;
  if (!props.route) return false;
  const target = router.resolve(props.route);
  if (current.path !== target.path) return false;
  const keys = Object.keys(target.query || {});
  if (!keys.length) return true;
  return keys.every((key) => String(current.query[key] ?? "") === String(target.query[key] ?? ""));
});

function onClick(event) {
  emit("click", event);
}
</script>
