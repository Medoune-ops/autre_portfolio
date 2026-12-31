import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f1f5f9",
        ink: "#11242f",
        brand: { DEFAULT: "#2872a1", dark: "#1c5276" },
        amber: { DEFAULT: "#f59e0b", dark: "#b45309" },
        line: "#cbd5e1",
        muted: "#475569",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "pop-brand": "0 5px 0 0 #1c5276",
        "pop-light": "0 5px 0 0 #cbd5e1",
        "pop-amber": "0 5px 0 0 #b45309",
        card: "0 6px 0 0 #cbd5e1",
      },
    },
  },
  plugins: [],
};
export default config;
