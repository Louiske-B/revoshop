/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'revo-black': '#080808',
        'revo-charcoal': '#242424',
        'revo-silver': '#C0C0C0',
        white: '#FFFFFF',
      },
      fontFamily: {
        display: ['Unbounded', 'Michroma', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { wider2: '0.22em', widest2: '0.38em' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        sweep: { '0%': { transform: 'translateX(-60%) skewX(-18deg)' }, '100%': { transform: 'translateX(260%) skewX(-18deg)' } },
        shimmer: { '0%': { backgroundPosition: '200% 0' }, '100%': { backgroundPosition: '-200% 0' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        sweep: 'sweep 9s ease-in-out infinite',
        shimmer: 'shimmer 1.8s linear infinite',
        float: 'float 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
