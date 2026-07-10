/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0d0a0b',
        'brand-brown': '#3e2723',
        'brand-choco': '#d2691e',
        'brand-red': '#d32f2f',
        'brand-light': '#fff3e0'
      }
    },
  },
  plugins: [],
}
