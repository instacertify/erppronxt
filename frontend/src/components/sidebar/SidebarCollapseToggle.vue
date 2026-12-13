<template>
  <SidebarItem :label="collapsed ? 'Expand' : 'Collapse'" :icon="collapsed ? 'chevron-right' : 'chevron-left'" @click="toggle" />
</template>

<script setup>
import SidebarItem from "./SidebarItem.vue";
import { useSidebarCollapsed, useSidebarToggle } from "./context";

const collapsed = useSidebarCollapsed();
const toggle = useSidebarToggle();
</script>
