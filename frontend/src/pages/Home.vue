<template>
  <div class="mx-auto max-w-6xl p-4 sm:p-6">
    <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="ic-heading text-2xl font-bold">Dashboard</h1>
        <p class="mt-1 text-sm text-[#64748b]">
          What each section needs from you.
          <span v-if="user"> Signed in as {{ user }}.</span>
        </p>
      </div>
      <Button variant="outline" :loading="loading" @click="reload">Refresh</Button>
    </div>
    <p v-if="banner" class="mb-4 rounded-lg border border-[#fde68a] bg-[#fffbeb] px-4 py-3 text-sm">
      {{ banner }}
      <a v-if="needsSignIn" class="ic-link ml-2" href="/login?redirect-to=/ic-app/">Sign in</a>
    </p>

    <section v-if="loading" class="mb-6 h-80 animate-pulse rounded-xl bg-[#e7ebf2]"></section>
    <section v-else-if="sectionSlices.length" class="mb-6 h-80 rounded-xl border border-[#e7ebf2] bg-white p-3 shadow-sm">
      <DonutChart
        :data="sectionSlices"
        category="section"
        value="count"
        center-label="records"
        title="Records by section"
        subtitle="Counts already loaded for each area"
      />
    </section>

    <section class="mb-6 rounded-xl border border-[#e7ebf2] bg-white p-4 shadow-sm">
      <h2 class="text-sm font-semibold uppercase tracking-wide text-[#64748b]">Needs attention</h2>
      <div v-if="loading" class="mt-3 h-16 animate-pulse rounded-lg bg-[#e7ebf2]"></div>
      <p v-else-if="needsSignIn" class="mt-3 text-sm text-[#64748b]">Sign in to see what is waiting.</p>
      <p v-else-if="!attention.length && !failed" class="mt-3 text-sm text-[#64748b]">Nothing is waiting on you right now.</p>
      <p v-else-if="!attention.length" class="mt-3 text-sm text-[#64748b]">Some counts did not load, so this list may be incomplete.</p>
      <div v-else class="mt-3 flex flex-wrap gap-2">
        <router-link
          v-for="item in attention"
          :key="item.key"
          :to="areaPath(item.area)"
          class="rounded-full border border-[#fde68a] bg-[#fffbeb] px-3 py-1.5 text-sm font-semibold text-[#92400e]"
        >
          {{ item.label }} · {{ values[item.key] }}
        </router-link>
      </div>
    </section>

    <section v-for="section in sections" :key="section.id" class="mb-6">
      <div class="mb-2 flex items-center justify-between gap-3">
        <h2 class="text-sm font-semibold uppercase tracking-wide text-[#64748b]">{{ section.title }}</h2>
        <router-link class="ic-link text-sm" :to="section.to">Open</router-link>
      </div>
      <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <router-link
          v-for="item in section.insights"
          :key="item.key"
          :to="areaPath(item.area)"
          class="rounded-xl border bg-white p-4 shadow-sm transition hover:border-[var(--ic-orange)]"
          :class="needsAction(item) ? 'border-[#fde68a] bg-[#fffbeb]' : 'border-[#e7ebf2]'"
        >
          <div class="text-sm text-[#64748b]">{{ item.label }}</div>
          <div class="ic-heading mt-2 text-2xl font-bold">
            <span v-if="values[item.key] == null" class="inline-block h-7 w-10 animate-pulse rounded bg-[#e7ebf2]"></span>
            <span v-else>{{ values[item.key] }}</span>
          </div>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import Button from "frappe-ui/src/components/Button/Button.vue";
import DonutChart from "../components/DonutChart.vue";
import { areaPath } from "../areas";
import { countDocs, sessionUser } from "../api";
import { allInsights, sections } from "../dashboard";

const values = reactive({});
const user = ref("");
const banner = ref("");
const needsSignIn = ref(false);
const loading = ref(false);
const failed = ref(false);
let reloadId = 0;

const attention = computed(() =>
  allInsights().filter((item) => item.attention && typeof values[item.key] === "number" && values[item.key] > 0)
);

const sectionSlices = computed(() =>
  sections
    .map((section) => ({
      section: section.title,
      count: section.insights.reduce((sum, item) => sum + (typeof values[item.key] === "number" ? values[item.key] : 0), 0),
    }))
    .filter((row) => row.count > 0),
);

function needsAction(item) {
  return item.attention && typeof values[item.key] === "number" && values[item.key] > 0;
}

async function reload() {
  const id = ++reloadId;
  loading.value = true;
  failed.value = false;
  banner.value = "";
  needsSignIn.value = false;
  user.value = "";
  allInsights().forEach((item) => {
    values[item.key] = null;
  });
  try {
    user.value = await sessionUser();
  } catch (error) {
    if (id !== reloadId) return;
    if (error.status === 401 || error.status === 403 || error.status === 0) {
      needsSignIn.value = true;
      banner.value = "Sign in on the desk, then open this page again.";
    }
  }
  const misses = [];
  await Promise.all(
    allInsights().map(async (item) => {
      try {
        values[item.key] = await countDocs(item.doctype, item.filters);
      } catch {
        if (id !== reloadId) return;
        values[item.key] = "—";
        misses.push(item.key);
      }
    })
  );
  if (id !== reloadId) return;
  failed.value = misses.length > 0;
  if (!banner.value && misses.length === allInsights().length) {
    banner.value = "Insights could not be loaded. Refresh to try again.";
  } else if (!banner.value && misses.length) {
    banner.value = "Some insights could not be loaded. Refresh to try again.";
  }
  loading.value = false;
}

onMounted(reload);
</script>
