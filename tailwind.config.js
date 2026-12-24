/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: 'rgb(var(--brand-bg-rgb) / <alpha-value>)',
          surface: 'rgb(var(--brand-surface-rgb) / <alpha-value>)',
          surfaceHover: 'rgb(var(--brand-surface-hover-rgb) / <alpha-value>)',
          border: 'rgb(var(--brand-border-rgb) / <alpha-value>)',
          gold: 'rgb(var(--brand-accent-rgb) / <alpha-value>)',
          goldHover: 'rgb(var(--brand-accent-hover-rgb) / <alpha-value>)',
          green: 'rgb(var(--brand-secondary-rgb) / <alpha-value>)',
          text: 'rgb(var(--brand-text-rgb) / <alpha-value>)',
          muted: 'rgb(var(--brand-muted-rgb) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['var(--font-devanagari)', 'var(--font-poppins)', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'var(--font-devanagari)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 10px 35px -10px rgba(245, 158, 11, 0.35)',
        card: '0 12px 30px -12px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [],
};
