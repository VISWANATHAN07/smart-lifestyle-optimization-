/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "#e2ebac", // Lime outer background
        dashboard: "#f2f2f3",  // Light dashboard background
        sidebar: "#25272a",    // Dark sidebar background
        foreground: "#111827", // Default text color (dark)
        primary: {
          DEFAULT: "#c6f44d", // Lime green
          foreground: "#111827",
        },
        vibrant: {
          DEFAULT: "#b0a0fa", // Purple/Violet
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#ffffff", // White for inputs
          foreground: "#111827",
        },
        card: {
          DEFAULT: "#ffffff", // Light card background
          foreground: "#111827",
        },
        muted: {
          DEFAULT: "#f3f4f6",
          foreground: "#6b7280",
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
