import { computed, inject } from "vue";

export const collapsedKey = Symbol("sidebarCollapsed");
export const toggleKey = Symbol("sidebarToggle");

export function useSidebarCollapsed() {
  return inject(collapsedKey, computed(() => false));
}

export function useSidebarToggle() {
  return inject(toggleKey, () => {});
}

export const workspaceMenu = [
  { label: "Dashboard", icon: "home", route: "/" },
  { label: "HRMS", icon: "users", route: "/hrms" },
  { label: "Sales", icon: "briefcase", route: "/sales" },
  { label: "Testing and labs", icon: "clipboard", route: "/testing-labs" },
  { label: "Delivery", icon: "check-square", route: "/delivery/tasks" },
  { label: "Finance", icon: "credit-card", route: "/finance" },
  { label: "Support", icon: "inbox", route: "/support" },
  { label: "Open desk", icon: "external-link", onClick: () => window.location.assign("/app") },
];

export const brandLogo = `${import.meta.env.BASE_URL}brand-mark.png`;

export const deskCard = {
  title: "ERPNext desk",
  description: "Forms, reports, and setup stay on the desk.",
  action: { label: "Open desk", onClick: () => window.location.assign("/app") },
};
