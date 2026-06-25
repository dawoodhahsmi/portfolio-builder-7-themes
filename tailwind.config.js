/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        navy: { 900: '#060A14', 800: '#080D1A', 700: '#0D1526', 600: '#111B33' },
        cyan: { 400: '#22D3EE', 500: '#06B6D4', 600: '#0891B2' },
        violet: { 400: '#A78BFA', 500: '#8B5CF6', 600: '#7C3AED' },
        neon: { green: '#39FF14', blue: '#00FFFF', pink: '#FF10F0' },
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(rgba(6,182,212,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.05) 1px, transparent 1px)",
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(6,182,212,0.3), transparent)',
      },
      backgroundSize: { 'grid': '50px 50px' },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'gradient': 'gradient 8s ease infinite',
        'typewriter': 'typewriter 2s steps(40) forwards',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-20px)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        gradient: { '0%,100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
      },
      boxShadow: {
        'glow-cyan': '0 0 30px rgba(6,182,212,0.4)',
        'glow-violet': '0 0 30px rgba(139,92,246,0.4)',
        'glow-sm': '0 0 15px rgba(6,182,212,0.2)',
        'glass': '0 8px 32px rgba(0,0,0,0.4)',
        'premium': '0 25px 50px -12px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05)',
      },
      backdropBlur: { xs: '2px' },
    },
  },
  plugins: [],
}
