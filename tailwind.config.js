/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F8FAFC',
        surface: '#FFFFFF',
        primary: '#0F172A',
        accent: '#2563EB',
        dark: '#020617',
        muted: '#64748B',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        drama: ['"Inter"', 'sans-serif'], // Body font is Inter, but "drama" key remains for compatibility
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      }
    },
  },
  plugins: [],
}
