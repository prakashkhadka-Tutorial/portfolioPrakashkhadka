/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        ovo: ["var(--font-ovo-face)", "serif"],
      },
    },
  },
  darkMode: 'class',
  plugins: [],
};

export default config;
