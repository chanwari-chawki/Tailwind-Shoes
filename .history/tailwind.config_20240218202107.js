/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyFrames: {
        
        "0%": {Transform: "rotate(-3deg)"},
        "100%": {Transform: "rotate(3deg)"},
      }
    },
  },
  plugins: [],
}

