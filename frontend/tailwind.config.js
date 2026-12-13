import frappeTheme from "frappe-ui/src/tailwind/plugin.js";

export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js}",
    "./node_modules/frappe-ui/src/**/*.{vue,js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#064E72",
        accent: "#EA661E",
        navy: "#064E72",
      },
    },
  },
  plugins: [frappeTheme],
};
