import React from 'react';
import { C, glassCard, fonts } from '../../styles/tokens';

export default function NearbyStationsCard({ stations = [] }) {
  return (
    <div style={{ ...glassCard, padding: '1.5rem 1.75rem' }}>
      <div style={{ ...fonts.mono, fontSize: 10, letterSpacing: '0.16em', color: C.mist, textTransform: 'uppercase', marginBottom: '1.25rem' }}>
        NEARBY STATIONS
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {stations.map((s, i) => (
          <div
            key={s.name}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.85rem 0',
              borderBottom: i < stations.length - 1 ? '1px solid rgb(148 163 184 / 0.08)' : 'none',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: s.color,
                  boxShadow: `0 0 8px ${s.color}`,
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 13.5, color: C.frost, fontWeight: 500 }}>{s.name}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: 12, color: C.mist }}>{s.label}</span>
              <span style={{ ...fonts.mono, fontSize: 13, fontWeight: 600, color: s.color, minWidth: 24, textAlign: 'right' }}>
                {s.val}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
