// Editorial dark glass design tokens shared across all WeatherPulse views

export const C = {
  bg: '#060a13',
  ink: '#060a13',
  ink2: '#0b1220',
  pulse: '#5eead4',
  sky: '#7cc4ff',
  ember: '#fbbf24',
  orange: '#f97316',
  coral: '#fb7185',
  violet: '#a78bfa',
  frost: '#e6edf7',
  mist: '#94a3b8',
  line: 'rgb(148 163 184 / 0.12)',
};

export const glassCard = {
  background: 'linear-gradient(180deg, rgb(255 255 255 / 0.045), rgb(255 255 255 / 0.015))',
  border: `1px solid ${C.line}`,
  backdropFilter: 'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',
  borderRadius: '1.15rem',
};

export const fonts = {
  mono: { fontFamily: 'var(--font-mono)' },
  serif: { fontFamily: 'var(--font-display)' },
  sans: { fontFamily: 'var(--font-sans)' },
};
