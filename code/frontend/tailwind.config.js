/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        glass: {
          100: 'rgba(255, 255, 255, 0.1)',
          200: 'rgba(255, 255, 255, 0.2)',
          300: 'rgba(255, 255, 255, 0.3)',
        },
        ocean: {
          blue: '#0ea5e9',
          cyan: '#06b6d4',
          teal: '#14b8a6',
          green: '#22c55e',
        }
      }
    },
  },
  plugins: [],
}
