export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui"] },
      colors: {
        brand: {
          50: "#eff8ff",
          100: "#dff1ff",
          200: "#b8e5ff",
          300: "#78d2ff",
          400: "#33bbff",
          500: "#079be8",
          600: "#007bc6",
          700: "#00629f",
          800: "#085381",
          900: "#0d456b",
        },
      },
      boxShadow: {
        glow: "0 0 45px rgba(7,155,232,0.22)",
      },
    },
  },
  plugins: [],
};
