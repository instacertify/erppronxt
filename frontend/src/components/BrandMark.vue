<template>
  <span class="ic-brand">
    <img class="ic-brand-mark" :src="mark" alt="" />
    <span class="ic-brand-copy">
      <span class="ic-brand-word" aria-label="Instacertify">
        <span class="ic-brand-insta">Insta</span><span class="ic-brand-certify">certify</span>
      </span>
      <span v-if="caption" class="ic-brand-caption">{{ caption }}</span>
    </span>
  </span>
</template>

<script setup>
defineProps({
  caption: { type: String, default: "" },
});

const mark = `${import.meta.env.BASE_URL}brand-mark.png`;
</script>
