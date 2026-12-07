/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#202b36',
        muted: '#66717c',
        teal: '#12676a',
        paper: '#f6f4ef',
        line: '#e1ded7',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgb(34 42 48 / 4%)',
      },
    },
  },
  plugins: [],
}
