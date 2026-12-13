import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  base: "/assets/instacertify/ic_app/",
  build: {
    outDir: "../instacertify/instacertify/public/ic_app",
    emptyOutDir: true,
  },
  server: {
    host: "127.0.0.1",
    port: 8080,
  },
});
