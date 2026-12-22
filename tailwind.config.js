/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#f2efe9",
          card: "#faf8f5",
          subtle: "#e8e3da",
        },
        ink: {
          DEFAULT: "#111111",
          muted: "#57534e",
          subtle: "#78716c",
        },
        vermilion: {
          DEFAULT: "#e63926",
          hover: "#cf2e1d",
          soft: "rgba(230, 57, 38, 0.12)",
        },
        blossom: {
          DEFAULT: "#f472b6",
          light: "#fbcfe8",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Syne", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-reverse": "marquee-reverse 32s linear infinite",
      },
    },
  },
  plugins: [],
};
