/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'canyon-night': '#1A1714',
        'terracotta': '#B85C38',
        'mesa-gold': '#9E7A52',
        'sandstone': '#D4C4B0',
        'desert-cream': '#F0E8DC',
        'deep-stone': '#3A3330',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['clamp(2.25rem, 5vw, 3rem)', { lineHeight: '1.05' }],
        'heading': ['1.5rem', { lineHeight: '1.2' }],
        'body': ['0.9375rem', { lineHeight: '1.75' }],
        'eyebrow': ['0.6875rem', { lineHeight: '1.4', letterSpacing: '0.18em' }],
      },
      transitionDuration: {
        '450': '450ms',
        '500': '500ms',
        '600': '600ms',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
    },
  },
  plugins: [],
};
