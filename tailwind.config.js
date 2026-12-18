/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        palace: {
          obsidian: '#080b12',
          navy: '#0f1626',
          silver: '#c8d6e8',
          gold: '#d8b674',
          astral: '#6ea8fe',
          amber: '#c69b57',
        },
      },
    },
  },
  plugins: [],
}
