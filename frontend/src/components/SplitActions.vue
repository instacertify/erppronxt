<template>
  <div class="flex shrink-0 items-center gap-2">
    <Button
      v-if="quietLabel"
      variant="ghost"
      :icon-left="quietIcon"
      :label="quietLabel"
      :loading="quietLoading"
      @click="$emit('quiet')"
    />
    <div v-if="primaryLabel" class="ic-split inline-flex items-stretch">
      <Button
        variant="solid"
        :class="menu.length ? '!rounded-r-none' : ''"
        :icon-left="primaryIcon"
        :label="primaryLabel"
        :loading="primaryLoading"
        @click="$emit('primary')"
      />
      <Dropdown v-if="menu.length" :options="menu">
        <template #default>
          <Button
            variant="solid"
            class="ic-split-more !rounded-l-none"
            icon="chevron-down"
            label="More actions"
            :disabled="primaryLoading"
          />
        </template>
      </Dropdown>
    </div>
    <Dropdown v-else-if="menu.length" :options="menu">
      <template #default>
        <Button variant="ghost" icon-left="external-link" label="Open in desk" />
      </template>
    </Dropdown>
  </div>
</template>

<script setup>
import Button from "frappe-ui/src/components/Button/Button.vue";
import Dropdown from "frappe-ui/src/components/Dropdown/Dropdown.vue";

defineProps({
  quietLabel: { type: String, default: "" },
  quietIcon: { type: String, default: "" },
  quietLoading: { type: Boolean, default: false },
  primaryLabel: { type: String, default: "" },
  primaryIcon: { type: String, default: "" },
  primaryLoading: { type: Boolean, default: false },
  menu: { type: Array, default: () => [] },
});

defineEmits(["quiet", "primary"]);
</script>

<style>
.ic-split-more {
  box-shadow: inset 1px 0 0 rgba(255, 255, 255, 0.35);
}
</style>
