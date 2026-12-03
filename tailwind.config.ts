import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        display: ["var(--font-barlow)", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          charcoal: "#1e1e1e",
          ink: "#181c32",
          orange: "#ff6b00",
          teal: "#148692",
          sand: "#EDDFCC",
          surface: "#f2f2f2",
          border: "#E8E7E7",
          sale: "#d32f2f",
        },
      },
    },
  },
  plugins: [],
};

export default config;
