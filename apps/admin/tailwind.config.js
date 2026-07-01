/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00f0ff',
        accent: '#7000ff',
        secondary: '#ff00a0',
        dark: '#0a0a0f',
        'dark-card': '#12121a',
        'dark-border': 'rgba(255,255,255,0.08)',
      },
    },
  },
  plugins: [],
}
