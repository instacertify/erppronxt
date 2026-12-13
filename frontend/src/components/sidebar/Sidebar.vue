<template>
  <nav
    data-slot="sidebar"
    class="ic-app-side h-full shrink-0 flex-col overflow-x-hidden border-r border-outline-gray-1 bg-[#f3f4f6] transition-[width] duration-300 ease-in-out"
    :data-state="shouldCollapse ? 'collapsed' : 'expanded'"
    :aria-label="ariaLabel"
    :style="{ width: shouldCollapse ? collapsedWidth : width }"
  >
    <slot />
  </nav>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, provide, ref } from "vue";
import { collapsedKey, toggleKey } from "./context";

const props = defineProps({
  collapsible: { type: Boolean, default: true },
  width: { type: String, default: "15rem" },
  collapsedWidth: { type: String, default: "3rem" },
  ariaLabel: { type: String, default: "Main" },
});

const isCollapsed = defineModel("collapsed", { default: false });
const narrow = ref(false);
let media;

const shouldCollapse = computed(() => props.collapsible && Boolean(isCollapsed.value) && !narrow.value);

function toggle() {
  isCollapsed.value = !shouldCollapse.value;
}

function sync() {
  narrow.value = media?.matches || false;
}

onMounted(() => {
  media = window.matchMedia("(max-width: 767px)");
  sync();
  media.addEventListener("change", sync);
});

onBeforeUnmount(() => media?.removeEventListener("change", sync));

provide(collapsedKey, shouldCollapse);
provide(toggleKey, toggle);
</script>
