import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        editor: 'var(--bg-editor)',
        sidebar: 'var(--bg-sidebar)',
        panel: 'var(--bg-panel)',
        titlebar: 'var(--bg-titlebar)',
        border: 'var(--border)',
        dim: 'var(--text-dim)',
        main: 'var(--text-main)',
        muted: 'var(--text-muted)',
        accentBlue: 'var(--accent-blue)',
        accentGreen: 'var(--accent-green)',
        accentYellow: 'var(--accent-yellow)',
        accentRed: 'var(--accent-red)',
        accentPurple: 'var(--accent-purple)',
        accentPink: 'var(--accent-pink)',
        onAccent: 'var(--on-accent)',
      },
      keyframes: {
        blink: { '50%': { opacity: '0' } },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        blink: 'blink 1s steps(1) infinite',
        fadeUp: 'fadeUp .6s ease both',
      },
    },
  },
  plugins: [],
} satisfies Config;
