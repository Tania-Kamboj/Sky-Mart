/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: false,
  theme: {
    extend: {
      colors: {
        sky: {
          50: '#F7B994',    // Lightest - Peach
          100: '#F99590',   // Light Pink
          200: '#DC586D',   // Pink-Red
          300: '#A33757',   // Deep Pink
          400: '#852E4E',   // Dark Magenta
          500: '#4C103D',   // Darkest - Deep Purple
        },
        offwhite: '#FAF9F6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}