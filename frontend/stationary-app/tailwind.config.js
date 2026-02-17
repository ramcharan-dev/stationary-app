/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F4EEE2',
        charcoal: '#171513',
        ink: '#2B2621',
        gold: '#B38A46',
        sand: '#D8C6A8',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 25px 60px -25px rgba(17, 14, 10, 0.55)',
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at 30% 20%, rgba(179, 138, 70, 0.22), transparent 48%), radial-gradient(circle at 85% 15%, rgba(216, 198, 168, 0.22), transparent 35%)',
      },
    },
  },
  plugins: [],
}
