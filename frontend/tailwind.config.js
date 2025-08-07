const defaultTheme = require('tailwindcss/defaultTheme');
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // <-- Arahkan ke semua file JS/JSX di folder src
  ],
  theme: {
    extend: {fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },},
  },
  plugins: [require('@tailwindcss/typography'),],
}