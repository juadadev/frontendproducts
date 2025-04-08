/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'backdrop-gradient': 'background: linear-gradient(#000d, #000a)'
      },
    },
  },
  plugins: [],
}
