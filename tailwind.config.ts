import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0E1016", card: "#1B1E27" }, // black surfaces
        signal: "#FF5A1F", // the main orange. Use black text on it.
        accent: "#B83A06", // darker orange for text on light surfaces
        steel: "#DDE1E6",
        page: "#EEF0F3",
        line: "#CDD2D9",
        muted: "#474D59",
      },
      borderRadius: { btn: "6px", card: "6px", panel: "8px" },
      fontFamily: {
        dot: ["var(--font-doto)", "monospace"],
        heading: ["var(--font-funnel-display)", "sans-serif"],
        body: ["var(--font-funnel-sans)", "sans-serif"],
      },
      listStyleType: { square: "square" },
      boxShadow: { bar: "0 8px 30px rgba(14, 16, 22, 0.12)" },
    },
  },
  plugins: [],
};

export default config;
