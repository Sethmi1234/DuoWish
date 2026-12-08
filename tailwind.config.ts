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
        ornamentDrop: {
          '0%': { transform: 'translateY(-110%)', opacity: '0' },
          '55%': { transform: 'translateY(8%)', opacity: '1' },
          '75%': { transform: 'translateY(-3%)' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        ornamentSwing: {
          '0%, 100%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)', filter: 'blur(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },
        wordRise: {
          '0%': { opacity: '0', transform: 'translateY(0.6em) rotateX(-70deg)', filter: 'blur(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0) rotateX(0)', filter: 'blur(0)' },
        },
        shimmerText: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        heartRise: {
          '0%': { transform: 'translate3d(0, 0, 0) scale(0.6) rotate(-8deg)', opacity: '0' },
          '15%': { opacity: '0.9' },
          '50%': { transform: 'translate3d(14px, -45vh, 0) scale(1) rotate(8deg)' },
          '85%': { opacity: '0.7' },
          '100%': { transform: 'translate3d(-12px, -95vh, 0) scale(1.1) rotate(-6deg)', opacity: '0' },
        },
        bulbGlow: {
          '0%, 100%': { opacity: '0.45', filter: 'brightness(0.85)' },
          '50%': { opacity: '1', filter: 'brightness(1.35)' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '15%': { transform: 'scale(1.18)' },
          '30%': { transform: 'scale(0.96)' },
          '45%': { transform: 'scale(1.1)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0.3) rotate(0deg)' },
          '50%': { opacity: '1', transform: 'scale(1) rotate(90deg)' },
        },
        envelopeFloat: {
          '0%, 100%': { transform: 'translateY(0) rotate(-1.2deg)' },
          '50%': { transform: 'translateY(-14px) rotate(1.2deg)' },
        },
        drawLine: {
          '0%': { strokeDashoffset: '600' },
          '100%': { strokeDashoffset: '0' },
        },
        softSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'snow-drift': 'snowDrift 13s linear infinite',
        'snow-drift-left': 'snowDriftLeft 16s linear infinite',
        twinkle: 'twinkle 3.2s ease-in-out infinite',
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2.4s ease-in-out infinite',
        'ornament-drop': 'ornamentDrop 1.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        'ornament-swing': 'ornamentSwing 4.2s ease-in-out infinite',
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'word-rise': 'wordRise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'shimmer-text': 'shimmerText 4.5s linear infinite',
        'heart-rise': 'heartRise 11s ease-in infinite',
        'bulb-glow': 'bulbGlow 1.8s ease-in-out infinite',
        heartbeat: 'heartbeat 1.6s ease-in-out infinite',
        marquee: 'marquee 42s linear infinite',
        sparkle: 'sparkle 2.6s ease-in-out infinite',
        'envelope-float': 'envelopeFloat 7s ease-in-out infinite',
        'draw-line': 'drawLine 2.2s ease-out both',
        'soft-spin': 'softSpin 18s linear infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
