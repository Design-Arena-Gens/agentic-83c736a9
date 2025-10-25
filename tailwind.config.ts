import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f4f8ff",
          100: "#dde8ff",
          200: "#b8d0ff",
          300: "#8cb2ff",
          400: "#5a8cff",
          500: "#3168f7",
          600: "#1f4de4",
          700: "#173cca",
          800: "#162e9e",
          900: "#142675"
        }
      },
      fontFamily: {
        display: ["'Poppins'", "sans-serif"],
        body: ["'Inter'", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
