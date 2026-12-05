import { motion } from 'framer-motion'
import { Baby, Bike, House, Wind } from 'lucide-react'
import { Bar as RBar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Bar, Card, Counter, PageHeader, Reveal, axisProps, tooltipStyle } from '../components/ui'
import { aqiLevel, aqiTrend, current, pollutants, stations } from '../data'

function Gauge({ value }) {
  const pct = Math.min(value / 300, 1)
  const lvl = aqiLevel(value)
  // 270° arc
  const r = 110
  const c = 2 * Math.PI * r
  const arc = c * 0.75
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[320px]">
      <svg viewBox="0 0 260 260" className="h-full w-full -rotate-[225deg]">
        <defs>
          <linearGradient id="aqiGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5eead4" />
            <stop offset="35%" stopColor="#fbbf24" />
            <stop offset="70%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>
        </defs>
        <circle cx="130" cy="130" r={r} fill="none" stroke="rgba(148,163,184,0.1)" strokeWidth="16" strokeDasharray={`${arc} ${c}`} strokeLinecap="round" />
        <motion.circle
          cx="130"
          cy="130"
          r={r}
          fill="none"
          stroke={lvl.color}
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={`${arc} ${c}`}
          initial={{ strokeDashoffset: arc }}
          whileInView={{ strokeDashoffset: arc * (1 - pct) }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          style={{ filter: `drop-shadow(0 0 14px ${lvl.color})` }}
        />
        {Array.from({ length: 31 }).map((_, i) => {
          const a = (i / 30) * 270 * (Math.PI / 180)
          return (
            <line
              key={i}
              x1={130 + Math.cos(a) * 88}
              y1={130 + Math.sin(a) * 88}
              x2={130 + Math.cos(a) * (i % 5 === 0 ? 80 : 84)}
              y2={130 + Math.sin(a) * (i % 5 === 0 ? 80 : 84)}
              stroke="rgba(148,163,184,0.3)"
              strokeWidth={i % 5 === 0 ? 1.5 : 1}
            />
          )
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">US AQI</div>
        <div className="font-display text-8xl leading-none">
          <Counter to={value} />
        </div>
        <div className="mt-1 rounded-full px-3 py-1 text-xs font-semibold" style={{ background: `${lvl.color}22`, color: lvl.color }}>
          {lvl.label}
        </div>
      </div>
    </div>
  )
}

const scale = [
  { r: '0–50', l: 'Good', c: '#5eead4' },
  { r: '51–100', l: 'Moderate', c: '#fbbf24' },
  { r: '101–150', l: 'Sensitive', c: '#fb923c' },
  { r: '151–200', l: 'Unhealthy', c: '#fb7185' },
  { r: '201+', l: 'Hazardous', c: '#a78bfa' },
]

function PollutantCardsGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {pollutants.map((p, i) => (
        <Reveal key={p.key} delay={i * 0.06}>
          <motion.div whileHover={{ y: -4 }} className="glass h-full rounded-3xl p-5">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-3xl">{p.key}</span>
              <span className="font-mono text-[10px] text-mist">{Math.round((p.value / p.limit) * 100)}% of limit</span>
            </div>
            <div className="mt-1 text-xs text-mist">{p.name}</div>
            <div className="mt-6 text-2xl font-semibold">
              <Counter to={p.value} decimals={p.value < 10 ? 1 : 0} />
              <span className="ml-1 text-xs font-normal text-mist">{p.unit}</span>
            </div>
            <div className="mt-3">
              <Bar pct={(p.value / p.limit) * 100} color={p.color} delay={i * 0.06} />
            </div>
          </motion.div>
        </Reveal>
      ))}
    </div>
  )
}

function AqiHistoryCard() {
  return (
    <Reveal>
      <Card className="h-full">
        <div className="flex items-end justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">Last 24 hours</div>
            <div className="mt-1 font-display text-3xl">Evening rush bump at 6pm</div>
          </div>
          <Wind className="h-5 w-5 text-pulse" />
        </div>
        <div className="mt-6 h-60">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={aqiTrend}>
              <XAxis dataKey="label" {...axisProps} interval={3} />
              <YAxis {...axisProps} width={30} />
              <Tooltip {...tooltipStyle} cursor={{ fill: 'rgba(94,234,212,0.05)' }} />
              <RBar dataKey="aqi" radius={[5, 5, 5, 5]} animationDuration={1400}>
                {aqiTrend.map((d) => (
                  <Cell key={d.label} fill={aqiLevel(d.aqi).color} fillOpacity={0.85} />
                ))}
              </RBar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </Reveal>
  )
}
