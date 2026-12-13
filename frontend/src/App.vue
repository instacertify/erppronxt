<template>
  <div class="flex h-full min-h-screen bg-[#f5f7fb] text-[#202938]">
    <aside class="flex w-64 shrink-0 flex-col border-r border-[#e7ebf2] bg-white">
      <router-link to="/" class="flex items-center gap-2 px-4 py-4">
        <span class="text-lg font-bold text-[#065175]">Instacertify</span>
      </router-link>
      <nav class="flex-1 overflow-auto px-2 pb-4">
        <div v-for="group in nav" :key="group.label" class="mb-4">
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
    <main class="min-w-0 flex-1 overflow-auto">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { groups } from "./areas";

const nav = groups();
</script>
