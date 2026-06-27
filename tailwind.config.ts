import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './lib/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      animation: {
        'ticker-left': 'ticker-left 28s linear infinite',
        'ticker-right': 'ticker-right 32s linear infinite',
        float: 'float 5s ease-in-out infinite'
      },
      boxShadow: {
        glow: '0 0 60px rgba(70, 255, 133, 0.22)'
      },
      keyframes: {
        'ticker-left': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        'ticker-right': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' }
        }
      }
    }
  },
  plugins: []
};

export default config;
