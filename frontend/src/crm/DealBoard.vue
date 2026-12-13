<template>
  <div
    ref="boardRef"
    class="flex h-full min-h-0 select-none gap-3 overflow-x-auto overflow-y-hidden p-4"
  >
    <div
      v-for="(column, ci) in columns"
      :key="column.status"
      :ref="(el) => setColumn(ci, el)"
      class="flex h-full min-h-0 w-72 shrink-0 flex-col rounded-lg bg-surface-gray-2"
    >
      <div class="flex items-center justify-between gap-2 px-3 py-2">
        <div class="flex min-w-0 items-center gap-2">
          <span class="size-2 shrink-0 rounded-full" :class="dot[column.theme] || dot.gray"></span>
          <span class="truncate text-sm font-medium text-ink-gray-8">{{ column.status }}</span>
          <span class="text-sm text-ink-gray-5">{{ column.deals.length }}</span>
        </div>
        <button
          v-if="column.drop"
          type="button"
          class="inline-flex h-7 items-center gap-1 rounded bg-surface-gray-2 px-2 text-sm text-ink-gray-8 hover:bg-surface-gray-3"
          @click="emit('add', column.status)"
        >
          <FeatherIcon name="plus" class="h-3.5 w-3.5" />
          Add
        </button>
      </div>

      <div data-column-scroll class="min-h-0 flex-1 overflow-y-auto">
        <TransitionGroup name="deals" tag="div" class="flex flex-col gap-2 p-3">
          <div
            v-for="deal in column.deals"
            :key="deal.name"
            class="shrink-0"
            data-deal-card
            :data-dragging="deal === drag.deal ? '' : null"
            @pointerdown="onCardPointerDown($event, ci, deal)"
            @dragstart.prevent
            @contextmenu="drag.active && $event.preventDefault()"
          >
            <div
              v-if="deal === drag.deal"
              class="rounded-lg border-2 border-dashed border-outline-gray-2 bg-surface-gray-3"
              :style="{ height: drag.height + 'px' }"
            ></div>
            <div v-else class="ic-raise cursor-grab rounded-lg border border-outline-gray-1 bg-surface-white p-3">
              <DealCard
                :title="card.title(deal)"
                :subtitle="card.subtitle(deal)"
                :value="card.value(deal)"
                :owner="card.owner(deal)"
                :due="card.due(deal)"
                :tag="card.tag(deal)"
              />
            </div>
          </div>
        </TransitionGroup>
        <p v-if="!column.deals.length" class="px-2 pb-6 text-center text-xs text-ink-gray-5">No records</p>
      </div>
    </div>

    <Teleport to="body">
    <div
      v-if="drag.active"
      class="pointer-events-none fixed left-0 top-0 z-50 will-change-transform"
      :class="drag.settling ? 'transition-transform duration-150 ease-out' : ''"
      :style="{
        width: drag.width + 'px',
        transform: `translate(${drag.x}px, ${drag.y}px)`,
      }"
    >
      <div
        class="drag-ghost rounded-lg border border-outline-gray-2 bg-surface-white p-3 transition-[transform,box-shadow] duration-150 ease-out"
          :class="drag.settling ? '' : 'ic-raise rotate-2 scale-[1.02]'"
      >
        <DealCard
          :title="card.title(drag.deal)"
          :subtitle="card.subtitle(drag.deal)"
          :value="card.value(drag.deal)"
          :owner="card.owner(drag.deal)"
          :due="card.due(drag.deal)"
          :tag="card.tag(drag.deal)"
        />
      </div>
    </div>
    </Teleport>
  </div>
</template>

<script setup>
import { onBeforeUnmount, reactive, ref, useTemplateRef, watch } from "vue";
import FeatherIcon from "frappe-ui/src/components/FeatherIcon.vue";
import DealCard from "./DealCard.vue";

const LIFT_DELAY = 250;
const DRIFT_TOLERANCE = 8;
const MOUSE_THRESHOLD = 4;
const EDGE = 48;
const SETTLE_MS = 150;

const props = defineProps({
  rows: { type: Array, default: () => [] },
  card: { type: Object, required: true },
});
const emit = defineEmits(["move", "add"]);

