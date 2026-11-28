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
        astro: {
          950: '#060910', // Deepest background
          900: '#0B1220', // Secondary background / cards
          850: '#101A29', // Panel background
          800: '#152238', // Elevated hover / active
          700: '#202D40', // Borders & dividers
          600: '#2D3F59', // Secondary borders
          text: '#EDF4FF', // Primary text
          muted: '#8795A9', // Secondary text
          dim: '#4B5B72',   // Dim captions
        },
        cyan: {
          glow: '#55DDF5',
          300: '#75E5F7',
          400: '#55DDF5',
          500: '#25CEF0',
          900: '#072836',
          950: '#041720',
        },
        blue: {
          accent: '#3988FF',
          glow: '#5E9EFF',
          hover: '#2674EB',
        },
        scientific: {
          nominal: '#10B981', // Nominal / Online
          warning: '#F59E0B', // Discrepancy / In progress
          alert: '#EF4444',   // Artifact / Rejected / High alert
          infrared: '#F43F5E', // Long IR / Thermal
          purple: '#A855F7',   // Molecular / High energy
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px -3px rgba(85, 221, 245, 0.35)',
        'glow-cyan-sm': '0 0 10px -2px rgba(85, 221, 245, 0.25)',
        'glow-blue': '0 0 20px -3px rgba(57, 136, 255, 0.35)',
        'glow-amber': '0 0 20px -3px rgba(245, 158, 11, 0.35)',
        'glow-red': '0 0 20px -3px rgba(239, 68, 68, 0.35)',
      },
      animation: {
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'blink-cursor': 'blink 0.8s infinite',
        'spin-slow': 'spin 20s linear infinite',
        'orbit-slow': 'spin 60s linear infinite',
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
