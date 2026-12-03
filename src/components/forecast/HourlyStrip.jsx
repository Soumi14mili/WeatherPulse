import React from 'react';
import { C, fonts } from '../../styles/tokens';
import { formatHour24 } from '../../utils/formatters';
import ConditionGlyph from '../common/ConditionGlyph';

export default function HourlyStrip({ hourly = [] }) {
  return (
    <div className="hide-scrollbar" style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: 4 }}>
      {hourly.map((hour, i) => (
        <div
          key={i}
          style={{
            flex: '1 0 64px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.7rem 0.55rem',
            borderRadius: '0.85rem',
            background: i === 0 ? 'rgb(255 255 255 / 0.06)' : 'rgb(255 255 255 / 0.015)',
            border: i === 0 ? '1px solid rgb(148 163 184 / 0.22)' : '1px solid transparent',
          }}
        >
          <span style={{ ...fonts.mono, fontSize: 11, color: i === 0 ? C.frost : C.mist }}>
            {i === 0 ? 'Now' : formatHour24(hour.time)}
          </span>
          <ConditionGlyph code={hour.weather_code} isDay={hour.is_day} size={18} />
          <span style={{ ...fonts.sans, fontSize: 14, fontWeight: 600, color: C.frost }}>
            {Math.round(hour.temp)}°
          </span>
        </div>
      ))}
    </div>
  );
}
