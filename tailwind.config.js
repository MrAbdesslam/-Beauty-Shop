/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1E3A2F',
          dark: '#1E3A2F',
          light: '#4A7C59',
          medium: '#2D5A3D'
        },
        bg: {
          cream: '#F5F2EC',
          warm: '#EDE8DF',
          header: '#F0EDE6'
        },
        accent: {
          gold: '#F4B942'
        },
        ui: {
          border: '#DDD8CC'
        },
        text: {
          primary: '#1A1A1A',
          secondary: '#6B7260'
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
