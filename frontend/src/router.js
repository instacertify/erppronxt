import Home from "./pages/Home.vue";
import DocList from "./pages/DocList.vue";
import DocForm from "./pages/DocForm.vue";
import Missing from "./pages/Missing.vue";

export const routes = [
  { path: "/", name: "home", component: Home },
  { path: "/list/:area", name: "list", component: DocList, props: true },
  { path: "/list/:area/:name", name: "form", component: DocForm, props: true },
  { path: "/:pathMatch(.*)*", name: "missing", component: Missing },
];
