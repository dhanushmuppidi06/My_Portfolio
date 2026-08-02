import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        ink: "var(--ink)",
        accent: "var(--accent)",
        gridline: "var(--gridline)",
      },
      fontFamily: {
        display: ["var(--font-albert-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-fragment-mono)", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        primary: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      spacing: {
        "3xs": "0.4rem",
        "2xs": "0.75rem",
        "section-x": "max(5.6vw, 2rem)",
        "section-y": "clamp(5rem, 9vw, 8rem)",
      },
      borderRadius: {
        pill: "999px",
        card: "1.25rem",
      },
      boxShadow: {
        resting: "0 1px 2px rgba(10, 14, 20, 0.08)",
        lifted: "0 8px 20px rgba(10, 14, 20, 0.16)",
        card: "0 12px 28px rgba(10, 14, 20, 0.1)",
      },
    },
  },
  plugins: [],
};

export default config;
