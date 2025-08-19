/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        contraste: "#7e5130",
        "Cores-fortes-Cinza-escuro": "#8b8078", 
        "Tons-pasteis-Laranja-pastel": "#ede2e1",
        primary: {
          light: "#A9DC93",
          main: "#FF8046",
          dark: "#ff6b35"
        },
        secondary: {
          light: "#f7931e",
          main: "#8b8078",
          dark: "#7e5130"
        },
        gradient: {
          primary: "linear-gradient(to right, #A9DC93, #FF8046)",
          secondary: "linear-gradient(to right, #ff6b35, #f7931e)"
        }
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      screens: {
        'mq450': '450px',
        'mq800': '800px', 
        'mq1125': '1125px',
        'mq1350': '1350px',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(to right, #A9DC93, #FF8046)',
        'gradient-secondary': 'linear-gradient(to right, #ff6b35, #f7931e)',
      }
    },
  },
  plugins: [],
}
