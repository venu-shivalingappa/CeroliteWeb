import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cerolite brand colors — sampled from logo
        brand: {
          maroon: "#A51B1D",
          maroonDark: "#7A1315",
          maroonLight: "#C63A3C",
          green: "#39AA34",
          greenDark: "#2C8628",
          greenLight: "#8BCB86",
          blue: "#008BD2",
          blueDark: "#00699E",
        },
        stone: {
          50: "#FAFAF8",
          100: "#F3F2EE",
          200: "#E7E4DD",
          800: "#2B2926",
          900: "#1C1B19",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        display: ["var(--font-poppins)"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
