/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0E0F13",
        graphite: "#16181F",
        panel: "#1C1F28",
        line: "#2A2E3A",
        amber: "#F5A623",
        gold: "#FFCE5C",
        volt: "#5AC8FA",
        mist: "#9BA1B0",
        chalk: "#EDEEF2",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      keyframes: {
        playhead: {
          "0%": { left: "0%" },
          "100%": { left: "100%" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.7s ease forwards",
      },
    },
  },
  plugins: [],
};
