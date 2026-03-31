/** @type {import('tailwindcss').Config} */
export default {
  content: [
        "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./index.css"
  ],
  theme: {
    extend: {
      colors: {
        "mainDark": "#222222",
        "darkGray": "#1f2937",
        "mainBlue": "#00d4a4",
        "DarkBlue": "#08c297",
        // #00F4BB
        // #01FFC4
        "midGray": "#4b5563",
        "lightGray": "#6c7581",
    },
      fontFamily: {
        Oswald: ['Oswald', 'sans-serif'],
        DM_Serif: ['DM_Serif', 'sans-serif'],
        Roboto: ['Roboto', 'sans-serif'],
      },
  },
  plugins: [],
}
}
