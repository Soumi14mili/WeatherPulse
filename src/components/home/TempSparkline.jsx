import React from 'react';
import { C } from '../../styles/tokens';

export default function TempSparkline({ hourlyTemps = [] }) {
  const W = 380;
  const H = 64;
  const values =
    hourlyTemps.length >= 6
      ? hourlyTemps.slice(0, 12)
      : [17, 18, 19, 20, 20, 19, 18, 17, 16, 15, 14, 13];

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * W;
    const y = H - 14 - ((v - min) / range) * (H - 26);
    return { x, y };
  });

  let linePath = `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const cx = ((prev.x + curr.x) / 2).toFixed(1);
    linePath += ` Q ${prev.x.toFixed(1)},${prev.y.toFixed(1)} ${cx},${((prev.y + curr.y) / 2).toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  linePath += ` L ${last.x.toFixed(1)},${last.y.toFixed(1)}`;
  const areaPath = `${linePath} L ${W},${H} L 0,${H} Z`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      style={{ width: '100%', height: 64, display: 'block', margin: '1.1rem 0 0.75rem' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="heroSparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={C.pulse} stopOpacity="0.22" />
          <stop offset="100%" stopColor={C.pulse} stopOpacity="0" />
        </linearGradient>
        <filter id="heroSparkGlow" x="-10%" y="-20%" width="120%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {[0.125, 0.375, 0.625, 0.875].map((r, i) => (
        <line key={i} x1={W * r} y1={8} x2={W * r} y2={H} stroke="rgb(148 163 184 / 0.08)" strokeWidth="1" />
      ))}
      <path d={areaPath} fill="url(#heroSparkFill)" />
      <path
        d={linePath}
        fill="none"
        stroke={C.pulse}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#heroSparkGlow)"
      />
    </svg>
  );
}
