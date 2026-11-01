import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: "#371E13",
        maroon: "#5E2A25",
        leather: "#734F31",
        clay: "#C0AA8A",
        creme: "#E8DFC8",
        peach: "#A85530",
        "deep-peach": "#C4622D",
        golden: "#FACA78",
        teal: "#68C7C1",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Cormorant", "Georgia", "serif"],
        script: ["var(--font-pacifico)", "Pacifico", "cursive"],
        typewriter: ["var(--font-special-elite)", "Special Elite", "monospace"],
        sans: ["var(--font-dm-sans)", "DM Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
