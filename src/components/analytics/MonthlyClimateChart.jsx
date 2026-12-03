import React from 'react';
import { ComposedChart, Line, Area, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { C, glassCard, fonts } from '../../styles/tokens';

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: 'rgba(11, 18, 32, 0.94)',
        border: `1px solid ${C.line}`,
        borderRadius: 10,
        padding: '10px 14px',
        fontSize: 12,
        ...fonts.mono,
        color: C.frost,
      }}
    >
      <div style={{ marginBottom: 6, color: C.mist }}>{label}</div>
      {payload
        .filter((p) => p.name !== 'Temp area')
        .map((p) => (
          <div key={p.dataKey} style={{ color: p.color || C.frost, marginBottom: 2 }}>
            {p.name}: {p.value}
            {p.dataKey === 'rain' ? ' mm' : ' °C'}
          </div>
        ))}
    </div>
  );
}

export default function MonthlyClimateChart({ monthlyData, activeYear, onYearChange }) {
  return (
    <section style={{ ...glassCard, padding: '1.5rem 1.75rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.35rem' }}>
        <div>
          <div style={{ ...fonts.mono, fontSize: 10, color: C.mist, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
            MONTHLY TEMPERATURE & RAINFALL
          </div>
          <h2 style={{ ...fonts.serif, fontSize: '1.55rem', fontWeight: 400, color: C.frost, margin: 0 }}>
            Consistently above the historical line
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '1rem', fontSize: 12, color: C.mist }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 12, height: 2, background: C.ember }} /> Avg temp
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 12, borderTop: `1.5px dashed ${C.mist}` }} /> 30-yr
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: C.sky }} /> Rain
            </span>
          </div>

          <div className="seg-control">
            {['2025', '2024'].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => onYearChange(yr)}
                className={`seg-btn ${activeYear === yr ? 'active' : ''}`}
              >
                {yr}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={275}>
        <ComposedChart data={monthlyData} margin={{ top: 8, right: 6, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="monthTempFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={C.ember} stopOpacity={0.22} />
              <stop offset="95%" stopColor={C.ember} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgb(148 163 184 / 0.06)" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} />
          <YAxis yAxisId="left" domain={[8, 22]} tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}°`} />
          <YAxis yAxisId="right" orientation="right" domain={[0, 120]} tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}mm`} />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgb(148 163 184 / 0.05)' }} />
          <Bar yAxisId="right" dataKey="rain" name="Rain" fill={C.sky} fillOpacity={0.32} radius={[4, 4, 0, 0]} barSize={16} />
          <Area yAxisId="left" type="monotone" dataKey="temp" name="Temp area" stroke="none" fill="url(#monthTempFill)" tooltipType="none" />
          <Line yAxisId="left" type="monotone" dataKey="baseline" name="30-yr" stroke={C.mist} strokeDasharray="4 4" strokeWidth={1.3} dot={false} />
          <Line yAxisId="left" type="monotone" dataKey="temp" name="Avg temp" stroke={C.ember} strokeWidth={2.2} dot={{ fill: C.ember, r: 3.5, strokeWidth: 0 }} activeDot={{ r: 5, fill: C.ember }} />
        </ComposedChart>
      </ResponsiveContainer>
    </section>
  );
}
