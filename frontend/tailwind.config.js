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
        brand: "#315CF5",
        navy: "#065175",
      },
    },
  },
  plugins: [frappeTheme],
};
