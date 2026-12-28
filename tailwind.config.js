/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        // Values live in src/styles.css, so dark mode can change them.
        ink: 'rgb(var(--c-ink) / <alpha-value>)', paper: 'rgb(var(--c-paper) / <alpha-value>)',
        brand: { DEFAULT: 'rgb(var(--c-brand) / <alpha-value>)', soft: 'rgb(var(--c-brand-soft) / <alpha-value>)', dark: 'rgb(var(--c-brand-dark) / <alpha-value>)' },
        mint: '#27D3A2', sun: '#FFC83D', rose: '#FF5C8A'
      },
      fontFamily: { display: ['"Bricolage Grotesque"', 'sans-serif'], sans: ['"DM Sans"', 'sans-serif'] }
    }
  },
  plugins: []
};
