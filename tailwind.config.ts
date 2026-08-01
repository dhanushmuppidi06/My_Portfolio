import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#edf5ff",
        ink: "#0a0e14",
        gridline: "rgba(10, 14, 20, 0.08)",
      },
      fontFamily: {
        display: ["var(--font-albert-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-fragment-mono)", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        primary: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
