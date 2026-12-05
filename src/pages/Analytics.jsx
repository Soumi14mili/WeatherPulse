import { motion } from 'framer-motion'
import { CloudRain, Flame, Snowflake, ThermometerSun, TrendingUp } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Area, Bar as RBar, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card, Counter, PageHeader, Reveal, axisProps, tooltipStyle } from '../components/ui'
import { monthly } from '../data'

function heatColor(t) {
  // 6°–26° scale: sky → pulse → ember → coral
  const stops = ['#1e3a5f', '#7cc4ff', '#5eead4', '#fbbf24', '#fb7185']
  const p = Math.max(0, Math.min(0.999, (t - 6) / 20)) * (stops.length - 1)
  return stops[Math.floor(p + 0.5)]
}

const kpis = [
  { icon: TrendingUp, l: 'Vs. 30-yr average', v: 1.3, d: 1, s: '°C', c: 'text-coral', note: 'Warmer than normal' },
  { icon: CloudRain, l: 'Annual rainfall', v: 547, s: 'mm', c: 'text-sky', note: '−12% vs. normal' },
  { icon: Flame, l: 'Hottest day', v: 34.2, d: 1, s: '°C', c: 'text-ember', note: 'Sep 6' },
  { icon: Snowflake, l: 'Coldest night', v: 3.8, d: 1, s: '°C', c: 'text-pulse', note: 'Jan 14' },
]

function ClimateKpisRow() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((k, i) => (
        <Reveal key={k.l} delay={i * 0.06}>
          <Card className="h-full">
            <div className="flex items-center justify-between text-xs text-mist">
              {k.l}
              <k.icon className={`h-4 w-4 ${k.c}`} />
            </div>
            <div className="mt-5 font-display text-5xl">
              <Counter to={k.v} decimals={k.d} />
              <span className="ml-1 text-xl text-mist">{k.s}</span>
            </div>
            <div className={`mt-1 text-xs ${k.c}`}>{k.note}</div>
          </Card>
        </Reveal>
      ))}
    </div>
  )
}

function MonthlyClimateCard({ range, setRange, data }) {
  return (
    <Reveal>
      <Card className="mt-6 md:!p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">Monthly temperature & rainfall</div>
            <div className="mt-1 font-display text-3xl">Consistently above the historical line</div>
          </div>
          <div className="flex items-center gap-5">
            <div className="flex gap-4 text-xs text-mist">
              <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 bg-ember" />Avg temp</span>
              <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 border-t border-dashed border-mist" />30-yr</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-sky/60" />Rain</span>
            </div>
            <div className="flex gap-1 rounded-full bg-white/[0.03] p-1 ring-1 ring-line">
              {['2025', '2024'].map((r) => (
                <button key={r} onClick={() => setRange(r)} className={`relative rounded-full px-3 py-1 font-mono text-xs ${range === r ? 'text-ink' : 'text-mist'}`}>
                  {range === r && <motion.span layoutId="an-tab" className="absolute inset-0 rounded-full bg-frost" />}
                  <span className="relative">{r}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data}>
              <defs>
                <linearGradient id="anArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.08)" />
              <XAxis dataKey="m" {...axisProps} />
              <YAxis yAxisId="t" {...axisProps} width={36} unit="°" domain={[8, 22]} />
              <YAxis yAxisId="r" orientation="right" {...axisProps} width={40} unit="mm" />
              <Tooltip {...tooltipStyle} />
              <RBar yAxisId="r" dataKey="rain" name="Rain mm" fill="#7cc4ff" fillOpacity={0.35} radius={[6, 6, 0, 0]} barSize={22} animationDuration={1200} />
              <Line yAxisId="t" dataKey="hist" name="30-yr avg" stroke="#94a3b8" strokeDasharray="5 5" dot={false} strokeWidth={1.5} />
              <Area yAxisId="t" dataKey="avg" name="Avg °C" type="monotone" stroke="#fbbf24" strokeWidth={2.5} fill="url(#anArea)" dot={{ r: 3, fill: '#fbbf24', strokeWidth: 0 }} animationDuration={1500} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </Reveal>
  )
}
