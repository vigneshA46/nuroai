/** @type {import('tailwindcss').Config} */
import { fontFamily } from "tailwindcss/defaultTheme";

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', ...fontFamily.sans],
        mono: ['"JetBrains Mono"', ...fontFamily.mono],
      },
      colors: {
        canvas: "#F8FAFC",
        surface: "#FFFFFF",
        mutedBand: "#F1F5F9",
        obsidian: "#0A0B14",
        obsidianCard: "#121426",
        brand: {
          50: "#F5F3FF",
          100: "#EDE9FE",
          200: "#DDD6FE",
          500: "#8B5CF6",
          600: "#6D28D9",
          700: "#5B21B6",
          glow: "#AC6AFF",
        },
        cyanAccent: "#06B6D4",
        coralAccent: "#F97316",
      },
      boxShadow: {
        card: "0 1px 3px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(15, 23, 42, 0.03)",
        cardHover: "0 20px 40px -15px rgba(15, 23, 42, 0.12)",
        device: "0 30px 65px -20px rgba(2, 6, 23, 0.45)",
      },
      borderRadius: {
        bento: "1.25rem",
        hero: "1.5rem",
      },
    },
  },
  plugins: [],
};
