/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#3b82f6", // Electric blue for accents
        "background-light": "#f3f4f6",
        "background-dark": "#05070a", // Deep space black/blue
        "surface-dark": "#0f172a", // Slightly lighter for cards
        "accent-glow": "rgba(59, 130, 246, 0.5)",
      },
      fontFamily: {
        display: ["Poppins", "system-ui", "sans-serif"],
        sans: ["Outfit", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
      },
      boxShadow: {
        'glow': '0 0 20px -5px rgba(59, 130, 246, 0.3)',
        'glow-strong': '0 0 25px -5px rgba(59, 130, 246, 0.6)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px -5px rgba(59, 130, 246, 0.3)' },
          '100%': { boxShadow: '0 0 25px -5px rgba(59, 130, 246, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}