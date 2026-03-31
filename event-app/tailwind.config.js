/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        head: ['"Cabinet Grotesk"', 'sans-serif'],
        body: ['"Instrument Sans"', 'sans-serif'],
      },
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-2': 'var(--surface-2)',
        gold: 'var(--gold)',
        'gold-dim': 'var(--gold-dim)',
        green: 'var(--green)',
        'green-dim': 'var(--green-dim)',
        red: 'var(--red)',
        'red-dim': 'var(--red-dim)',
        purple: 'var(--purple)',
        'purple-dim': 'var(--purple-dim)',
        text: 'var(--text)',
        'text-muted': 'var(--text-muted)',
        'text-dim': 'var(--text-dim)',
        border: 'var(--border)',
        'border-hover': 'var(--border-hover)',
      },
      borderColor: {
        DEFAULT: 'var(--border)',
        hover: 'var(--border-hover)',
        gold: 'var(--gold-border)',
      },
    },
  },
  plugins: [],
}
