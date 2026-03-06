import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          50:  "#fff7f0",
          100: "#ffe8d5",
          200: "#ffd0ab",
          300: "#ffb07a",
          400: "#ff8740",
          500: "#f4671e",
          600: "#e04d08",
          700: "#ba3b06",
          800: "#94300a",
          900: "#782b0c",
        },
      },
      fontFamily: {
        serif:  ["ui-serif", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans:   ["ui-sans-serif", "system-ui", "sans-serif"],
        mono:   ["ui-monospace", "SFMono-Regular", "monospace"],
      },
      animation: {
        "contour-drift": "contourDrift 20s ease-in-out infinite alternate",
        "float-slow":    "floatSlow 6s ease-in-out infinite",
        "float-mid":     "floatMid 8s ease-in-out infinite",
        "float-fast":    "floatFast 5s ease-in-out infinite",
        "gradient-shift":"gradientShift 12s ease infinite",
      },
      keyframes: {
        contourDrift: {
          "0%":   { transform: "translateX(0px) translateY(0px)" },
          "100%": { transform: "translateX(-30px) translateY(-20px)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(-1deg)" },
          "50%":      { transform: "translateY(-12px) rotate(1deg)" },
        },
        floatMid: {
          "0%, 100%": { transform: "translateY(0px) rotate(0.5deg)" },
          "50%":      { transform: "translateY(-8px) rotate(-0.5deg)" },
        },
        floatFast: {
          "0%, 100%": { transform: "translateY(0px) rotate(-0.5deg)" },
          "50%":      { transform: "translateY(-16px) rotate(0.5deg)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":      { backgroundPosition: "100% 50%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
