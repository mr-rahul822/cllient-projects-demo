/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0F3D3E',
        inkSoft: '#175655',
        base: '#F7F8F6',
        baseAlt: '#EEF2EE',
        mint: '#CFE8E0',
        mintSoft: '#E7F3EF',
        coral: '#D64550',
        coralDark: '#B93743',
        coralSoft: '#FBE6E4',
        charcoal: '#1B2422',
        muted: '#5C6B67',
        gold: '#D4A857',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Manrope', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
