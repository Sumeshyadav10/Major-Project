/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1e40af", // Professional medical blue
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#1e40af",
          700: "#1d4ed8",
          800: "#1e3a8a",
          900: "#1e3a8a",
        },
        medical: {
          DEFAULT: "#0f4c75", // Deep medical blue
          50: "#f0f8ff",
          100: "#e0f1fe",
          200: "#bae3fd",
          300: "#7dd0fc",
          400: "#38baf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0f4c75",
        },
      },
    },
  },
  plugins: [],
};
