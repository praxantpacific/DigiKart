
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
 theme: {
  extend: {
    keyframes: {
      pulseGlow: {
        '0%, 100%': { boxShadow: '0 0 30px 0 rgba(0,0,0,0)', opacity: '0.4' },
        '50%': { boxShadow: '0 0 40px 20px var(--tw-shadow-color)', opacity: '0.8' },
      },
    },
    animation: {
      pulseGlow: 'pulseGlow 1.5s ease-in-out infinite',
    },
  },
},
  plugins: [],
}