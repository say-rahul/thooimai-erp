/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#F6FFF8",
        primary: "#2E7D32",
        secondary: "#4CAF50",
        accent: "#81C784",
        "card-bg": "#FFFFFF",
        "text-charcoal": "#1C1C1C",
        "text-slate": "#5A645F",
        "border-jade": "rgba(46, 125, 50, 0.2)",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      borderRadius: {
        "sharp-lg": "16px", // Outer Containers
        "sharp-md": "14px", // Cards
        "sharp-sm": "10px", // Buttons, Inputs
      },
      boxShadow: {
        clay: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05), inset 0 1px 1px 0 rgba(255, 255, 255, 0.6)",
        "clay-inset": "inset 0 1px 1px 0 rgba(255, 255, 255, 0.6)", // Kept for potential separate use
      },
      fontSize: {
        kpi: "3rem", // 48px
      },
    },
  },
  plugins: [],
};
