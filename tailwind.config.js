/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        paper: '#f6f2ea',
        ink: '#161412',
        sea: '#1395ac',
        aka: '#b8322a',
        muted: '#6b645c',
        night: '#22150e',
        cream: '#f3e7d2',
      },
      fontFamily: {
        mincho: ['"Shippori Mincho"', 'serif'],
        gothic: ['"Zen Kaku Gothic New"', 'sans-serif'],
        logo: ['"Rammetto One"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
