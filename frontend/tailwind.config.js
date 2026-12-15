/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0B1F44',
          'navy-dark': '#071530',
          'navy-deep': '#0E1A30',
          'navy-light': '#143066',
          'navy-surface': '#13284F',
          gold: '#D4AF37',
          'gold-soft': '#F0D675',
          'gold-tint': '#FFF7D9',
          'gold-pill': '#F9EDBF',
          'gold-text': '#7D6000',
          'gold-dark': '#A38424',
          charcoal: '#111111',
          ink: '#101114',
          muted: '#747986',
          line: '#E8E9ED',
          surface: '#FFFFFF',
          bg: '#F5F6F8',
          green: '#18794E',
          'green-bg': '#EDF8F1',
          red: '#C33E45',
          'red-bg': '#FFF0EF',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'card': '15px',
        'hero': '19px',
      },
      boxShadow: {
        'subtle': '0 2px 8px rgba(16, 17, 20, 0.03)',
        'card': '0 2px 8px rgba(16, 17, 20, 0.035)',
        'card-hover': '0 10px 30px rgba(11, 31, 68, 0.07)',
        'modal': '0 16px 40px rgba(11, 31, 68, 0.14)',
        'gold-glow': '0 4px 16px rgba(212, 175, 55, 0.25)',
      },
    },
  },
  plugins: [],
}
