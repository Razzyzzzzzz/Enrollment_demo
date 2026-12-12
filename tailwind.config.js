export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: { extend: {
    colors: { navy: { DEFAULT: '#0b2a5b', dark: '#071c40', soft: '#e8eef8' }, gold: { DEFAULT: '#f5b800', dark: '#c99700' } },
    fontFamily: { sans: ['"Public Sans"', 'system-ui', 'sans-serif'], serif: ['"Source Serif 4"', 'Georgia', 'serif'] }
  } }
}
