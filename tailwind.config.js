/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        fat: ['"Bowlby One"', '"Archivo Black"', 'system-ui', 'sans-serif'],
        cond: ['"Anton"', '"Archivo Black"', 'system-ui', 'sans-serif'],
        script: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        dd: {
          gold: '#D4B46A',
          espresso: '#4A2312',
          cream: '#FBF2DD',
          berry: '#6D1A36',
          blue: '#155E75',
          mint: '#1E563B',
          caramel: '#B86E22',
        },
      },
    },
  },
  plugins: [],
};
