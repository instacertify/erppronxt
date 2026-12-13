<template>
  <div class="flex h-full min-h-0 select-none gap-3 overflow-x-auto p-4">
    <div
      v-for="column in placed"
      :key="column.status"
      class="flex w-72 shrink-0 flex-col rounded-lg bg-surface-gray-2"
      :data-status="column.drop ? column.status : null"
    >
      <div class="flex items-center gap-2 px-3 py-2">
        <span class="size-2 rounded-full" :class="dot[column.theme] || dot.gray"></span>
        <span class="text-sm font-medium text-ink-gray-8">{{ column.status }}</span>
        <span class="text-sm text-ink-gray-5">{{ column.rows.length }}</span>
      </div>
      <div class="flex min-h-48 flex-1 flex-col gap-2 overflow-y-auto p-2">
        <div
          v-for="row in column.rows"
          :key="row.name"
          data-deal-card
          @pointerdown="onPointerDown($event, row)"
        >
          <div
            v-if="drag.row && drag.row.name === row.name"
            class="rounded-lg border-2 border-dashed border-outline-gray-2 bg-surface-gray-3"
            :style="{ height: drag.height + 'px' }"
          ></div>
          <div v-else class="cursor-grab rounded-lg border border-outline-gray-1 bg-surface-white p-3 shadow-sm">
            <DealCard
              :title="card.title(row)"
              :subtitle="card.subtitle(row)"
              :value="card.value(row)"
              :owner="card.owner(row)"
              :due="card.due(row)"
              :tag="card.tag(row)"
            />
          </div>
        </div>
        <p v-if="!column.rows.length" class="px-2 py-6 text-center text-xs text-ink-gray-5">No records</p>
      </div>
    </div>
    <div
      v-if="drag.active"
      class="pointer-events-none fixed z-50"
      :style="{ width: drag.width + 'px', left: drag.x + 'px', top: drag.y + 'px' }"
    >
      <div class="rotate-1 rounded-lg border border-outline-gray-2 bg-surface-white p-3 shadow-xl">
        <DealCard
          :title="card.title(drag.row)"
          :subtitle="card.subtitle(drag.row)"
          :value="card.value(drag.row)"
          :owner="card.owner(drag.row)"
          :due="card.due(drag.row)"
          :tag="card.tag(drag.row)"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, reactive } from "vue";
import DealCard from "./DealCard.vue";

const props = defineProps({
  rows: { type: Array, default: () => [] },
  card: { type: Object, required: true },
});
const emit = defineEmits(["move"]);

const dot = {
  gray: "bg-surface-gray-6",
  amber: "bg-surface-amber-3",
  blue: "bg-surface-blue-3",
  green: "bg-surface-green-3",
  red: "bg-surface-red-4",
};

const placed = computed(() => {
  const columns = props.card.columns.map((column) => ({ ...column, drop: true, rows: [] }));
  const other = { status: "Other", theme: "gray", drop: false, rows: [] };
  for (const row of props.rows) {
    const column = columns.find((item) => item.status === row.status);
    (column || other).rows.push(row);
  }
  if (other.rows.length) columns.push(other);
  return columns;
});

const drag = reactive({
  active: false,
  row: null,
  x: 0,
  y: 0,
  width: 220,
  height: 88,
  offsetX: 0,
  offsetY: 0,
});
let startX = 0;
let startY = 0;
let lifted = false;

function onPointerDown(event, row) {
  if (event.button !== 0 || drag.active) return;
  startX = event.clientX;
  startY = event.clientY;
  lifted = false;
  const rect = event.currentTarget.getBoundingClientRect();
  drag.row = row;
  drag.width = rect.width;
  drag.height = rect.height;
  drag.offsetX = event.clientX - rect.left;
  drag.offsetY = event.clientY - rect.top;
  drag.x = rect.left;
  drag.y = rect.top;
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
}

function onPointerMove(event) {
  if (!drag.row) return;
  if (!lifted && Math.hypot(event.clientX - startX, event.clientY - startY) < 4) return;
  lifted = true;
  drag.active = true;
  drag.x = event.clientX - drag.offsetX;
  drag.y = event.clientY - drag.offsetY;
}

function onPointerUp(event) {
  window.removeEventListener("pointermove", onPointerMove);
  window.removeEventListener("pointerup", onPointerUp);
  if (lifted && drag.row) {
    const target = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-status]");
    const status = target?.getAttribute("data-status");
    if (status && status !== drag.row.status) emit("move", { row: drag.row, status });
  }
  drag.active = false;
  drag.row = null;
  lifted = false;
}

onBeforeUnmount(() => {
  window.removeEventListener("pointermove", onPointerMove);
  window.removeEventListener("pointerup", onPointerUp);
});
</script>
