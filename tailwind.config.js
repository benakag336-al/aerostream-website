/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'aero-blue': '#1e3a8a', // Dark blue
        'aero-yellow': '#facc15', // Yellow
      }
    },
  },
  plugins: [],
}
