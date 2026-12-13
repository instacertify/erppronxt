<template>
  <div class="flex w-full flex-col gap-4">
    <p v-if="!comments.length" class="text-sm text-ink-gray-5">No comments yet.</p>
    <div v-if="older.length && !showOlder" class="relative flex h-8 items-center">
      <div class="h-px w-full bg-outline-gray-2"></div>
      <Button
        class="absolute left-1/2 -translate-x-1/2 bg-white"
        variant="subtle"
        theme="gray"
        size="sm"
        :label="`Show ${older.length} older ${older.length === 1 ? 'comment' : 'comments'}`"
        @click="showOlder = true"
      />
    </div>
    <div v-for="comment in visible" :key="comment.id" class="flex gap-3">
      <Avatar :label="comment.name || '?'" size="xl" />
      <div class="min-w-0">
        <div class="flex items-baseline gap-2">
          <span class="text-sm font-medium text-ink-gray-8">{{ comment.name || "Note" }}</span>
          <span v-if="comment.time" class="text-xs text-ink-gray-5">{{ comment.time }}</span>
        </div>
        <p class="mt-1 whitespace-pre-line text-sm text-ink-gray-7">{{ comment.text }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import Avatar from "frappe-ui/src/components/Avatar/Avatar.vue";
import Button from "frappe-ui/src/components/Button/Button.vue";

const props = defineProps({
  comments: { type: Array, default: () => [] },
});

const showOlder = ref(false);
const recentCount = 2;

watch(
  () => props.comments.map((comment) => comment.id).join("|"),
  () => {
    showOlder.value = false;
  },
);

const older = computed(() => props.comments.slice(0, Math.max(0, props.comments.length - recentCount)));
const visible = computed(() => (showOlder.value || !older.value.length ? props.comments : props.comments.slice(-recentCount)));
</script>
