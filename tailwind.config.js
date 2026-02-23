/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    'node_modules/flowbite-react/lib/esm/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        "custom-grey": "#BDBDBD10",
     
       
        "mediumspringgreen": "#54ff8e"
      },
      animation: {
        fade: 'fadeOut 1s ease-in-out',
      },
      height: {
        fit: 'fit-content',
      },
      // that is actual animation
      keyframes: theme => ({
        fadeOut: {
          '0%': { opacity: "0.1" },
          '100%': { backgroundColor: "1" },
        },
      }),
    },
    fontFamily: {
      poppins: ['Nunito'],
      sans: ['ui-sans-serif', 'system-ui'],
    },
    
  },
  plugins: [
    require('flowbite/plugin')
  ]
  
}

