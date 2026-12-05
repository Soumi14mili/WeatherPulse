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

function HeatmapCard({ days }) {
  return (
    <Reveal>
      <Card className="h-full overflow-hidden">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">Daily temperature · 52 weeks</div>
            <div className="mt-1 font-display text-3xl">The shape of a year</div>
          </div>
          <ThermometerSun className="h-5 w-5 text-ember" />
        </div>
        <div className="mt-6 overflow-x-auto pb-2">
          <div className="grid w-max grid-flow-col grid-rows-7 gap-[3px]">
            {days.map((t, i) => (
              <motion.div
                key={i}
                title={`${t}°C`}
                className="h-3 w-3 rounded-[3px]"
                style={{ background: heatColor(t) }}
                initial={{ opacity: 0, scale: 0.3 }}
                whileInView={{ opacity: 0.9, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: Math.floor(i / 7) * 0.015, duration: 0.3 }}
              />
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 font-mono text-[10px] text-mist">
          6°
          {['#1e3a5f', '#7cc4ff', '#5eead4', '#fbbf24', '#fb7185'].map((c) => (
            <span key={c} className="h-2.5 w-5 rounded-sm" style={{ background: c }} />
          ))}
          26°+
        </div>
      </Card>
    </Reveal>
  )
}

function YearInNumbersCard() {
  const rows = [
    { l: 'Sunny days', v: 214, max: 365, c: '#fbbf24' },
    { l: 'Rainy days', v: 63, max: 365, c: '#7cc4ff' },
    { l: 'Foggy mornings', v: 88, max: 365, c: '#94a3b8' },
    { l: 'Good-air days', v: 301, max: 365, c: '#5eead4' },
    { l: 'Storm alerts', v: 7, max: 365, c: '#a78bfa' },
  ]
  return (
    <Reveal delay={0.08}>
      <Card className="h-full">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">Year in numbers</div>
        <div className="mt-6 grid gap-5">
          {rows.map((s, i) => (
            <div key={s.l} className="flex items-center gap-4">
              <div className="w-28 text-sm text-mist">{s.l}</div>
              <div className="h-6 flex-1 overflow-hidden rounded-lg bg-white/[0.03]">
                <motion.div
                  className="h-full rounded-lg"
                  style={{ background: `linear-gradient(90deg, ${s.c}33, ${s.c})` }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${Math.max(3, (s.v / s.max) * 100)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="w-10 text-right font-mono text-sm">
                <Counter to={s.v} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </Reveal>
  )
}

export default function Analytics() {
  const [range, setRange] = useState('2025')
  const data = useMemo(
    () => monthly.map((m) => ({ ...m, avg: range === '2025' ? m.avg : Math.round((m.avg - 0.6 + Math.sin(m.rain) * 0.4) * 10) / 10 })),
    [range],
  )
  const days = useMemo(
    () =>
      Array.from({ length: 52 * 7 }, (_, i) => {
        const t = 15 + 6 * Math.sin(((i - 90) / 365) * Math.PI * 2) + Math.sin(i * 12.9898) * 3
        return Math.round(t * 10) / 10
      }),
    [],
  )

  return (
    <div className="mx-auto max-w-7xl px-6">
      <PageHeader eyebrow="Analytics · climate intelligence" title="A year of weather," accent="read like a story." sub="Your local climate compared against three decades of history. Every month this year ran warmer than average." />
      <ClimateKpisRow />
      <MonthlyClimateCard range={range} setRange={setRange} data={data} />
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.8fr_1fr]">
        <HeatmapCard days={days} />
        <YearInNumbersCard />
      </div>
    </div>
  )
}
