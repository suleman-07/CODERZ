import type { Config } from 'tailwindcss'

/**
 * Design tokens copied from src/index.css.
 * Values are exact; do not round to nearby Tailwind defaults.
 */
const config = {
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#6d4bf0',
          dark: '#5a38db',
        },
        navy: '#0e1b3d',
        ink: 'var(--ink)',
        body: 'var(--body)',
        muted: 'var(--muted)',
        faint: 'var(--faint)',
        line: 'var(--line)',
        canvas: 'var(--bg)',
        soft: 'var(--bg-soft)',
        pink: '#e64bb4',
        lavender: 'var(--lavender)',
        'lavender-glow': 'var(--lavender-glow)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        10: ['10px', { lineHeight: '1.4' }],
        11: ['11px', { lineHeight: '1.4' }],
        12.5: ['12.5px', { lineHeight: '1.5' }],
        13: ['13px', { lineHeight: '1.5' }],
        13.5: ['13.5px', { lineHeight: '1.55' }],
        14.5: ['14.5px', { lineHeight: '1.45' }],
        15: ['15px', { lineHeight: '1.5' }],
        15.5: ['15.5px', { lineHeight: '1.45' }],
      },
      fontWeight: {
        650: '650',
      },
      spacing: {
        'section-y': '56px',
      },
      maxWidth: {
        container: '1080px',
        'container-wide': '1176px',
      },
      borderRadius: {
        brand: '12px',
      },
      backgroundImage: {
        'brand-grad':
          'linear-gradient(90deg, #6d4bf0 0%, #e64bb4 60%, #ff5fa8 100%)',
        'cta-grad':
          'linear-gradient(120deg, #6d4bf0 0%, #b44bd9 55%, #e64bb4 100%)',
        'mission-grad': 'linear-gradient(90deg, #7c3aed 0%, #ec4899 100%)',
        'page-grid':
          'linear-gradient(rgba(16, 24, 40, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 24, 40, 0.035) 1px, transparent 1px)',
        'mission-grid':
          'linear-gradient(rgba(16, 24, 40, 0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 24, 40, 0.028) 1px, transparent 1px)',
        'app-shell':
          'radial-gradient(1000px 420px at 70% -10%, rgba(109, 75, 240, 0.1), transparent 60%), radial-gradient(700px 360px at 10% 0%, rgba(230, 75, 180, 0.06), transparent 55%), var(--bg-soft)',
      },
      backgroundSize: {
        'page-grid': '72px 72px',
        'mission-grid': '48px 48px',
      },
      boxShadow: {
        card: '0 10px 36px rgba(16, 24, 40, 0.06)',
        'card-hover': '0 16px 44px rgba(16, 24, 40, 0.09)',
        mega: '0 24px 56px -20px rgba(16, 24, 40, 0.22), 0 8px 20px -8px rgba(16, 24, 40, 0.08)',
        preview: '0 24px 60px rgba(16, 24, 40, 0.12)',
        brand: '0 6px 14px rgba(109, 75, 240, 0.22)',
      },
      screens: {
        'max-1100': { max: '1100px' },
        'max-960': { max: '960px' },
        'max-900': { max: '900px' },
        'max-820': { max: '820px' },
        'max-640': { max: '640px' },
        'max-560': { max: '560px' },
        'max-380': { max: '380px' },
      },
      keyframes: {
        'mission-blob-float': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(12px, -8px) scale(1.04)' },
        },
        'mission-pillar-in': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'compare-in': {
          from: { opacity: '0', transform: 'translateY(14px) scale(0.96)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'compare-badge-in': {
          from: { opacity: '0', transform: 'translate(-50%, 10px) scale(0.94)' },
          to: { opacity: '1', transform: 'translate(-50%, 0) scale(1)' },
        },
        'compare-chips-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'mission-blob': 'mission-blob-float 10s ease-in-out infinite',
        'mission-pillar': 'mission-pillar-in 0.45s ease both',
        'compare-in': 'compare-in 0.55s ease-out both',
        'compare-in-2': 'compare-in 0.55s ease-out 0.1s both',
        'compare-in-3': 'compare-in 0.55s ease-out 0.2s both',
        'compare-in-4': 'compare-in 0.55s ease-out 0.3s both',
        'compare-badge-in': 'compare-badge-in 0.5s ease-out 0.25s both',
        'compare-chips-in': 'compare-chips-in 0.45s ease-out 0.4s both',
      },
    },
  },
} satisfies Config

export default config
