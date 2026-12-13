<template>
  <div class="mx-auto max-w-6xl p-4 sm:p-6">
    <div v-if="!hub" class="rounded-xl border border-[#e7ebf2] bg-white p-6">
      <h1 class="text-xl font-bold text-[#065175]">Page not found</h1>
      <p class="mt-2 text-sm text-[#64748b]">That area is not part of this frontend.</p>
      <router-link class="mt-4 inline-block text-sm font-semibold text-[#315cf5]" to="/">Back home</router-link>
    </div>
    <template v-else>
      <h1 class="text-2xl font-bold text-[#065175]">{{ hub.title }}</h1>
      <p class="mt-1 text-sm text-[#64748b]">{{ hub.summary }}</p>
      <div class="mt-4 mb-4 flex gap-2 overflow-x-auto pb-1">
        <router-link
          v-for="item in members"
          :key="item.name"
          :to="areaPath(item.name)"
          class="shrink-0 rounded-full border px-3 py-1.5 text-sm font-semibold"
          :class="item.name === area ? 'border-[#315cf5] bg-[#315cf5] text-white' : 'border-[#e7ebf2] bg-white text-[#202938]'"
        >
          {{ item.title }}
        </router-link>
      </div>
      <div v-if="!current" class="rounded-xl border border-[#e7ebf2] bg-white p-6">
        <h2 class="text-lg font-bold text-[#065175]">Page not found</h2>
        <p class="mt-2 text-sm text-[#64748b]">That section is not part of {{ hub.title }}.</p>
      </div>
      <DocList v-else :area="current.name" embedded />
    </template>
  </div>
</template>

<script setup>
import { computed, watch } from "vue";
import { useRouter } from "vue-router";
import DocList from "./DocList.vue";
import { areaPath, findHub, hubAreas } from "../areas";

const props = defineProps({ hub: String, area: String });
const router = useRouter();
const hub = computed(() => findHub(props.hub));
const members = computed(() => hubAreas(hub.value));
const current = computed(() => members.value.find((item) => item.name === props.area));

watch(
  () => [props.hub, props.area],
  () => {
    if (!hub.value) return;
    if (!props.area || !hub.value.areas.includes(props.area)) {
      router.replace(`/${hub.value.name}/${hub.value.areas[0]}`);
    }
  },
  { immediate: true }
);
</script>
