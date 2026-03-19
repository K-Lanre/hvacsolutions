/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#d97706', // amber-600
        secondary: '#92400e', // amber-800
        accent: '#fbbf24', // amber-400
        background: '#fef3c7', // amber-50
        surface: '#ffffff',
        text: '#1f2937', // gray-800
        primaryHover: '#b45309', // amber-700
        secondaryHover: '#78350f', // amber-900
      },
      fontFamily: {
        heading: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 20px rgba(0,0,0,0.08)',
      }
    },
  },
  plugins: [],
}
