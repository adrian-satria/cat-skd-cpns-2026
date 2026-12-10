import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        catNavy: "#0F294A",
        catBlue: "#1E40AF",
        catTeal: "#0F766E",
      },
    },
  },
  plugins: [],
};

export default config;
