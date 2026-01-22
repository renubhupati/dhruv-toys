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
        pastel: {
          pink: '#FFB6C1',
          blue: '#87CEEB',
          green: '#98FB98',
          yellow: '#FFFACD',
          purple: '#DDA0DD',
          orange: '#FFDAB9',
          coral: '#FFB4A2',
          mint: '#B2F2BB',
          cream: '#FFF8E7',
          lavender: '#E6E6FA',
        }
      },
      animation: {
        'bounce-gentle': 'bounceGentle 0.5s ease-in-out',
        'pulse-slow': 'pulseSlow 2s ease-in-out infinite',
        'wiggle': 'wiggle 0.5s ease-in-out',
        'pop': 'pop 0.3s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSlow: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.9' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-5deg)' },
          '75%': { transform: 'rotate(5deg)' },
        },
        pop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.15)' },
          '100%': { transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      fontSize: {
        'emoji-lg': '4rem',
        'emoji-xl': '5rem',
        'emoji-2xl': '6rem',
      },
    },
  },
  plugins: [],
}

export default config
