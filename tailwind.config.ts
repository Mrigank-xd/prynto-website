import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0F1B2D", card: "#182840" },
        blue: "#1D4ED8",
        yellow: "#FFC845",
        cream: "#FFF4D6",
        page: "#F6F7F9",
        hero: "#EEF1F5",
        line: "#E1E6EE",
        muted: "#3B4A60",
      },
      borderRadius: { btn: "12px", card: "16px", panel: "20px" },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: { bar: "0 8px 30px rgba(15, 27, 45, 0.07)" },
    },
  },
  plugins: [],
};

export default config;
