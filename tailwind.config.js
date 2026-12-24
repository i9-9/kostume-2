// Los valores salen de app/tokens.css, que genera el repo kostume-tn (scripts/tokens.py)
const token = (name) => `rgb(var(--k-${name}) / <alpha-value>)`

module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontSize: {
        extraxs: ['var(--k-text-nav)', '11.5px'],
        legal: 'var(--k-text-legal)',
        micro: 'var(--k-text-micro)',
        nav: 'var(--k-text-nav)',
      },
      maxHeight: {
        '0': '0',
        'screen': '100vh',
      },
      transitionProperty: {
        'max-height': 'max-height'
      },
      fontFamily: {
        sans: 'var(--k-font)'
      },
      colors: {
        ink: token('ink'),
        paper: token('paper'),
        surface: token('surface'),
        line: token('line'),
        muted: token('muted'),
        'disabled-bg': token('disabled-bg'),
        'disabled-fg': token('disabled-fg'),
      }
    }
  },
  variants: {
    extend: {
      maxHeight: ['responsive', 'hover', 'focus'],
    }
  },
  plugins: [],
}
