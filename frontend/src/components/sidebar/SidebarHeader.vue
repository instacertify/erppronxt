<template>
  <div data-slot="sidebar-header" class="flex h-12 shrink-0 items-center px-1">
    <Dropdown v-if="menuItems.length" :options="menuItems">
      <template #default="{ open }">
        <button
          type="button"
          class="flex h-10 items-center rounded-md px-1.5 duration-300 ease-in-out"
          :class="collapsed ? 'w-auto' : open ? 'w-full bg-white shadow-sm' : 'w-full hover:bg-surface-gray-3'"
        >
          <HeaderFace :open="open" />
          <FeatherIcon
            name="chevron-down"
            class="h-4 w-4 shrink-0 text-ink-gray-6 duration-300"
            :class="collapsed ? 'w-0 overflow-hidden opacity-0' : 'ml-2 opacity-100'"
          />
        </button>
      </template>
    </Dropdown>
    <div v-else class="flex h-10 w-full items-center rounded-md px-1.5">
      <HeaderFace />
    </div>
  </div>
</template>

<script setup>
import { computed, defineComponent, h } from "vue";
import Dropdown from "frappe-ui/src/components/Dropdown/Dropdown.vue";
import FeatherIcon from "frappe-ui/src/components/FeatherIcon.vue";
import { useSidebarCollapsed } from "./context";

const props = defineProps({
  title: { type: String, default: "Instacertify" },
  subtitle: { type: String, default: "" },
  logo: { type: String, default: "" },
  menuItems: { type: Array, default: () => [] },
});

const collapsed = useSidebarCollapsed();

const HeaderFace = defineComponent({
  setup() {
    return () => {
      const logo = props.logo
        ? h("img", { src: props.logo, alt: "", class: "h-full w-full object-cover" })
        : h("span", { class: "text-sm font-semibold text-ink-gray-7" }, props.title.slice(0, 1));
      const text = h(
        "span",
        {
          class: [
            "flex min-w-0 flex-1 flex-col text-left duration-300",
            collapsed.value ? "ml-0 w-0 overflow-hidden opacity-0" : "ml-2 w-auto opacity-100",
          ],
        },
        [
          h("span", { class: "truncate text-sm font-medium leading-tight text-ink-gray-8" }, [
            h("span", { class: "text-[var(--ic-navy)]" }, "Insta"),
            h("span", { class: "text-[var(--ic-orange)]" }, "certify"),
          ]),
          props.subtitle
            ? h("span", { class: "mt-0.5 truncate text-xs leading-tight text-ink-gray-6" }, props.subtitle)
            : null,
        ],
      );
      return [h("span", { class: "size-7 shrink-0 overflow-hidden rounded-[6px]" }, [logo]), text];
    };
  },
});
</script>
