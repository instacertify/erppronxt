import Home from "./pages/Home.vue";
import DocList from "./pages/DocList.vue";
import DocForm from "./pages/DocForm.vue";
import Hub from "./pages/Hub.vue";
import CrmShell from "./crm/CrmShell.vue";
import TaskWorkspace from "./delivery/TaskWorkspace.vue";
import FinanceShell from "./finance/FinanceShell.vue";
import SupportInbox from "./support/SupportInbox.vue";
import Missing from "./pages/Missing.vue";
import { areaPath, findHubByArea, hubs } from "./areas";

const hubRoutes = hubs.flatMap((hub) => {
  if (hub.name === "sales") {
    return [
      { path: "/sales", component: CrmShell },
      { path: "/sales/:area", component: CrmShell, props: true },
      { path: "/sales/:area/:name", component: CrmShell, props: true },
    ];
  }
  return [
    { path: `/${hub.name}`, component: Hub, props: { hub: hub.name } },
    {
      path: `/${hub.name}/:area`,
      component: Hub,
      props: (route) => ({ hub: hub.name, area: route.params.area }),
    },
    { path: `/${hub.name}/:area/:name`, component: DocForm, props: true },
  ];
});

export const routes = [
  { path: "/", name: "home", component: Home },
  { path: "/hrms/salary", redirect: "/finance/payroll" },
  { path: "/hrms/expenses", redirect: "/finance/expenses" },
  { path: "/sales/sales-invoices", redirect: "/finance/invoices" },
  { path: "/sales/payments", redirect: "/finance/payments" },
  { path: "/support", component: SupportInbox },
  { path: "/support/:name", component: SupportInbox, props: true },
  { path: "/finance", component: FinanceShell },
  { path: "/finance/:page", component: FinanceShell, props: true },
  { path: "/finance/:page/:name", component: FinanceShell, props: true },
  { path: "/delivery", redirect: "/delivery/tasks" },
  { path: "/delivery/tasks", component: TaskWorkspace },
  { path: "/delivery/tasks/:name", component: TaskWorkspace, props: true },
  { path: "/delivery/projects", component: TaskWorkspace },
  { path: "/delivery/projects/:name", component: TaskWorkspace, props: true },
  { path: "/delivery/events", component: TaskWorkspace },
  { path: "/delivery/events/:name", component: TaskWorkspace, props: true },
  ...hubRoutes,
  { path: "/list/:area", name: "list", component: DocList, props: true },
  { path: "/list/:area/:name", name: "form", component: DocForm, props: true },
  { path: "/:pathMatch(.*)*", name: "missing", component: Missing },
];

export function installRouter(router) {
  router.beforeEach((to) => {
    if (to.name !== "list" && to.name !== "form") return true;
    if (to.params.area === "tasks") {
      return to.name === "form" ? `/delivery/tasks/${encodeURIComponent(to.params.name)}` : "/delivery/tasks";
    }
    if (to.params.area === "projects") {
      return to.name === "form" ? `/delivery/projects/${encodeURIComponent(to.params.name)}` : "/delivery/projects";
    }
    if (to.params.area === "calendar") {
      return to.name === "form" ? `/delivery/events/${encodeURIComponent(to.params.name)}` : "/delivery/events";
    }
    if (to.params.area === "helpdesk") {
      return to.name === "form" ? `/support/${encodeURIComponent(to.params.name)}` : "/support";
    }
    const next = areaPath(to.params.area, to.name === "form" ? to.params.name : undefined);
    if (next.startsWith("/finance")) return next;
    const hub = findHubByArea(to.params.area);
    if (!hub) return true;
    return areaPath(to.params.area, to.name === "form" ? to.params.name : undefined);
  });
}
