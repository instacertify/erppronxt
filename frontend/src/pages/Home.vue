<template>
  <div class="p-6">
    <div class="mb-6 flex items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-[#065175]">Instacertify</h1>
        <p class="mt-1 text-sm text-[#64748b]">
          Same ERPNext records, opened in the Frappe UI.
          <span v-if="user"> Signed in as {{ user }}.</span>
        </p>
      </div>
      <Button variant="outline" @click="reload">Refresh</Button>
    </div>
    <p v-if="signedOut" class="mb-4 rounded-lg border border-[#fde68a] bg-[#fffbeb] px-4 py-3 text-sm">
      Sign in on the desk, then open this page again. Lists stay empty until the site session is present.
      <a class="ml-2 font-semibold text-[#315cf5]" href="/login?redirect-to=/ic-app/">Sign in</a>
    </p>
    <div v-for="group in nav" :key="group.label" class="mb-6">
      <h2 class="mb-2 text-sm font-semibold uppercase tracking-wide text-[#64748b]">{{ group.label }}</h2>
      <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <router-link
          v-for="item in group.items"
          :key="item.name"
          :to="`/list/${item.name}`"
          class="rounded-xl border border-[#e7ebf2] bg-white p-4 hover:border-[#315cf5]"
        >
          <div class="text-sm font-semibold">{{ item.title }}</div>
          <div class="mt-2 text-2xl font-bold text-[#065175]">{{ counts[item.name] ?? "—" }}</div>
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
import { listDocs, sessionUser } from "../api";

const nav = groups();
const counts = reactive({});
const user = ref("");
const signedOut = ref(false);

async function reload() {
  signedOut.value = false;
  try {
    user.value = await sessionUser();
  } catch (error) {
    signedOut.value = error.status === 403 || error.status === 401;
    user.value = "";
  }
  await Promise.all(
    areas.map(async (area) => {
      try {
        const rows = await listDocs(area.doctype, ["name"]);
        counts[area.name] = rows.length;
      } catch (error) {
        counts[area.name] = signedOut.value ? "—" : "0";
        if (error.status === 403 || error.status === 401) signedOut.value = true;
      }
    })
  );
}

onMounted(reload);
</script>
