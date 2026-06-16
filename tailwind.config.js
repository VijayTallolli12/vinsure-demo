/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#F5B335",
        secondary: "#0E1B36",
        surface: "#FAFAFA",
        ink: "#1F2937"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 60px rgba(14, 27, 54, 0.10)"
      }
    }
  },
  plugins: []
};
