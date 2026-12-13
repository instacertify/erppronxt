<template>
  <div class="flex h-full min-h-[16rem] w-full flex-col">
    <div v-if="!slices.length" class="flex flex-1 flex-col justify-center px-2">
      <div class="text-sm font-medium text-ink-gray-8">{{ title }}</div>
      <p v-if="subtitle" class="mt-1 text-xs text-ink-gray-5">{{ subtitle }}</p>
      <p class="mt-2 text-sm text-ink-gray-5">Nothing to chart yet.</p>
    </div>
    <div v-show="slices.length" ref="host" class="min-h-0 w-full flex-1"></div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = defineProps({
  data: { type: Array, default: () => [] },
  category: { type: String, required: true },
  value: { type: String, required: true },
  centerLabel: { type: String, default: "" },
  format: { type: Function, default: (value) => String(value) },
  title: { type: String, default: "" },
  subtitle: { type: String, default: "" },
});

const colors = ["#064E72", "#EA661E", "#0A6284", "#C45C1A", "#5C6D7A", "#8EC4E0", "#F0A06A"];
const host = ref(null);
let chart;
let initChart;

const slices = computed(() =>
  (props.data || [])
    .map((row) => ({
      name: String(row?.[props.category] ?? ""),
      value: Number(row?.[props.value] ?? 0),
    }))
    .filter((row) => row.name && Number.isFinite(row.value) && row.value > 0),
);

const total = computed(() => slices.value.reduce((sum, row) => sum + row.value, 0));

function options() {
  return {
    animationDuration: 700,
    color: colors,
    textStyle: { fontFamily: "Inter, sans-serif" },
    title: [
      {
        text: props.title,
        subtext: props.subtitle,
        left: 0,
        top: 0,
        textStyle: { fontSize: 14, fontWeight: 600, color: "#1c2b36" },
        subtextStyle: { fontSize: 12, color: "#5c6d7a" },
      },
      {
        text: props.format(total.value),
        subtext: props.centerLabel,
        left: "center",
        top: "42%",
        textAlign: "center",
        textStyle: { fontSize: 22, fontWeight: 650, color: "#064E72" },
        subtextStyle: { fontSize: 12, color: "#5c6d7a" },
      },
    ],
    tooltip: {
      trigger: "item",
      confine: true,
      formatter(params) {
        const value = props.format(params.value);
        const share = total.value ? Math.round((params.value / total.value) * 100) : 0;
        return `${params.name}<br/><b>${value}</b> (${share}%)`;
      },
    },
    legend: {
      type: "scroll",
      bottom: 0,
      left: "center",
      icon: "circle",
      itemGap: 12,
      textStyle: { color: "#5c6d7a", fontSize: 12 },
      formatter(name) {
        const row = slices.value.find((item) => item.name === name);
        return row ? `${name} (${props.format(row.value)})` : name;
      },
    },
    series: [
      {
        type: "pie",
        radius: ["46%", "68%"],
        center: ["50%", "48%"],
        avoidLabelOverlap: true,
        label: { show: false },
        labelLine: { show: false },
        emphasis: { scaleSize: 5 },
        data: slices.value,
      },
    ],
  };
}

async function draw() {
  if (!host.value) return;
  if (!slices.value.length) {
    chart?.clear();
    return;
  }
  if (!initChart) initChart = (await import("echarts")).init;
  if (!chart) chart = initChart(host.value, null, { renderer: "svg" });
  chart.setOption(options(), true);
  chart.resize();
}

onMounted(() => {
  draw();
  const observer = new ResizeObserver(() => chart?.resize());
  observer.observe(host.value);
  onBeforeUnmount(() => {
    observer.disconnect();
    chart?.dispose();
    chart = null;
  });
});

watch(slices, draw, { deep: true });
</script>
