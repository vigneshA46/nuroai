/** @type {import('tailwindcss').Config} */
import { fontFamily } from "tailwindcss/defaultTheme";

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '"Plus Jakarta Sans"', ...fontFamily.sans],
        display: ['"Plus Jakarta Sans"', '"Inter"', ...fontFamily.sans],
        brandSub: ['"Montserrat"', '"Plus Jakarta Sans"', ...fontFamily.sans],
        mono: ['"JetBrains Mono"', ...fontFamily.mono],
      },
      colors: {
        canvas: "#F9FAFB",
        surface: "#FFFFFF",
        mutedBand: "#F0F2F6",
        obsidian: "#090A10",
        obsidianCard: "#12141A",
        ink: "#202020",
        cobalt: {
          DEFAULT: "#293FFF",
          50: "#EEF2FF",
          100: "#E0E7FF",
          500: "#1463FF",
          600: "#293FFF",
          700: "#1148CC",
        },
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
        coralAccent: "#FF6B3D",
        amberAccent: "#FFC444",
      },
      boxShadow: {
        card: "0 1px 3px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(15, 23, 42, 0.03)",
        cardHover: "0 20px 40px -15px rgba(15, 23, 42, 0.14)",
        floatingPill: "0 8px 30px rgba(15, 23, 42, 0.08)",
        floatCard: "0 18px 36px -8px rgba(15, 23, 42, 0.14)",
        device: "0 30px 70px -20px rgba(15, 23, 42, 0.35)",
        coralBubble: "0 35px 60px -18px rgba(255, 107, 61, 0.28)",
      },
      borderRadius: {
        bento: "1.25rem",
        hero: "1.5rem",
      },
    },
  },
  plugins: [],
};
