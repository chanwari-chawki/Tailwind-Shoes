/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyFrames: {
        wiggle: {
          "0%": {Transform: "rotate(-3deg)"},
          "100%": {Transform: "rotate(3deg)"},
        },
        float: {
          "0%": {Transform: "Translate(-3deg)"},
          "100%": {Transform: "rotate(3deg)"},
        }
      },
      animation : {
        wiggle: "wiggle 1s infinite"
      }
    },
  },
  plugins: [],
}

