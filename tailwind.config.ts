import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Cormorant Garamond", "Georgia", "serif"],
      },
      colors: {
        brand: { 500: "#009f95", 600: "#007f78", 700: "#082638" },
        base: {
          800: "#40596b", 900: "#007f78", 950: "#082638",
        },
        ink: "#082638", green: "#007f78", canvas: "#f5f7f8", sand: "#62ccc3", muted: "#627580",
      },
    },
  },
  plugins: [],
};

export default config;
