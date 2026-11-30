/** @type {import('tailwindcss').Config} */

// "universal" is driven by CSS variables set at runtime by src/theme/themes.js.
// The variables hold RGB channels (e.g. "156 175 136"), not hex, so that
// opacity modifiers like bg-universal-500/50 keep working.
const shade = (n) => `rgb(var(--universal-${n}) / <alpha-value>)`;

module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],

  theme: {
    extend: {
      colors: {
        universal: {
          100: shade(100),
          300: shade(300),
          400: shade(400),
          500: shade(500),
          600: shade(600),
          700: shade(700),
          800: shade(800),
          900: shade(900),
        },
      },

      boxShadow: {
        // Replaces v2's shadow-outline (removed in v3). Used by focus:shadow-outline.
        outline: '0 0 0 3px rgba(156, 175, 136, 0.5)',
        hero: '0 4px 15px rgba(0, 0, 0, 0.6)',
        soft: '0 4px 15px rgba(0, 0, 0, 0.15)',
      },

      keyframes: {
        'fade-in-down': {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },

      animation: {
        'fade-in-down': 'fade-in-down 0.6s ease-out both',
        'fade-in-up': 'fade-in-up 0.6s ease-out both',
      },
    },
  },

  plugins: [],
};
