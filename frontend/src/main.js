import { createApp } from "vue";
import { createRouter, createWebHistory } from "vue-router";
import FrappeUI from "frappe-ui/src/utils/plugin.js";
import "frappe-ui/src/style.css";
import App from "./App.vue";
import { installRouter, routes } from "./router";
import "./style.css";

const router = createRouter({
  history: createWebHistory("/ic-app/"),
  routes,
});
installRouter(router);

createApp(App).use(router).use(FrappeUI, { socketio: false }).mount("#app");
