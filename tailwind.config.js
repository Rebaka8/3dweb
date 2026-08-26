/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          950: '#02040a',
          900: '#030712',
          850: '#060b1e',
          800: '#0b112c',
          700: '#151d45',
        },
        cyan: {
          neon: '#00f2fe',
          glow: '#4facfe',
          dim: 'rgba(0, 242, 254, 0.25)',
        },
        violet: {
          neon: '#7928ca',
          glow: '#8b5cf6',
          dim: 'rgba(139, 92, 246, 0.25)',
        },
        magenta: {
          neon: '#ff007a',
          glow: '#f43f5e',
          dim: 'rgba(255, 0, 122, 0.25)',
        },
        amber: {
          neon: '#f59e0b',
          glow: '#fbbf24',
        }
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon-cyan': '0 0 20px rgba(0, 242, 254, 0.35), 0 0 60px rgba(0, 242, 254, 0.1)',
        'neon-magenta': '0 0 20px rgba(255, 0, 122, 0.35), 0 0 60px rgba(255, 0, 122, 0.1)',
        'neon-violet': '0 0 20px rgba(139, 92, 246, 0.35), 0 0 60px rgba(139, 92, 246, 0.1)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(255, 255, 255, 0.1)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 18s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        }
      }
    },
  },
  plugins: [],
}
