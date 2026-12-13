<template>
  <div v-if="fullWorkspace" class="h-screen min-h-0">
    <router-view />
  </div>
  <div v-else class="flex h-full min-h-screen bg-[#f5f7fb] text-[#202938]">
    <button
      v-if="menuOpen"
      type="button"
      class="fixed inset-0 z-10 bg-[#0f172a]/40 md:hidden"
      aria-label="Close menu"
      @click="menuOpen = false"
    ></button>
    <Sidebar v-model:collapsed="collapsed" :class="{ 'ic-app-side-open': menuOpen }" @click="menuOpen = false">
      <SidebarHeader subtitle="Workspace" :logo="brandLogo" :menu-items="workspaceMenu" />
      <div class="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-1.5 py-1">
        <SidebarItem label="Dashboard" icon="home" route="/" />
        <SidebarItem
          v-for="hub in hubs"
          :key="hub.name"
          :label="hub.title"
          :icon="hubIcon[hub.name]"
          :route="`/${hub.name}`"
          :active="hubOpen(hub.name)"
        />
        <SidebarSection v-for="group in rest" :key="group.label" :label="group.label" collapsible>
          <SidebarItem
            v-for="item in group.items"
            :key="item.name"
            :label="item.title"
            icon="file-text"
            :route="`/list/${item.name}`"
          />
        </SidebarSection>
      </div>
      <SidebarCard class="mx-2 mb-1 mt-auto" v-bind="deskCard" />
      <div class="px-1.5 pb-2">
        <SidebarCollapseToggle />
      </div>
    </Sidebar>
    <div class="flex min-w-0 flex-1 flex-col">
      <div class="flex items-center border-b border-[#e7ebf2] bg-white px-4 py-2 md:hidden">
        <button type="button" class="ic-menu" @click="menuOpen = !menuOpen">
          {{ menuOpen ? "Close menu" : "Menu" }}
        </button>
      </div>
      <main class="min-w-0 flex-1 overflow-auto">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import Sidebar from "./components/sidebar/Sidebar.vue";
import SidebarHeader from "./components/sidebar/SidebarHeader.vue";
import SidebarItem from "./components/sidebar/SidebarItem.vue";
import SidebarSection from "./components/sidebar/SidebarSection.vue";
import SidebarCard from "./components/sidebar/SidebarCard.vue";
import SidebarCollapseToggle from "./components/sidebar/SidebarCollapseToggle.vue";
import { brandLogo, deskCard, workspaceMenu } from "./components/sidebar/context";
import { hubs, looseGroups } from "./areas";

const route = useRoute();
const rest = looseGroups();
const menuOpen = ref(false);
const collapsed = ref(false);
const hubIcon = { hrms: "users", sales: "briefcase", "testing-labs": "clipboard" };
const fullWorkspace = computed(() => ["/sales", "/delivery", "/finance", "/support"].some((path) => route.path === path || route.path.startsWith(`${path}/`)));

function hubOpen(name) {
  return route.path === `/${name}` || route.path.startsWith(`/${name}/`);
}
</script>
