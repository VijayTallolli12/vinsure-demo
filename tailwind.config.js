/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#102A56",
        secondary: "#F5B942",
        surface: "#F7F9FC",
        ink: {
          DEFAULT: "#1F2937",
          body: "#4B5563",
          muted: "#6B7280",
        },
      },
      fontFamily: {
        sans: ["Inter", "Plus Jakarta Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px rgba(0,0,0,0.08)",
        "card-hover": "0 20px 40px rgba(0,0,0,0.12)",
      },
      borderRadius: {
        "2xl": "24px",
        "3xl": "16px",
      },
    },
  },
  plugins: [],
};
