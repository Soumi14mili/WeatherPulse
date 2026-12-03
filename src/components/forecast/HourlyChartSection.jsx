import React from 'react';
import { AreaChart, Area, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { C, glassCard, fonts } from '../../styles/tokens';
import { formatHour24 } from '../../utils/formatters';

function CustomTooltip({ active, payload, label, suffix = '', primaryLabel = 'Value', color = C.ember }) {
  if (!active || !payload?.length) return null;
  const primary = payload[0]?.value;
  const feels = payload[1]?.value;
  return (
    <div style={{ ...glassCard, borderRadius: '0.65rem', padding: '0.55rem 0.85rem', fontSize: 12, ...fonts.mono, color: C.frost, background: 'rgba(11, 18, 32, 0.94)' }}>
      <div style={{ color: C.mist, marginBottom: 4 }}>{formatHour24(label)}</div>
      <div style={{ color }}>{primaryLabel}: {Math.round(primary)}{suffix}</div>
      {feels !== undefined && (
        <div style={{ color: C.mist, marginTop: 2 }}>Feels like: {Math.round(feels)}{suffix}</div>
      )}
    </div>
  );
}

export default function HourlyChartSection({ hourly, activeTab }) {
  return (
    <div style={{ height: 210, marginBottom: '1.5rem' }}>
      <ResponsiveContainer width="100%" height="100%">
        {activeTab === 'temperature' ? (
          <AreaChart data={hourly} margin={{ top: 10, right: 12, bottom: 0, left: -10 }}>
            <defs>
              <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={C.ember} stopOpacity={0.28} />
                <stop offset="95%" stopColor={C.ember} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgb(148 163 184 / 0.07)" vertical={false} />
            <XAxis
              dataKey="time"
              tickFormatter={(v, idx) => (idx === 0 ? 'Now' : formatHour24(v))}
              tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
              tickLine={false}
              axisLine={false}
              interval={2}
            />
            <YAxis
              domain={['dataMin - 2', 'dataMax + 2']}
              tickFormatter={(v) => `${Math.round(v)}°`}
              tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
              tickLine={false}
              axisLine={false}
              width={42}
            />
            <Tooltip content={<CustomTooltip primaryLabel="Temp" suffix="°" color={C.ember} />} />
            <Area type="monotone" dataKey="temp" stroke={C.ember} strokeWidth={2.2} fill="url(#tempFill)" dot={false} activeDot={{ r: 4, fill: C.ember }} />
            <Area type="monotone" dataKey="apparent_temperature" stroke={C.mist} strokeWidth={1.3} strokeDasharray="3 4" fill="none" dot={false} activeDot={false} />
          </AreaChart>
        ) : activeTab === 'precipitation' ? (
          <BarChart data={hourly} margin={{ top: 10, right: 12, bottom: 0, left: -10 }}>
            <CartesianGrid stroke="rgb(148 163 184 / 0.07)" vertical={false} />
            <XAxis
              dataKey="time"
              tickFormatter={(v, idx) => (idx === 0 ? 'Now' : formatHour24(v))}
              tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
              tickLine={false}
              axisLine={false}
              interval={2}
            />
            <YAxis
              domain={[0, 100]}
              tickFormatter={(v) => `${v}%`}
              tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
              tickLine={false}
              axisLine={false}
              width={42}
            />
            <Tooltip content={<CustomTooltip primaryLabel="Rain chance" suffix="%" color={C.sky} />} cursor={{ fill: 'rgb(148 163 184 / 0.05)' }} />
            <Bar dataKey="precip_prob" fill={C.sky} radius={[4, 4, 0, 0]} maxBarSize={20} fillOpacity={0.85} />
          </BarChart>
        ) : (
          <AreaChart data={hourly} margin={{ top: 10, right: 12, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="windGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={C.pulse} stopOpacity={0.28} />
                <stop offset="95%" stopColor={C.pulse} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgb(148 163 184 / 0.07)" vertical={false} />
            <XAxis
              dataKey="time"
              tickFormatter={(v, idx) => (idx === 0 ? 'Now' : formatHour24(v))}
              tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
              tickLine={false}
              axisLine={false}
              interval={2}
            />
            <YAxis
              domain={['dataMin - 2', 'dataMax + 2']}
              tickFormatter={(v) => `${Math.round(v)}`}
              tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
              tickLine={false}
              axisLine={false}
              width={42}
            />
            <Tooltip content={<CustomTooltip primaryLabel="Wind" suffix=" km/h" color={C.pulse} />} />
            <Area type="monotone" dataKey="wind_speed" stroke={C.pulse} strokeWidth={2.2} fill="url(#windGrad)" dot={false} activeDot={{ r: 4, fill: C.pulse }} />
          </AreaChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
