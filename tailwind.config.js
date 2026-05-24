/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'db-black':   '#030712',
        'db-surface': '#0D1117',
        'db-card':    '#111827',
        'db-cyan':    '#00F0FF',
        'db-violet':  '#7C3AED',
        'db-emerald': '#10B981',
        'db-amber':   '#F59E0B',
      },
      fontFamily: {
        syne: ['sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
        sans: ['sans-serif'],
      },
      keyframes: {
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        float:   { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-12px)' } },
        ticker:  { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        'ticker-rev': { '0%': { transform: 'translateX(-50%)' }, '100%': { transform: 'translateX(0)' } },
        'glow-pulse': { '0%,100%': { opacity: '0.4' }, '50%': { opacity: '1' } },
        'border-flow': { '0%,100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
        'spin-slow': { '0%': { transform: 'rotate(0deg)' }, '100%': { transform: 'rotate(360deg)' } },
      },
      animation: {
        shimmer:      'shimmer 3s linear infinite',
        float:        'float 4s ease-in-out infinite',
        ticker:       'ticker 28s linear infinite',
        'ticker-rev': 'ticker-rev 32s linear infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'border-flow':'border-flow 4s ease infinite',
        'spin-slow':  'spin-slow 8s linear infinite',
      },
    },
  },
  plugins: [],
}
