import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#12372A',
        deep: '#0B241A',
        tea: '#3A5A40',
        gold: { DEFAULT: '#D4A856', dark: '#B98D3C' },
        sand: '#F4EDE1',
        cream: '#FFFDF8',
        charcoal: '#232323',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' },
        },
        scrollHint: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.6' },
          '50%': { transform: 'translateY(6px)', opacity: '1' },
        },
      },
      animation: {
        kenburns: 'kenburns 14s ease-out forwards',
        'scroll-hint': 'scrollHint 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
