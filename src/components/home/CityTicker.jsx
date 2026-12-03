import React from 'react';
import { C, fonts } from '../../styles/tokens';

const CITIES_TICKER = [
  { label: 'Tokyo', temp: '14°', desc: 'Clear' },
  { label: 'London', temp: '8°', desc: 'Drizzle' },
  { label: 'New York', temp: '6°', desc: 'Windy' },
  { label: 'Sydney', temp: '27°', desc: 'Sunny' },
  { label: 'Lagos', temp: '31°', desc: 'Humid' },
  { label: 'Reykjavík', temp: '-2°', desc: 'Snow' },
  { label: 'Mumbai', temp: '30°', desc: 'Haze' },
  { label: 'Paris', temp: '9°', desc: 'Cloudy' },
  { label: 'Dubai', temp: '29°', desc: 'Clear' },
  { label: 'São Paulo', temp: '24°', desc: 'Storms' },
];

export default function CityTicker() {
  const items = [...CITIES_TICKER, ...CITIES_TICKER];
  return (
    <div
      style={{
        overflow: 'hidden',
        width: '100%',
        borderTop: `1px solid ${C.line}`,
        borderBottom: `1px solid ${C.line}`,
        padding: '0.85rem 0',
        background: 'rgb(255 255 255 / 0.015)',
      }}
    >
      <div className="anim-marquee" style={{ gap: '2.5rem' }}>
        {items.map((city, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', whiteSpace: 'nowrap' }}>
            <span style={{ ...fonts.mono, fontSize: '0.75rem', color: C.mist }}>{city.label}</span>
            <span style={{ ...fonts.mono, fontSize: '0.75rem', color: C.frost, fontWeight: 600 }}>{city.temp}</span>
            <span style={{ ...fonts.mono, fontSize: '0.75rem', color: 'rgb(148 163 184 / 0.65)' }}>{city.desc}</span>
            <span style={{ ...fonts.mono, fontSize: '0.75rem', color: 'rgb(148 163 184 / 0.25)', marginLeft: '1.25rem' }}>
              /
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
