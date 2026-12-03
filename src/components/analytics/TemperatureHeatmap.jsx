import React from 'react';
import { ThermometerSun } from 'lucide-react';
import { C, glassCard, fonts } from '../../styles/tokens';
import { getHeatmapTempColor } from '../../utils/analyticsHelpers';

export default function TemperatureHeatmap({ weeks = [] }) {
  return (
    <div style={{ ...glassCard, padding: '1.5rem 1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
        <div>
          <div style={{ ...fonts.mono, fontSize: 10, color: C.mist, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
            DAILY TEMPERATURE · 52 WEEKS
          </div>
          <h2 style={{ ...fonts.serif, fontSize: '1.55rem', fontWeight: 400, color: C.frost, margin: 0 }}>
            The shape of a year
          </h2>
        </div>
        <ThermometerSun size={18} style={{ color: C.ember }} />
      </div>

      <div className="hide-scrollbar" style={{ overflowX: 'auto', paddingBottom: '0.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(52, minmax(9px, 1fr))', gap: 3, minWidth: 540 }}>
          {weeks.map((week, wi) => (
            <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {week.map((day, di) => (
                <div
                  key={di}
                  title={`Week ${wi + 1}, Day ${di + 1}: ${day.temp.toFixed(1)}°C`}
                  style={{
                    aspectRatio: '1 / 1',
                    width: '100%',
                    borderRadius: 3,
                    background: getHeatmapTempColor(day.temp),
                    opacity: 0.9,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: '1rem', ...fonts.mono, fontSize: 10, color: C.mist }}>
        <span>6°</span>
        {['#1e3a5f', C.sky, C.pulse, C.ember, C.coral].map((col) => (
          <span key={col} style={{ width: 16, height: 8, borderRadius: 2, background: col, display: 'inline-block' }} />
        ))}
        <span>26°+</span>
      </div>
    </div>
  );
}
