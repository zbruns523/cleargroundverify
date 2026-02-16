/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#f4fafd",
          100: "#dcecf3",
          200: "#aecfdf",
          300: "#76b4c8",   // 🌤 light primary (button default)
          400: "#4a9bb5",   // hover
          500: "#2a7f97",
          600: "#1e657a",
          700: "#174e5e",
          800: "#123a47",
          900: "#0d2933",
        },
      },
    },
  },
  plugins: [],
};