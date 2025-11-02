/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",  
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#E58411", 
        secondary: "#1E1E1E", 
        'secondary-bg':'#secondary',
        accent: "#f59e0b", 
        dark: "#0f172a",
        light: "#f8fafc",
      },
      fontFamily: {
       primary:['Poppins', 'sans-serif']
      },
      boxShadow: {
        soft: "0 4px 14px rgba(0,0,0,0.1)",
      },
    },
  },
  darkMode: "class", // 'media' or 'class'
  plugins: [],
};
