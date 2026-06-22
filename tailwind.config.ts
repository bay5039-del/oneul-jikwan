import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        grass: "#276749",
        clay: "#b45309",
        night: "#111827",
        cream: "#fffaf0"
      },
      boxShadow: {
        card: "0 12px 30px rgb(15 23 42 / 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
