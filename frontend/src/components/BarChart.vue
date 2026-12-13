<template>
  <div class="flex h-full min-h-[16rem] w-full flex-col">
    <div v-if="!rows.length" class="flex flex-1 flex-col justify-center px-2">
      <div class="text-sm font-medium text-ink-gray-8">{{ title }}</div>
      <p v-if="subtitle" class="mt-1 text-xs text-ink-gray-5">{{ subtitle }}</p>
      <p class="mt-2 text-sm text-ink-gray-5">Nothing to chart yet.</p>
    </div>
    <div v-show="rows.length" ref="host" class="min-h-0 w-full flex-1"></div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = defineProps({
  data: { type: Array, default: () => [] },
  x: { type: String, required: true },
  y: { type: Array, default: () => [] },
  xAxis: { type: Object, default: () => ({}) },
  yAxis: { type: Object, default: () => ({}) },
  seriesConfig: { type: Object, default: () => ({}) },
  title: { type: String, default: "" },
  subtitle: { type: String, default: "" },
});

const colors = ["#064E72", "#EA661E", "#0A6284", "#C45C1A"];
const host = ref(null);
let chart;
let initChart;

const rows = computed(() => {
  const series = props.y || [];
  return (props.data || []).filter((row) => series.some((key) => Number(row?.[key]) > 0));
});

function labelFor(value) {
  if (props.xAxis?.type === "time") {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) {
      const grain = props.xAxis.timeGrain === "month" ? { month: "short", year: "numeric" } : { day: "numeric", month: "short" };
      return date.toLocaleDateString("en-IN", grain);
    }
  }
  return String(value ?? "");
}

function seriesName(key) {
  return props.seriesConfig?.[key]?.label || key;
}

function formatY(value) {
  return props.yAxis?.format ? props.yAxis.format(value) : String(value);
}

function options() {
  const categories = rows.value.map((row) => labelFor(row[props.x]));
  return {
    animationDuration: 700,
    color: colors,
    textStyle: { fontFamily: "Inter, sans-serif" },
    title: {
      text: props.title,
      subtext: props.subtitle,
      left: 0,
      top: 0,
      textStyle: { fontSize: 14, fontWeight: 600, color: "#1c2b36" },
      subtextStyle: { fontSize: 12, color: "#5c6d7a" },
    },
    grid: { left: 8, right: 16, top: props.subtitle ? 92 : 64, bottom: 40, containLabel: true },
    tooltip: {
      trigger: "axis",
      confine: true,
      valueFormatter: (value) => formatY(value),
    },
    legend: {
      bottom: 0,
      left: "center",
      icon: "circle",
      textStyle: { color: "#5c6d7a", fontSize: 12 },
    },
    xAxis: {
      type: "category",
      data: categories,
      axisTick: { show: false },
      axisLine: { lineStyle: { color: "#e3e8ef" } },
      axisLabel: { color: "#5c6d7a", fontSize: 11 },
    },
    yAxis: {
      type: "value",
      name: props.yAxis?.title || "",
      nameGap: 16,
      nameTextStyle: { color: "#5c6d7a", fontSize: 11, align: "left" },
      axisLabel: { color: "#5c6d7a", fontSize: 11, formatter: (value) => formatY(value) },
      splitLine: { lineStyle: { color: "#eef1f4" } },
    },
    series: (props.y || []).map((key) => ({
      name: seriesName(key),
      type: "bar",
      barMaxWidth: 28,
      itemStyle: { borderRadius: [3, 3, 0, 0] },
      data: rows.value.map((row) => Number(row[key]) || 0),
    })),
  };
}

async function draw() {
  if (!host.value) return;
  if (!rows.value.length) {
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
  if (host.value) observer.observe(host.value);
  onBeforeUnmount(() => {
    observer.disconnect();
    chart?.dispose();
    chart = null;
  });
});

watch(rows, draw, { deep: true });
</script>
