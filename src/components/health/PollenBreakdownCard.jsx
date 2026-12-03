import React from 'react';
import { Flower2 } from 'lucide-react';
import { C, glassCard, fonts } from '../../styles/tokens';

function PollenBar({ label, sub, value, color }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.45rem' }}>
        <div style={{ fontSize: 13 }}>
          <span style={{ color: C.frost, fontWeight: 500 }}>{label}</span>
          <span style={{ color: C.mist }}> · {sub}</span>
        </div>
        <span style={{ ...fonts.mono, fontSize: 12, fontWeight: 600, color }}>{value}</span>
      </div>
      <div style={{ height: 5, borderRadius: 999, background: 'rgb(255 255 255 / 0.06)', overflow: 'hidden' }}>
        <div style={{ width: `${value}%`, height: '100%', borderRadius: 999, background: color, transition: 'width 0.8s ease' }} />
      </div>
    </div>
  );
}

export default function PollenBreakdownCard() {
  return (
    <div style={{ ...glassCard, padding: '1.5rem 1.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.35rem' }}>
        <div>
          <div style={{ ...fonts.mono, fontSize: 10, letterSpacing: '0.16em', color: C.mist, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
            POLLEN COUNT
          </div>
          <h2 style={{ ...fonts.serif, fontSize: '1.55rem', fontWeight: 400, color: C.frost, margin: 0 }}>
            Tree pollen running high
          </h2>
        </div>
        <Flower2 size={18} style={{ color: C.pulse }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
        <PollenBar label="Tree" sub="Oak, cypress" value={72} color={C.pulse} />
        <PollenBar label="Grass" sub="Ryegrass" value={38} color={C.ember} />
        <PollenBar label="Weed" sub="Ragweed" value={14} color={C.violet} />
        <PollenBar label="Mold" sub="Alternaria" value={46} color={C.sky} />
      </div>
    </div>
  );
}
