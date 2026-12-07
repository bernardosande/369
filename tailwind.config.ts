import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark:    '#0d0d0d',
          gray:    '#141414',
          card:    '#0a0a0a',
          surface: '#111111',
          border:  '#1e1e1e',
          border2: '#2a2a2a',
          border3: '#333333',
          orange:  '#FF4800',
          'orange-dim': '#c4551f',
          muted:   '#666666',
        },
      },
      fontFamily: {
        display: ['var(--font-tanker)', 'sans-serif'],
        logo:    ['var(--font-oswald)', 'sans-serif'],
        body:    ['var(--font-spline)', 'sans-serif'],
        mono:    ['var(--font-spline-mono)', 'monospace'],
      },
      backgroundImage: {
        'orange-glow':  'radial-gradient(circle at center, rgba(255,72,0,0.12) 0%, transparent 70%)',
        'orange-glow-top': 'radial-gradient(ellipse at 50% 0%, rgba(255,72,0,0.08) 0%, transparent 55%)',
        'grid-pattern': 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      boxShadow: {
        'orange-glow':  '0 0 40px rgba(255,72,0,0.2)',
        'orange-glow-lg': '0 0 80px rgba(255,72,0,0.15)',
        'card':         '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover':   '0 8px 40px rgba(0,0,0,0.6), 0 0 60px rgba(255,72,0,0.08)',
        'inner-glow':   'inset 0 1px 0 rgba(255,255,255,0.05)',
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-orange': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255,72,0,0.4)' },
          '50%':      { boxShadow: '0 0 0 8px rgba(255,72,0,0)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up':       'fade-up 0.6s ease-out forwards',
        'fade-up-delay': 'fade-up 0.6s ease-out 0.15s forwards',
        'fade-up-delay2':'fade-up 0.6s ease-out 0.3s forwards',
        'fade-in':       'fade-in 0.4s ease-out forwards',
        'pulse-orange':  'pulse-orange 2s ease-in-out infinite',
        'shimmer':       'shimmer 2s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
