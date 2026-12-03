import React from 'react';
import { C, glassCard, fonts } from '../../styles/tokens';
import WellnessRing from './WellnessRing';

export default function ConditionRiskCard({ icon: Icon, iconColor, title, risk, riskColor, score, reason }) {
  return (
    <div style={{ ...glassCard, padding: '1.35rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 9999,
            background: `${iconColor}14`,
            border: `1px solid ${iconColor}2d`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon size={17} style={{ color: iconColor }} />
        </div>

        <WellnessRing size={54} strokeWidth={4} pct={score / 10} color={iconColor}>
          <span style={{ ...fonts.serif, fontSize: '1.15rem', color: C.frost, lineHeight: 1 }}>
            {score.toFixed(1)}
          </span>
        </WellnessRing>
      </div>

      <div>
        <h3 style={{ ...fonts.serif, fontSize: '1.45rem', fontWeight: 400, color: C.frost, margin: '0 0 0.25rem' }}>
          {title}
        </h3>
        <div style={{ fontSize: 12, fontWeight: 600, color: riskColor, marginBottom: '0.55rem' }}>{risk}</div>
        <p style={{ fontSize: 12.5, color: C.mist, lineHeight: 1.55, margin: 0 }}>{reason}</p>
      </div>
    </div>
  );
}
