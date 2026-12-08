import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#7B2638',
          hover: '#631D2C',
          light: '#F6E9EC',
          muted: '#9C4456',
        },
        forest: {
          DEFAULT: '#174C3B',
          hover: '#113A2D',
          light: '#E7F0EC',
          deep: '#0F2E24',
        },
        cream: {
          DEFAULT: '#FFF9F0',
          dark: '#F5EBDC',
          parchment: '#EDE0C8',
        },
        gold: {
          DEFAULT: '#D6AD65',
          hover: '#C1964C',
          light: '#FBF3E4',
        },
        charcoal: {
          DEFAULT: '#252525',
          muted: '#5C5552',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        script: ['var(--font-great-vibes)', 'cursive'],
        lora: ['var(--font-lora)', 'Georgia', 'serif'],
        montserrat: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(37, 37, 37, 0.06), 0 2px 8px -2px rgba(123, 38, 56, 0.04)',
        card: '0 12px 40px -8px rgba(23, 76, 59, 0.14), 0 4px 16px -4px rgba(37, 37, 37, 0.06)',
        gold: '0 6px 24px -4px rgba(214, 173, 101, 0.35)',
      },
      keyframes: {
        snowfall: {
          '0%': { transform: 'translateY(-10vh) translateX(0)', opacity: '0' },
          '15%': { opacity: '0.8' },
          '85%': { opacity: '0.8' },
          '100%': { transform: 'translateY(105vh) translateX(20px)', opacity: '0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(214, 173, 101, 0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgba(214, 173, 101, 0)' },
        },
      },
      animation: {
        snowfall: 'snowfall 12s linear infinite',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
