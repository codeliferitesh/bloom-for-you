/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
      },
      animation: {
        'bloom': 'bloom 1.5s ease-out forwards',
        'petal-float': 'petalFloat 8s ease-in-out infinite',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        bloom: {
          '0%': { transform: 'scale(0) rotate(-10deg)', opacity: '0' },
          '60%': { transform: 'scale(1.1) rotate(3deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        petalFloat: {
          '0%': { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: '0.8' },
          '33%': { transform: 'translateY(-30px) translateX(15px) rotate(120deg)' },
          '66%': { transform: 'translateY(-15px) translateX(-10px) rotate(240deg)' },
          '100%': { transform: 'translateY(0) translateX(0) rotate(360deg)', opacity: '0.8' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(251,191,114,0.3), 0 0 60px rgba(251,191,114,0.1)' },
          '50%': { boxShadow: '0 0 40px rgba(251,191,114,0.6), 0 0 100px rgba(251,191,114,0.2)' },
        },
      },
    },
  },
  plugins: [],
}
