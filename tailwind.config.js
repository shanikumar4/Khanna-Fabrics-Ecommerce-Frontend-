/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream:      { DEFAULT: '#FDFAF6', dark: '#F5EFE7' },
        terracotta: { DEFAULT: '#8B4513', light: '#A05020', dark: '#6B3410' },
        gold:       { DEFAULT: '#C4922A', light: '#D4A840', dark: '#A07820' },
        bark: {
          DEFAULT: '#1A1208',
          medium:   '#6B5744',
          light:    '#A89080',
        },
        border:     { DEFAULT: '#E8DECE' },
        success:    '#4A7C59',
        danger:     '#C0392B',
        surface:    '#1A1510',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'system-ui', 'sans-serif'],
        accent:  ['"Cinzel"', 'serif'],
      },
      fontSize: {
        'hero':    ['clamp(3rem,8vw,8rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display': ['clamp(2rem,5vw,4.5rem)', { lineHeight: '1.1',  letterSpacing: '-0.01em' }],
        'heading': ['clamp(1.5rem,3vw,2.5rem)', { lineHeight: '1.2' }],
      },
      spacing: {
        'section': '7rem',
        'section-sm': '5rem',
      },
      animation: {
        shimmer:  'shimmer 1.8s infinite linear',
        'fade-in': 'fadeIn 0.45s ease forwards',
        'slide-up': 'slideUp 0.45s ease forwards',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-400% 0' },
          '100%': { backgroundPosition: '400% 0' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(24px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
      },
      aspectRatio: {
        'portrait': '4 / 5',
      },
      boxShadow: {
        'card': '0 2px 16px -4px rgba(26,18,8,0.10)',
        'card-hover': '0 8px 32px -8px rgba(26,18,8,0.18)',
        'nav': '0 1px 16px -4px rgba(26,18,8,0.08)',
      },
      backdropBlur: {
        xs: '4px',
      },
    },
  },
  plugins: [],
};
