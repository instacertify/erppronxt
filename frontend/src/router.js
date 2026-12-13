import Home from "./pages/Home.vue";
import DocList from "./pages/DocList.vue";
import DocForm from "./pages/DocForm.vue";
import Hub from "./pages/Hub.vue";
import CrmShell from "./crm/CrmShell.vue";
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
  ...hubRoutes,
  { path: "/list/:area", name: "list", component: DocList, props: true },
  { path: "/list/:area/:name", name: "form", component: DocForm, props: true },
  { path: "/:pathMatch(.*)*", name: "missing", component: Missing },
];

export function installRouter(router) {
  router.beforeEach((to) => {
    if (to.name !== "list" && to.name !== "form") return true;
    const hub = findHubByArea(to.params.area);
    if (!hub) return true;
    return areaPath(to.params.area, to.name === "form" ? to.params.name : undefined);
  });
}
