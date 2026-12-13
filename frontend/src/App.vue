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
    <aside
      class="ic-sidebar fixed inset-y-0 left-0 z-20 w-64 shrink-0 flex-col border-r border-[#e7ebf2] bg-white"
      :class="{ 'ic-sidebar-open': menuOpen }"
    >
      <router-link to="/" class="flex items-center gap-2 px-4 py-4" @click="menuOpen = false">
        <span class="text-lg font-bold text-[#065175]">Instacertify</span>
      </router-link>
      <nav class="flex-1 overflow-auto px-2 pb-4" @click="menuOpen = false">
        <div class="mb-4">
          <router-link
            to="/"
            class="block rounded-md px-2 py-1.5 text-sm text-[#202938] hover:bg-[#eef3ff]"
            exact-active-class="bg-[#eef3ff] font-semibold text-[#315cf5]"
          >
            Dashboard
          </router-link>
          <router-link
            v-for="hub in hubs"
            :key="hub.name"
            :to="`/${hub.name}`"
            class="block rounded-md px-2 py-1.5 text-sm text-[#202938] hover:bg-[#eef3ff]"
            :class="hubOpen(hub.name) ? 'bg-[#eef3ff] font-semibold text-[#315cf5]' : ''"
          >
            {{ hub.title }}
          </router-link>
        </div>
        <div v-for="group in rest" :key="group.label" class="mb-4">
          <div class="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-[#64748b]">
            {{ group.label }}
          </div>
          <router-link
            v-for="item in group.items"
            :key="item.name"
            :to="`/list/${item.name}`"
            class="block rounded-md px-2 py-1.5 text-sm text-[#202938] hover:bg-[#eef3ff]"
            active-class="bg-[#eef3ff] font-semibold text-[#315cf5]"
          >
            {{ item.title }}
          </router-link>
        </div>
      </nav>
    </aside>
    <div class="flex min-w-0 flex-1 flex-col">
      <div class="flex items-center border-b border-[#e7ebf2] bg-white px-4 py-2 md:hidden">
        <button type="button" class="text-sm font-semibold text-[#315cf5]" @click="menuOpen = !menuOpen">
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
import { hubs, looseGroups } from "./areas";

const route = useRoute();
const rest = looseGroups();
const menuOpen = ref(false);
const fullWorkspace = computed(() => ["/sales", "/delivery", "/finance", "/support"].some((path) => route.path === path || route.path.startsWith(`${path}/`)));

function hubOpen(name) {
  return route.path === `/${name}` || route.path.startsWith(`/${name}/`);
}
</script>
