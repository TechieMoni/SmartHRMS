/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        ink: '#17132E', paper: '#F5F3FB', brand: { DEFAULT: '#5B3DF5', soft: '#E9E4FF', dark: '#3F25C9' },
        mint: '#27D3A2', sun: '#FFC83D', rose: '#FF5C8A'
      },
      fontFamily: { display: ['"Bricolage Grotesque"', 'sans-serif'], sans: ['"DM Sans"', 'sans-serif'] }
    }
  },
  plugins: []
};
