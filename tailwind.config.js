/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          50: '#f6f7f8',
          100: '#eef0f2',
          200: '#d7dadf',
          300: '#b4bac3',
          400: '#8c94a2',
          500: '#6d7584',
          600: '#545b68',
          700: '#434853',
          800: '#2c3038',
          900: '#1a1d22',
          950: '#111317',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

