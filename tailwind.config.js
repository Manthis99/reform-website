/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Grounded editorial palette
        // Warm off-white
        parchment: '#F3F1DB',
        // Deep charcoal
        charcoal: '#262726',
        // Earthy olive/moss
        moss: '#6F9F8E',
        // Muted forest green
        forest: '#30312F',
        // Subtle clay/rust
        clay: '#B65F58',
        // Smoke 
        smoke: '#9A9B96',
        // Restrained gold-tan
        gold: '#94C7B5',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      borderRadius: {
        '3xl': '2rem',
        '4xl': '3rem'
      },
      boxShadow: {
        soft: '0 20px 45px rgba(26, 26, 26, 0.08)',
      },
      screens: {
        'short': { 'raw': '(max-height: 850px)' },
        'xshort': { 'raw': '(max-height: 700px)' },
      }
    }
  },
  plugins: []
};
