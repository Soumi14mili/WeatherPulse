import React from 'react';
import { C, fonts } from '../../styles/tokens';

const STATS = [
  { number: '40', suffix: 'k+', label: 'Weather stations' },
  { number: '98.2', suffix: '%', label: 'Next-hour accuracy' },
  { number: '60', suffix: 's', label: 'Refresh interval' },
  { number: '2.4', suffix: 'M', label: 'Daily active users' },
];

export default function NetworkStatsBanner() {
  return (
    <div
      className="glass wp-grid-4"
      style={{
        borderRadius: '1.5rem',
        padding: '2.75rem 2rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 35% 90% at 85% 20%, rgb(94 234 212 / 0.08), transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      {STATS.map((s) => (
        <div key={s.label} style={{ position: 'relative' }}>
          <div style={{ ...fonts.serif, fontSize: 'clamp(2.25rem, 4vw, 3.25rem)', lineHeight: 1 }}>
            <span style={{ color: C.frost }}>{s.number}</span>
            <span style={{ color: C.pulse }}>{s.suffix}</span>
          </div>
          <div style={{ fontSize: '0.8125rem', color: C.mist, marginTop: '0.55rem' }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}
