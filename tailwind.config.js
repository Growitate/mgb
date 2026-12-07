/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        xs: '380px',
      },
      opacity: {
        12: '0.12',
        78: '0.78',
        88: '0.88',
        92: '0.92',
      },
      colors: {
        forest: {
          950: 'rgb(var(--forest-950-rgb) / <alpha-value>)',
          800: 'rgb(var(--forest-800-rgb) / <alpha-value>)',
          600: 'rgb(var(--forest-600-rgb) / <alpha-value>)',
        },
        gold: {
          500: 'rgb(var(--gold-500-rgb) / <alpha-value>)',
          300: 'rgb(var(--gold-300-rgb) / <alpha-value>)',
          700: 'rgb(var(--gold-700-rgb) / <alpha-value>)',
        },
        ivory: {
          50: 'rgb(var(--ivory-50-rgb) / <alpha-value>)',
          100: 'rgb(var(--ivory-100-rgb) / <alpha-value>)',
        },
        ink: {
          900: 'rgb(var(--ink-900-rgb) / <alpha-value>)',
          500: 'rgb(var(--ink-500-rgb) / <alpha-value>)',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        card: '24px',
        frame: '28px',
        input: '14px',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(10, 34, 25, 0.14)',
        lifted: '0 22px 52px -16px rgba(10, 34, 25, 0.22)',
        subtle: '0 6px 24px -10px rgba(10, 34, 25, 0.08)',
        gold: '0 12px 30px -10px rgba(201, 162, 75, 0.45)',
      },
      maxWidth: {
        site: '1280px',
      },
      spacing: {
        section: '96px',
        'section-sm': '56px',
      },
    },
  },
  plugins: [],
};
