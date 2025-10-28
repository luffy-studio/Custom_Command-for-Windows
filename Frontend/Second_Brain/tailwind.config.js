/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Custom colors
      colors: {
        'mac-close': '#ff605c',
        'mac-minimize': '#ffbd44',
        'mac-expand': '#00ca4e',
      },
      // Custom sizes
      spacing: {
        '3.5': '14px',
      },
      // Custom border radius
      borderRadius: {
        'xl': '0.75rem',
      },
      // Custom heights
      height: {
        '10': '10px',
      },
    },
  },
  plugins: [],
}