/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {

      /* =========================
         CUSTOM KEYFRAMES
      ========================= */
      keyframes: {
        levitate: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },

        cartShake: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-10deg)" },
          "50%": { transform: "rotate(10deg)" },
          "75%": { transform: "rotate(-10deg)" },
        },

        bounceEntrance: {
          "0%": {
            transform: "translateY(-50px) scale(0.5)",
            opacity: "0",
          },
          "60%": {
            transform: "translateY(10px) scale(1.1)",
            opacity: "1",
          },
          "80%": {
            transform: "translateY(-5px) scale(0.95)",
          },
          "100%": {
            transform: "translateY(0) scale(1)",
          },
        },

        pulseGlow: {
          "0%, 100%": {
            boxShadow: "0 0 10px cyan, 0 0 20px cyan",
          },
          "50%": {
            boxShadow: "0 0 20px cyan, 0 0 40px cyan",
          },
        },
      },

      /* =========================
         ANIMATIONS
      ========================= */
      animation: {
        levitate: "levitate 2.5s ease-in-out infinite",
        cartShake: "cartShake 0.5s ease-in-out",
        bounceEntrance: "bounceEntrance 0.8s ease-out",
        pingSlow: "ping 0.8s cubic-bezier(0, 0, 0.2, 1) 1",
        pulseGlow: "pulseGlow 1.5s ease-in-out infinite",
      },

    },
  },

  plugins: [],
};