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
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
        sidebar: {
          bg: '#faf8ff',
          active: '#f3eeff',
          hover: '#f7f4ff',
        },
        card: {
          orange: '#ff8c42',
          purple: '#8b5cf6',
          blue: '#3b82f6',
          green: '#10b981',
        },
        status: {
          delivered: '#8b5cf6',
          pending: '#f59e0b',
          transit: '#3b82f6',
          completed: '#10b981',
          delayed: '#ef4444',
          cancelled: '#6b7280',
          customs: '#f97316',
          returned: '#dc2626',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 10px 25px rgba(0,0,0,0.08)',
        'sidebar': '2px 0 8px rgba(0,0,0,0.04)',
      }
    },
  },
  plugins: [],
}
