/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bg: {
          primary: '#0a0a0f',
          secondary: '#0f0f1a',
          card: 'rgba(255,255,255,0.04)',
        },
        accent: {
          purple: '#8b5cf6',
          blue: '#3b82f6',
          pink: '#ec4899',
        },
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)',
        'gradient-text': 'linear-gradient(135deg, #a78bfa 0%, #60a5fa 60%, #818cf8 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite reverse',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'blink': 'blink 1s step-end infinite',
        'spin-slow': 'spin 20s linear infinite',
        'fade-in-up': 'fadeInUp 0.6s ease both',
        'slide-in-right': 'slideInRight 0.7s ease both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '50%': { transform: 'translate(20px,-20px) scale(1.04)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          from: { opacity: '0', transform: 'translateX(40px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
  // Safelist ensures dynamically-constructed class strings in data.js / colorMap objects
  // are not purged from the production build.
  safelist: [
    'bg-purple-500/10', 'bg-purple-500/12', 'bg-purple-500/15',
    'border-purple-500/20', 'border-purple-500/25', 'border-purple-500/30',
    'text-purple-300', 'text-purple-400',
    'bg-blue-500/10', 'bg-blue-500/12',
    'border-blue-500/20', 'border-blue-500/25',
    'text-blue-300', 'text-blue-400',
    'bg-yellow-500/10',
    'border-yellow-500/25',
    'text-yellow-400',
    'bg-white/5', 'border-white/10',
    'text-slate-500', 'border-dashed',
  ],
}
