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
          DEFAULT: '#B91C2B',
          hover: '#981320',
          light: '#F6E8DF',
          muted: '#A63A43',
          deep: '#5B0A13',
          velvet: '#3E060C',
        },
        forest: {
          DEFAULT: '#1D543F',
          hover: '#153F2F',
          light: '#E7EFEA',
          deep: '#0F2E22',
        },
        evergreen: {
          DEFAULT: '#1D543F',
        },
        cream: {
          DEFAULT: '#FBF7F0',
          dark: '#F3EAD8',
          parchment: '#E8DAC0',
        },
        gold: {
          DEFAULT: '#D9A657',
          hover: '#C49040',
          light: '#FBF3E2',
        },
        charcoal: {
          DEFAULT: '#261812',
          muted: '#6D544A',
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
        sans: ['var(--font-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-cormorant)', 'var(--font-playfair)', 'Georgia', 'serif'],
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
        soft: '0 6px 24px -4px rgba(91, 10, 19, 0.08), 0 2px 8px -2px rgba(38, 24, 18, 0.05)',
        card: '0 18px 46px -10px rgba(62, 6, 12, 0.24), 0 6px 16px -4px rgba(38, 24, 18, 0.08)',
        gold: '0 8px 24px -4px rgba(217, 166, 87, 0.45)',
        ruby: '0 10px 26px -6px rgba(185, 28, 43, 0.45)',
      },
      keyframes: {
        snowDrift: {
          '0%': { transform: 'translate3d(0, -8vh, 0) rotate(0deg)', opacity: '0' },
          '12%': { opacity: '0.9' },
          '85%': { opacity: '0.9' },
          '100%': { transform: 'translate3d(28px, 106vh, 0) rotate(180deg)', opacity: '0' },
        },
        snowDriftLeft: {
          '0%': { transform: 'translate3d(0, -8vh, 0) rotate(0deg)', opacity: '0' },
          '15%': { opacity: '0.8' },
          '85%': { opacity: '0.8' },
          '100%': { transform: 'translate3d(-26px, 106vh, 0) rotate(-160deg)', opacity: '0' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(217, 166, 87, 0.5)' },
          '50%': { boxShadow: '0 0 0 14px rgba(217, 166, 87, 0)' },
        },
      },
      animation: {
        'snow-drift': 'snowDrift 13s linear infinite',
        'snow-drift-left': 'snowDriftLeft 16s linear infinite',
        twinkle: 'twinkle 3.2s ease-in-out infinite',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
