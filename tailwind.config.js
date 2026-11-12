/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        space: {
          950: '#030712',
          900: '#060B18',
          850: '#0A1128',
          800: '#0F1A36',
          700: '#172554',
          600: '#1E3A8A',
        },
        cosmic: {
          cyan: '#00f2fe',
          teal: '#4facfe',
          violet: '#7928ca',
          magenta: '#ff0080',
          amber: '#f59e0b',
          infrared: '#ef4444',
          emerald: '#10b981',
          gold: '#fbbf24'
        }
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      animation: {
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'blink-cursor': 'blink 0.8s infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        }
      }
    },
  },
  plugins: [],
}

