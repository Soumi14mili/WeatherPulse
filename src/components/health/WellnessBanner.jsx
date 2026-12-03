import React from 'react';
import { HeartPulse, Droplets, Sun } from 'lucide-react';
import { C, glassCard, fonts } from '../../styles/tokens';
import WellnessRing from './WellnessRing';

export default function WellnessBanner({ wellnessScore, heroHeadline, heroAdvisory, hydration, safeSun }) {
  return (
    <section
      className="wp-grid-health-hero"
      style={{
        ...glassCard,
        borderRadius: '1.25rem',
        padding: '2rem',
        marginBottom: '1.5rem',
        background: 'linear-gradient(115deg, rgba(94,234,212,0.04) 0%, rgba(255,255,255,0.025) 45%, rgba(251,113,133,0.065) 100%)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <WellnessRing size={132} strokeWidth={9} pct={wellnessScore / 10} color={C.pulse}>
          <span style={{ ...fonts.serif, fontSize: '2.35rem', color: C.frost, lineHeight: 1 }}>
            {wellnessScore.toFixed(1)}
          </span>
          <span style={{ ...fonts.mono, fontSize: 10, color: C.mist, marginTop: 4 }}>/ 10</span>
        </WellnessRing>
      </div>

      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.5rem' }}>
          <HeartPulse size={15} style={{ color: C.coral }} />
          <span style={{ fontSize: 12.5, fontWeight: 500, color: C.coral }}>Outdoor wellness score</span>
        </div>
        <h2 style={{ ...fonts.serif, fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: 400, color: C.frost, margin: '0 0 0.55rem' }}>
          {heroHeadline}
        </h2>
        <p style={{ fontSize: 13.5, color: C.mist, lineHeight: 1.6, margin: 0, maxWidth: 620 }}>
          {heroAdvisory}
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', minWidth: 120 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5, color: C.mist, marginBottom: 4 }}>
            <Droplets size={12} style={{ color: C.sky }} />
            <span>Hydration</span>
          </div>
          <div style={{ ...fonts.sans, fontSize: 18, fontWeight: 600, color: C.frost }}>{hydration} L</div>
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5, color: C.mist, marginBottom: 4 }}>
            <Sun size={12} style={{ color: C.ember }} />
            <span>Safe sun</span>
          </div>
          <div style={{ ...fonts.sans, fontSize: 18, fontWeight: 600, color: C.frost }}>{safeSun}</div>
        </div>
      </div>
    </section>
  );
}
