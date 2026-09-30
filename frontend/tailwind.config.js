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
          'navy-dark': '#07142D',
          'navy-light': '#143066',
          'navy-surface': '#0F2754',
          gold: '#D4AF37',
          'gold-light': '#F3E5AB',
          'gold-dark': '#A38424',
          charcoal: '#111111',
          'charcoal-muted': '#444444',
          surface: '#FFFFFF',
          bg: '#F8FAFC',
          card: '#FFFFFF',
          border: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(11, 31, 68, 0.05), 0 1px 2px -1px rgba(11, 31, 68, 0.05)',
        'card': '0 4px 6px -1px rgba(11, 31, 68, 0.04), 0 2px 4px -2px rgba(11, 31, 68, 0.04)',
        'card-hover': '0 10px 25px -5px rgba(11, 31, 68, 0.08), 0 8px 10px -6px rgba(11, 31, 68, 0.04)',
        'gold-glow': '0 0 15px rgba(212, 175, 55, 0.25)',
      },
    },
  },
  plugins: [],
}
