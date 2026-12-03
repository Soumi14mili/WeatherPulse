import React from 'react';
import { Umbrella } from 'lucide-react';
import { C, glassCard, fonts } from '../../styles/tokens';
import ConditionGlyph from '../common/ConditionGlyph';

export default function TenDayOutlook({ daily = [], weekMin, weekMax }) {
  return (
    <div style={{ ...glassCard, padding: '1.5rem 1.75rem' }}>
      <div style={{ ...fonts.mono, fontSize: 10, color: C.mist, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '1rem' }}>
        10-DAY OUTLOOK
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        {daily.map((day, i) => {
          const isToday = i === 0;
          const dObj = new Date(day.date);
          const dayTitle = isToday ? 'Today' : dObj.toLocaleDateString([], { weekday: 'short' });
          const dateSub = dObj.toLocaleDateString([], { month: 'short', day: 'numeric' });
          const rangeTotal = weekMax - weekMin || 1;
          const leftPct = ((day.temp_min - weekMin) / rangeTotal) * 100;
          const widthPct = Math.max(8, ((day.temp_max - day.temp_min) / rangeTotal) * 100);
          const rainHigh = (day.precip_prob ?? 0) >= 50;

          return (
            <div
              key={day.date || i}
              className="wp-forecast-row"
              style={{
                padding: '0.7rem 0.75rem',
                borderRadius: '0.75rem',
                background: isToday ? 'rgb(255 255 255 / 0.05)' : 'transparent',
                border: isToday ? `1px solid ${C.line}` : '1px solid transparent',
                borderBottom: !isToday && i < daily.length - 1 ? `1px solid rgb(148 163 184 / 0.06)` : undefined,
              }}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: isToday ? 600 : 500, color: isToday ? C.frost : C.mist }}>
                  {dayTitle}
                </div>
                <div style={{ ...fonts.mono, fontSize: 10, color: 'rgb(148 163 184 / 0.7)' }}>
                  {dateSub}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <ConditionGlyph code={day.weather_code} isDay={1} size={18} />
              </div>

              <div className="wp-forecast-cond" style={{ ...fonts.sans, fontSize: 13, color: C.mist, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {day.condition}
              </div>

              <div style={{ ...fonts.mono, fontSize: 12, color: C.mist, textAlign: 'right' }}>
                {Math.round(day.temp_min)}°
              </div>

              <div className="temp-range-track">
                <div
                  className="temp-range-fill"
                  style={{
                    left: `${Math.min(92, Math.max(0, leftPct))}%`,
                    width: `${Math.min(100 - leftPct, widthPct)}%`,
                  }}
                />
              </div>

              <div style={{ ...fonts.mono, fontSize: 12, color: C.frost, fontWeight: 600 }}>
                {Math.round(day.temp_max)}°
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 3, ...fonts.mono, fontSize: 11, color: rainHigh ? C.sky : C.mist }}>
                <Umbrella size={11} />
                <span>{day.precip_prob ?? 0}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
