/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // === BRAND COLORS (cdhomelanddanang.vn style) ===
        gold: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        // Deep navy for backgrounds
        navy: {
          50:  '#f0f4ff',
          100: '#e0e9ff',
          500: '#3b5bdb',
          600: '#2f4acf',
          700: '#1c3fa8',
          800: '#132c8e',
          900: '#0d1f6b',
          950: '#060e3b',
        },
        // Rich dark for sidebar
        dark: {
          900: '#0A0E1A',
          800: '#111827',
          700: '#1a2235',
          600: '#1e2d45',
          500: '#243352',
        },
        brand: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #b45309 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0A0E1A 0%, #111827 100%)',
        'hero-gradient': 'linear-gradient(135deg, #060e3b 0%, #0d1f6b 50%, #132c8e 100%)',
      },
      boxShadow: {
        'gold': '0 4px 24px rgba(245, 158, 11, 0.3)',
        'gold-sm': '0 2px 12px rgba(245, 158, 11, 0.2)',
        'dark': '0 8px 32px rgba(0,0,0,0.4)',
      }
    },
  },
  plugins: [],
}