const dot = {
  gray: "bg-surface-gray-6",
  amber: "bg-surface-amber-3",
  blue: "bg-surface-blue-3",
  green: "bg-surface-green-3",
  red: "bg-surface-red-4",
};

const columns = ref([]);
const boardRef = useTemplateRef("boardRef");
const columnRoots = [];

const pointer = { x: 0, y: 0 };
let pending = null;
let rafId = 0;
let settleTimer = 0;

const drag = reactive({
  active: false,
  settling: false,
  deal: null,
  from: null,
  overCol: 0,
  width: 0,
  height: 0,
  offsetX: 0,
  offsetY: 0,
  x: 0,
  y: 0,
});

function setColumn(index, el) {
  columnRoots[index] = el || null;
}

function columnScroll(col) {
  return columnRoots[col]?.querySelector("[data-column-scroll]") || null;
}

function syncColumns(rows) {
  const next = props.card.columns.map((column) => ({ ...column, drop: true, deals: [] }));
  const other = { status: "Other", theme: "gray", drop: false, deals: [] };
  const buckets = new Map(next.map((column) => [column.status, column]));
  const pool = new Map(rows.map((row) => [row.name, row]));

  for (const column of columns.value) {
    const bucket = column.drop ? buckets.get(column.status) : other;
    if (!bucket) continue;
    for (const deal of column.deals) {
      const fresh = pool.get(deal.name);
      if (!fresh) continue;
      const target = buckets.get(fresh.status) || other;
      if (target !== bucket) continue;
      bucket.deals.push(fresh);
      pool.delete(fresh.name);
    }
  }

  for (const row of rows) {
    if (!pool.has(row.name)) continue;
    (buckets.get(row.status) || other).deals.push(row);
    pool.delete(row.name);
  }

  if (other.deals.length) next.push(other);
  columns.value = next;
}

watch(
  () => props.rows,
  (rows) => {
    if (drag.active || pending) return;
    syncColumns(rows || []);
  },
  { deep: true, immediate: true },
);

function locate() {
  for (let col = 0; col < columns.value.length; col++) {
    const index = columns.value[col].deals.indexOf(drag.deal);
    if (index !== -1) return { col, index };
  }
  return null;
}

function onCardPointerDown(event, col, deal) {
  if (drag.active || pending) return;
  if (event.pointerType === "mouse" && event.button !== 0) return;
  if (event.target.closest("button, a, input, textarea, select")) return;
  pointer.x = event.clientX;
  pointer.y = event.clientY;
  const mouse = event.pointerType === "mouse";
  pending = {
    col,
    deal,
    el: event.currentTarget,
    startX: event.clientX,
    startY: event.clientY,
    mouse,
    timer: mouse ? 0 : window.setTimeout(lift, LIFT_DELAY),
  };
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerCancel);
}

function lift() {
  if (!pending) return;
  const { col, deal, el, timer } = pending;
  clearTimeout(timer);
  pending = null;
  const rect = el.getBoundingClientRect();
  drag.deal = deal;
  drag.from = { col, index: columns.value[col].deals.indexOf(deal) };
  drag.overCol = col;
  drag.width = rect.width;
  drag.height = rect.height;
  drag.offsetX = pointer.x - rect.left;
  drag.offsetY = pointer.y - rect.top;
  drag.x = rect.left;
  drag.y = rect.top;
  drag.active = true;
  window.addEventListener("touchmove", preventScroll, { passive: false });
  navigator.vibrate?.(10);
  rafId = requestAnimationFrame(tick);
}

function onPointerMove(event) {
  pointer.x = event.clientX;
  pointer.y = event.clientY;
  if (!pending) return;
  const drift = Math.hypot(event.clientX - pending.startX, event.clientY - pending.startY);
  if (pending.mouse) {
    if (drift > MOUSE_THRESHOLD) lift();
  } else if (drift > DRIFT_TOLERANCE) {
    cancelPending();
  }
}

function tick() {
  drag.x = pointer.x - drag.offsetX;
  drag.y = pointer.y - drag.offsetY;
  autoscroll();
  updateDropSlot();
  rafId = requestAnimationFrame(tick);
}

