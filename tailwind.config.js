/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        cyber: {
          black: "#0a0a0a",
          dark: "#111111",
          gray: "#1a1a1a",
          pink: "#ff00ff",
          blue: "#00ffff",
          cyan: "#00ff88",
          magenta: "#ff00aa",
          purple: "#8b5cf6",
        },
      },
      fontFamily: {
        orbitron: ['Orbitron', 'monospace'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'neon-pink': '0 0 5px #ff00ff, 0 0 10px #ff00ff, 0 0 20px #ff00ff',
        'neon-blue': '0 0 5px #00ffff, 0 0 10px #00ffff, 0 0 20px #00ffff',
        'neon-cyan': '0 0 5px #00ff88, 0 0 10px #00ff88, 0 0 20px #00ff88',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pink': 'glow-pink 2s ease-in-out infinite alternate',
        'glow-blue': 'glow-blue 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'scanline': 'scanline 0.5s linear infinite',
      },
      keyframes: {
        'glow-pink': {
          '0%': { textShadow: '0 0 5px #ff00ff' },
          '100%': { textShadow: '0 0 20px #ff00ff, 0 0 30px #ff00ff' },
        },
        'glow-blue': {
          '0%': { textShadow: '0 0 5px #00ffff' },
          '100%': { textShadow: '0 0 20px #00ffff, 0 0 30px #00ffff' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'scanline': {
          '0%': { transform: 'translateY(0%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
  plugins: [],
};
