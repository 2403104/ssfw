/** @type {import('tailwindcss').Config} */
export default {
  future: { hoverOnlyWhenSupported: true },
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        steel: {
          25: '#FAFAF8',
          50: '#F4F4F1',
          100: '#E7E7E2',
          200: '#CFCFC7',
          300: '#A9A99D',
          400: '#7F7F72',
          500: '#5C5C52',
          600: '#43433B',
          700: '#2E2E29',
          800: '#1D1D1A',
          850: '#161613',
          900: '#101010',
          950: '#0B0B0A',
        },
        spark: {
          400: '#D68A4C',
          500: '#B8763C',
          600: '#95612F',
        },
      },
      backgroundImage: {
        'blueprint-dark':
          'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'blueprint-light':
          'linear-gradient(rgba(16,16,16,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(16,16,16,0.05) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '36px 36px',
      },
      keyframes: {
        vibrate: {
          '0%, 100%': { transform: 'translateX(0) rotate(0deg)' },
          '20%': { transform: 'translateX(-1.5px) rotate(-2deg)' },
          '40%': { transform: 'translateX(1.5px) rotate(2deg)' },
          '60%': { transform: 'translateX(-1.5px) rotate(-1deg)' },
          '80%': { transform: 'translateX(1.5px) rotate(1deg)' },
        },
        spark: {
          '0%': { opacity: 0, transform: 'scale(0.6) translateY(0)' },
          '40%': { opacity: 1 },
          '100%': { opacity: 0, transform: 'scale(1.1) translateY(-14px)' },
        },
      },
      animation: {
        vibrate: 'vibrate 0.5s ease-in-out',
        spark: 'spark 0.9s ease-out forwards',
      },
    },
  },
  plugins: [],
};
