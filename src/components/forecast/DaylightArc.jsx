import React from 'react';
import { Sunrise, Sunset } from 'lucide-react';
import { C, fonts } from '../../styles/tokens';
import { formatHour24 } from '../../utils/formatters';

export default function DaylightArc({ sunrise, sunset }) {
  const W = 260;
  const H = 135;
  const cx = W / 2;
  const cy = H - 14;
  const r = 104;

  function toHour(timeStr) {
    if (!timeStr) return 6.95;
    const d = new Date(timeStr);
    return d.getHours() + d.getMinutes() / 60;
  }

  function polar(deg) {
    const rad = ((deg - 180) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  const sr = sunrise ? toHour(sunrise) : 6.95;
  const ss = sunset ? toHour(sunset) : 17.2;
  const now = new Date().getHours() + new Date().getMinutes() / 60;
  const rawProgress = (now - sr) / (ss - sr || 10);
  const progress = Math.min(Math.max(rawProgress, 0.04), 0.96);

  function arcPath(p0, p1) {
    const a = polar(180 - p0 * 180);
    const b = polar(180 - p1 * 180);
    return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} A ${r} ${r} 0 0 1 ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }

  const sunPos = polar(180 - progress * 180);
  const dur = Math.max(0, ss - sr);
  const h = Math.floor(dur);
  const m = Math.round((dur - h) * 60);

  return (
    <div>
      <div style={{ width: '100%', maxWidth: W, margin: '0 auto' }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
          <defs>
            <linearGradient id="daylightGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={C.coral} />
              <stop offset="100%" stopColor={C.ember} />
            </linearGradient>
            <filter id="daylightGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path d={arcPath(0, 1)} fill="none" stroke="rgb(148 163 184 / 0.16)" strokeWidth="2.5" strokeDasharray="3 5" strokeLinecap="round" />
          <path d={arcPath(0, progress)} fill="none" stroke="url(#daylightGrad)" strokeWidth="3" strokeLinecap="round" />
          <circle cx={sunPos.x} cy={sunPos.y} r="7.5" fill={C.ember} filter="url(#daylightGlow)" />
        </svg>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.5rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', ...fonts.mono, fontSize: 12, color: C.frost }}>
          <Sunrise size={13} style={{ color: C.coral }} />
          <span>{sunrise ? formatHour24(sunrise) : '06:58'}</span>
        </div>
        <div style={{ ...fonts.sans, fontSize: 12, color: C.mist }}>{h}h {m}m of light</div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', ...fonts.mono, fontSize: 12, color: C.frost }}>
          <span>{sunset ? formatHour24(sunset) : '17:12'}</span>
          <Sunset size={13} style={{ color: C.ember }} />
        </div>
      </div>
    </div>
  );
}
