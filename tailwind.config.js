 /** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{html,js,jsx,ts,tsx}"],
  darkMode:'class',
  theme: {
    extend: {
      colors:{
        primary:"red",
        secondary:"red",
        brandYellow:"yellow",
        brandGreen:"green",
        brandBlue:"blue",
        brandWhite:"white",      }
    },
    container:{
      center:true,
      padding:{
        DEFAULT:"1rem",
        sm:"3rem",
     
      }
    }
  },
  plugins: [],
}



