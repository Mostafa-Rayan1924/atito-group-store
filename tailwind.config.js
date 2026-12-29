/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg)',
        elevated: 'var(--bg-elev)',
        ink: 'var(--text)',
        muted: 'var(--muted)',
        line: 'var(--border)',
        brand: {
          DEFAULT: 'var(--brand)',
          bright: 'var(--brand-bright)',
          deep: 'var(--brand-deep)',
        },
        accent: 'var(--accent)',
        surface: 'var(--surface)',
      },
      fontFamily: {
        sans: ['Cairo', 'Tajawal', 'system-ui', 'sans-serif'],
        display: ['Cairo', 'system-ui', 'sans-serif'],
        latin: ['"Space Grotesk"', 'Cairo', 'sans-serif'],
      },
      borderRadius: { xl2: '1.25rem', xl3: '1.75rem' },
      boxShadow: {
        glow: '0 0 0 1px var(--border), 0 18px 60px -24px var(--glow)',
        card: '0 24px 60px -32px rgba(2, 10, 24, .55)',
      },
      keyframes: {
        'pulse-line': {
          '0%': { strokeDashoffset: '240' },
          '100%': { strokeDashoffset: '0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(-200%)' },
        },
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
        spark: {
          '0%,100%': { opacity: '0.2' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.2s linear infinite',
        'spin-slow': 'spin-slow 18s linear infinite',
        spark: 'spark 2.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
