import React from 'react';
import { Sun } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { C, glassCard, fonts } from '../../styles/tokens';

export default function UvDaylightChart({ maxDailyUV, uvData }) {
  return (
    <div style={{ ...glassCard, padding: '1.5rem 1.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.1rem' }}>
        <div>
          <div style={{ ...fonts.mono, fontSize: 10, letterSpacing: '0.16em', color: C.mist, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
            UV INDEX TODAY
          </div>
          <h2 style={{ ...fonts.serif, fontSize: '1.55rem', fontWeight: 400, color: C.frost, margin: 0 }}>
            Peaks at {maxDailyUV} around midday
          </h2>
        </div>
        <Sun size={18} style={{ color: C.ember }} />
      </div>

      <div style={{ width: '100%', height: 195 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={uvData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
            <defs>
              <linearGradient id="uvCurveGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={C.coral} stopOpacity={0.38} />
                <stop offset="55%" stopColor={C.ember} stopOpacity={0.18} />
                <stop offset="95%" stopColor={C.ember} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgb(148 163 184 / 0.06)" vertical={false} />
            <XAxis dataKey="hour" tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }} tickLine={false} axisLine={false} interval={2} />
            <YAxis hide domain={[0, 'dataMax + 1']} />
            <Tooltip
              contentStyle={{
                background: 'rgba(11, 18, 32, 0.94)',
                border: `1px solid ${C.line}`,
                borderRadius: 8,
                color: C.frost,
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
              }}
              itemStyle={{ color: C.ember }}
              formatter={(v) => [`UV ${v}`, 'Index']}
            />
            <Area type="monotone" dataKey="uv" stroke={C.ember} strokeWidth={2.2} fill="url(#uvCurveGrad)" dot={false} activeDot={{ r: 4, fill: C.ember }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
