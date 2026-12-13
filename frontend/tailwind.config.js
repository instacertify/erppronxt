import plugin from "tailwindcss/plugin";
import frappeTheme from "frappe-ui/src/tailwind/plugin.js";

export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js}",
    "./node_modules/frappe-ui/src/**/*.{vue,js,ts}",
  ],
  theme: {
    extend: {
      borderRadius: {
        6: "12px",
      },
      colors: {
        brand: "#064E72",
        accent: "#EA661E",
        navy: "#064E72",
        surface: {
          base: "var(--surface-white)",
        },
        ink: {
          green: { 7: "#137949" },
          red: { 7: "#B52A2A" },
          blue: { 7: "#0070CC" },
        },
      },
    },
  },
  plugins: [
    frappeTheme,
    plugin(({ addUtilities }) => {
      const ring = (color) => ({
        outline: `2px solid ${color}`,
        outlineOffset: "0px",
      });
      addUtilities({
        ".focus-ring-red": ring("#fa9c9de5"),
        ".focus-ring-blue": ring("#65b9fce5"),
        ".focus-ring-green": ring("#5ed29ce5"),
      });
    }),
  ],
};
