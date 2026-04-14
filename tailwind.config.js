/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ai: {
          'bg-base':     'var(--ai-bg-base)',
          'bg-surface':  'var(--ai-bg-surface)',
          'bg-elevated': 'var(--ai-bg-elevated)',
          'fg-default':  'var(--ai-fg-default)',
          'fg-muted':    'var(--ai-fg-muted)',
          'fg-subtle':   'var(--ai-fg-subtle)',
          'accent':      'var(--ai-accent)',
          'accent-hover':'var(--ai-accent-hover)',
          'border':      'var(--ai-border)',
          'border-focus':'var(--ai-border-focus)',
          'success':     'var(--ai-success)',
          'warning':     'var(--ai-warning)',
          'error':       'var(--ai-error)',
          'info':        'var(--ai-info)',
        },
      },
    },
  },
  plugins: [],
}
