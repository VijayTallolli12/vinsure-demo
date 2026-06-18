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
        soft: "0 20px 60px rgba(14, 27, 54, 0.10)",
        glass: "inset 0 0 0 1px rgba(255,255,255,0.08)",
        card: "0 0 0 1px rgba(14,27,54,0.04), 0 8px 32px rgba(14,27,54,0.06)",
        "card-hover": "0 0 0 1px rgba(245,179,53,0.12), 0 16px 48px rgba(14,27,54,0.10)",
        dark: "0 8px 32px rgba(0,0,0,0.25)",
        "dark-hover": "0 16px 48px rgba(0,0,0,0.35)"
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "20px",
        "4xl": "24px",
        "5xl": "28px"
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" }
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" }
        }
      }
    }
  },
  plugins: []
};
