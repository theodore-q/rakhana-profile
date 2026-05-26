/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#1C4C6C',
        blue: '#2F7AB7',
        'pale-blue': '#9CBCDC',
        'pale-bg': '#F3F8FD',
        'off-white': '#F8FBFE',
        orange: '#F39200',
        magenta: '#E60083',
      },
      fontFamily: {
        sans: ['Arial', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