function updateDropSlot() {
  for (let col = 0; col < columns.value.length; col++) {
    const root = columnRoots[col];
    if (!root) continue;
    const rect = root.getBoundingClientRect();
    if (pointer.x < rect.left || pointer.x > rect.right) continue;
    drag.overCol = col;
    if (!columns.value[col].drop) return;
    const scroll = columnScroll(col);
    let index = 0;
    if (scroll) {
      for (const card of scroll.querySelectorAll("[data-deal-card]:not([data-dragging])")) {
        const cardRect = card.getBoundingClientRect();
        if (pointer.y > cardRect.top + cardRect.height / 2) index++;
      }
    }
    moveDealTo(col, index);
    return;
  }
}

function moveDealTo(col, index) {
  const cur = locate();
  if (!cur || (cur.col === col && cur.index === index)) return;
  columns.value[cur.col].deals.splice(cur.index, 1);
  columns.value[col].deals.splice(index, 0, drag.deal);
}

function autoscroll() {
  const scrollSpeed = (overshoot) => Math.ceil((Math.min(overshoot, EDGE) / EDGE) * 14);
  const board = boardRef.value;
  if (board) {
    const rect = board.getBoundingClientRect();
    if (pointer.x < rect.left + EDGE) board.scrollLeft -= scrollSpeed(rect.left + EDGE - pointer.x);
    else if (pointer.x > rect.right - EDGE) board.scrollLeft += scrollSpeed(pointer.x - (rect.right - EDGE));
  }
  const scroll = columnScroll(drag.overCol);
  if (scroll) {
    const rect = scroll.getBoundingClientRect();
    if (pointer.y < rect.top + EDGE) scroll.scrollTop -= scrollSpeed(rect.top + EDGE - pointer.y);
    else if (pointer.y > rect.bottom - EDGE) scroll.scrollTop += scrollSpeed(pointer.y - (rect.bottom - EDGE));
  }
}

function onPointerUp() {
  if (pending) return cancelPending();
  if (!drag.active || drag.settling) return;
  cancelAnimationFrame(rafId);
  removeGestureListeners();
  const slot = document.querySelector("[data-dragging]");
  const moved = droppedStatus();
  if (!slot) return finish(moved);
  const rect = slot.getBoundingClientRect();
  drag.settling = true;
  drag.x = rect.left;
  drag.y = rect.top;
  settleTimer = window.setTimeout(() => finish(moved), SETTLE_MS);
}

function droppedStatus() {
  const cur = locate();
  if (!cur || !drag.deal) return null;
  const column = columns.value[cur.col];
  if (!column?.drop || column.status === drag.deal.status) return null;
  return { row: drag.deal, status: column.status };
}

function onPointerCancel() {
  if (pending) return cancelPending();
  if (!drag.active) return;
  const cur = locate();
  if (cur && drag.from && (cur.col !== drag.from.col || cur.index !== drag.from.index)) {
    columns.value[cur.col].deals.splice(cur.index, 1);
    columns.value[drag.from.col].deals.splice(drag.from.index, 0, drag.deal);
  }
  endDrag();
}

function cancelPending() {
  clearTimeout(pending?.timer);
  pending = null;
  removeGestureListeners();
}

function finish(moved) {
  endDrag();
  if (moved) emit("move", moved);
}

function endDrag() {
  cancelAnimationFrame(rafId);
  clearTimeout(settleTimer);
  removeGestureListeners();
  drag.active = false;
  drag.settling = false;
  drag.deal = null;
  drag.from = null;
}

function removeGestureListeners() {
  window.removeEventListener("pointermove", onPointerMove);
  window.removeEventListener("pointerup", onPointerUp);
  window.removeEventListener("pointercancel", onPointerCancel);
  window.removeEventListener("touchmove", preventScroll);
}

function preventScroll(event) {
  event.preventDefault();
}

onBeforeUnmount(() => {
  clearTimeout(pending?.timer);
  clearTimeout(settleTimer);
  cancelAnimationFrame(rafId);
  removeGestureListeners();
});
</script>

<style scoped>
.deals-move {
  transition: transform 0.2s ease;
}
.drag-ghost {
  animation: drag-lift 0.15s ease-out;
}
@keyframes drag-lift {
  from {
    transform: none;
    box-shadow: none;
  }
}
</style>
