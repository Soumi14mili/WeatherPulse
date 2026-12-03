import React from 'react';
import { C, glassCard, fonts } from '../../styles/tokens';

function YearPillBar({ label, value, total, gradient }) {
  const pct = Math.min(100, Math.max(2, (value / total) * 100));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '112px 1fr 44px', alignItems: 'center', gap: '0.85rem' }}>
      <span style={{ fontSize: 12.5, color: C.mist, whiteSpace: 'nowrap' }}>{label}</span>
      <div style={{ height: 18, borderRadius: 9999, background: 'rgb(255 255 255 / 0.045)', overflow: 'hidden', padding: 2 }}>
        <div style={{ height: '100%', width: `${pct}%`, borderRadius: 9999, background: gradient, transition: 'width 0.8s ease' }} />
      </div>
      <span style={{ ...fonts.mono, fontSize: 13, color: C.frost, textAlign: 'right' }}>{value}</span>
    </div>
  );
}

export default function YearInNumbersCard() {
  return (
    <div style={{ ...glassCard, padding: '1.5rem 1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ ...fonts.mono, fontSize: 10, color: C.mist, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '1.35rem' }}>
        YEAR IN NUMBERS
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', flex: 1, justifyContent: 'center' }}>
        <YearPillBar label="Sunny days" value={214} total={365} gradient={`linear-gradient(90deg, rgba(251,191,36,0.35), ${C.ember})`} />
        <YearPillBar label="Rainy days" value={63} total={365} gradient={`linear-gradient(90deg, rgba(124,196,255,0.35), ${C.sky})`} />
        <YearPillBar label="Foggy mornings" value={88} total={365} gradient="linear-gradient(90deg, rgba(148,163,184,0.28), #cbd5e1)" />
        <YearPillBar label="Good-air days" value={301} total={365} gradient={`linear-gradient(90deg, rgba(94,234,212,0.35), ${C.pulse})`} />
        <YearPillBar label="Storm alerts" value={7} total={120} gradient={`linear-gradient(90deg, rgba(167,139,250,0.4), ${C.violet})`} />
      </div>
    </div>
  );
}
