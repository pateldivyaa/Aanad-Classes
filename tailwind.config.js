/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3F3C8C',
        secondary: '#F58220',
        accent: '#F5E400',
      },
    },
  },
  plugins: [],
};
