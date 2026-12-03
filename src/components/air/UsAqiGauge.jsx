import React from 'react';
import { C, fonts } from '../../styles/tokens';

export function aqiColor(val) {
  if (val <= 50) return C.pulse;
  if (val <= 100) return C.ember;
  if (val <= 150) return C.orange;
  if (val <= 200) return C.coral;
  return C.violet;
}

export function aqiLabel(val) {
  if (val <= 50) return 'Good';
  if (val <= 100) return 'Moderate';
  if (val <= 150) return 'Sensitive';
  if (val <= 200) return 'Unhealthy';
  return 'Hazardous';
}

export default function UsAqiGauge({ aqi }) {
  const cx = 130;
  const cy = 118;
  const r = 82;
  const START_DEG = 135;
  const TOTAL_DEG = 270;
  const toRad = (d) => (d * Math.PI) / 180;

  const arcPath = (startDeg, endDeg, radius) => {
    const s = toRad(startDeg);
    const e = toRad(endDeg);
    const x1 = cx + radius * Math.cos(s);
    const y1 = cy + radius * Math.sin(s);
    const x2 = cx + radius * Math.cos(e);
    const y2 = cy + radius * Math.sin(e);
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${radius} ${radius} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  };

  const fraction = Math.min(Math.max(aqi, 4), 250) / 250;
  const fillDeg = TOTAL_DEG * fraction;
  const bgPath = arcPath(START_DEG, START_DEG + TOTAL_DEG, r);
  const fillPath = arcPath(START_DEG, START_DEG + fillDeg, r);

  const badgeColor = aqiColor(aqi);
  const level = aqiLabel(aqi);

  const ticks = Array.from({ length: 25 }, (_, i) => {
    const deg = START_DEG + (i / 24) * TOTAL_DEG;
    const rad = toRad(deg);
    return {
      x1: cx + (r - 17) * Math.cos(rad),
      y1: cy + (r - 17) * Math.sin(rad),
      x2: cx + (r - 12) * Math.cos(rad),
      y2: cy + (r - 12) * Math.sin(rad),
    };
  });

  const segments = [
    { label: 'Good', range: '0–50', color: C.pulse },
    { label: 'Moderate', range: '51–100', color: C.ember },
    { label: 'Sensitive', range: '101–150', color: C.orange },
    { label: 'Unhealthy', range: '151–200', color: C.coral },
    { label: 'Hazardous', range: '201+', color: C.violet },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', gap: '1.25rem' }}>
      <div style={{ width: '100%', maxWidth: 260, margin: '0 auto' }}>
        <svg viewBox="0 0 260 205" style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
          <defs>
            <filter id="aqiGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {ticks.map((t, i) => (
            <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="rgb(148 163 184 / 0.22)" strokeWidth="1.2" />
          ))}

          <path d={bgPath} fill="none" stroke="rgb(148 163 184 / 0.1)" strokeWidth="14" strokeLinecap="round" />
          <path d={fillPath} fill="none" stroke={badgeColor} strokeWidth="14" strokeLinecap="round" filter="url(#aqiGlow)" />

          <text x={cx} y={cy - 34} textAnchor="middle" fill={C.mist} fontFamily="var(--font-mono)" fontSize="10" letterSpacing="2">
            US AQI
          </text>
          <text x={cx} y={cy + 8} textAnchor="middle" fill={C.frost} fontFamily="var(--font-display)" fontSize="56">
            {aqi}
          </text>

          <rect x={cx - 34} y={cy + 28} width="68" height="22" rx="11" fill={`${badgeColor}20`} stroke={`${badgeColor}55`} strokeWidth="1" />
          <text x={cx} y={cy + 40} textAnchor="middle" dominantBaseline="middle" fill={badgeColor} fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
            {level}
          </text>
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 4 }}>
        {segments.map((seg) => (
          <div key={seg.label}>
            <div style={{ height: 3, borderRadius: 999, background: seg.color, opacity: 0.75, marginBottom: 6 }} />
            <div style={{ fontSize: 10, color: C.mist, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {seg.label}
            </div>
            <div style={{ ...fonts.mono, fontSize: 9, color: 'rgb(148 163 184 / 0.55)' }}>{seg.range}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
