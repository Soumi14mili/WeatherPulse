import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import { Wind } from 'lucide-react';
import { C, glassCard, fonts } from '../../styles/tokens';
import { aqiColor, aqiLabel } from './UsAqiGauge';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const val = payload[0]?.value ?? 0;
  return (
    <div
      style={{
        background: 'rgba(11, 18, 32, 0.94)',
        border: `1px solid ${C.line}`,
        borderRadius: 8,
        padding: '6px 10px',
        ...fonts.mono,
        fontSize: 12,
        color: C.frost,
      }}
    >
      AQI {val} · {aqiLabel(val)}
    </div>
  );
}

export default function AqiHistoryChart({ chartData = [] }) {
  return (
    <div style={{ ...glassCard, padding: '1.5rem 1.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
        <div>
          <div style={{ ...fonts.mono, fontSize: 10, letterSpacing: '0.16em', color: C.mist, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
            LAST 24 HOURS
          </div>
          <h2 style={{ ...fonts.serif, fontSize: '1.55rem', fontWeight: 400, color: C.frost, margin: 0 }}>
            24-hour particulate trajectory
          </h2>
        </div>
        <Wind size={18} style={{ color: C.pulse }} />
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={chartData} barCategoryGap="18%" margin={{ top: 6, right: 6, left: -16, bottom: 0 }}>
          <CartesianGrid stroke="rgb(148 163 184 / 0.07)" vertical={false} />
          <XAxis
            dataKey="hour"
            tickFormatter={(h) => (h % 4 === 0 ? `${String(h).padStart(2, '0')}h` : '')}
            tick={{ fontFamily: 'var(--font-mono)', fontSize: 10, fill: C.mist }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 'dataMax + 15']}
            tick={{ fontFamily: 'var(--font-mono)', fontSize: 10, fill: C.mist }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgb(148 163 184 / 0.06)' }} />
          <Bar dataKey="aqi" radius={[4, 4, 0, 0]}>
            {chartData.map((entry, idx) => (
              <Cell key={idx} fill={aqiColor(entry.aqi)} fillOpacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
