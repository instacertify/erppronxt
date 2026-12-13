<template>
  <div class="mx-auto max-w-6xl p-4 sm:p-6">
    <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-[#065175]">Instacertify</h1>
        <p class="mt-1 text-sm text-[#64748b]">
          Same ERPNext records, opened in the Frappe UI.
          <span v-if="user"> Signed in as {{ user }}.</span>
        </p>
      </div>
      <Button variant="outline" :loading="loading" @click="reload">Refresh</Button>
    </div>
    <p v-if="banner" class="mb-4 rounded-lg border border-[#fde68a] bg-[#fffbeb] px-4 py-3 text-sm">
      {{ banner }}
      <a v-if="needsSignIn" class="ml-2 font-semibold text-[#315cf5]" href="/login?redirect-to=/ic-app/">Sign in</a>
    </p>
    <div v-for="group in nav" :key="group.label" class="mb-6">
      <h2 class="mb-2 text-xs font-semibold uppercase tracking-wide text-[#64748b]">{{ group.label }}</h2>
      <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <router-link
          v-for="item in group.items"
          :key="item.name"
          :to="`/list/${item.name}`"
          class="rounded-xl border border-[#e7ebf2] bg-white p-4 shadow-sm transition hover:border-[#315cf5]"
        >
          <div class="text-sm font-semibold">{{ item.title }}</div>
          <div class="mt-2 text-2xl font-bold text-[#065175]">
            <span v-if="loading" class="inline-block h-7 w-10 animate-pulse rounded bg-[#e7ebf2]"></span>
            <span v-else>{{ counts[item.name] ?? "—" }}</span>
          </div>
          <div class="mt-1 text-xs text-[#64748b]">{{ item.doctype }}</div>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import Button from "frappe-ui/src/components/Button/Button.vue";
import { areas, groups } from "../areas";
import { countDocs, sessionUser } from "../api";

const nav = groups();
const counts = reactive({});
const user = ref("");
const banner = ref("");
const needsSignIn = ref(false);
const loading = ref(false);
let reloadId = 0;

async function reload() {
  const id = ++reloadId;
  loading.value = true;
  banner.value = "";
  needsSignIn.value = false;
  user.value = "";
  try {
    user.value = await sessionUser();
  } catch (error) {
    if (id !== reloadId) return;
    if (error.status === 401 || error.status === 403 || error.status === 0) {
      needsSignIn.value = true;
      banner.value = "Sign in on the desk, then open this page again.";
    }
  }
  const failed = [];
  await Promise.all(
    areas.map(async (area) => {
      try {
        counts[area.name] = await countDocs(area.doctype);
      } catch {
        if (id !== reloadId) return;
        counts[area.name] = "—";
        failed.push(area.title);
      }
    })
  );
  if (id !== reloadId) return;
  if (!banner.value && failed.length) {
    banner.value = failed.length === areas.length
      ? "Counts could not be loaded. Refresh to try again."
      : "Some counts could not be loaded. Refresh to try again.";
  }
  loading.value = false;
}

onMounted(reload);
</script>
