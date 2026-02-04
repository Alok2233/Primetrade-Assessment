/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(210 20% 98%)',
        foreground: 'hsl(220 14% 10%)',
        primary: {
          DEFAULT: 'hsl(221 83% 53%)',
          foreground: '#ffffff'
        },
        muted: {
          DEFAULT: 'hsl(220 14% 96%)',
          foreground: 'hsl(220 14% 40%)'
        },
        sidebar: 'hsl(220 14% 10%)',
        success: 'hsl(142 71% 45%)',
        warning: 'hsl(38 92% 50%)',
        border: 'hsl(220 14% 90%)'
      }
    }
  },
  plugins: []
}
