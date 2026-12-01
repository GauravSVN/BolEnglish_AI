import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', "sans-serif"],
        sans: ["Inter", '"Noto Sans Devanagari"', "sans-serif"],
        hindi: ['"Noto Sans Devanagari"', "Inter", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        brand: {
          emerald: "#07553B",
          lime: "#CED46A",
        },
      },
    },
  },
  plugins: [],
};

export default config;
