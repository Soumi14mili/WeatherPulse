import { motion } from 'framer-motion'
import { Bike, Brain, Droplet, Flower2, Footprints, HeartPulse, Sun, Thermometer, Waves, Wind } from 'lucide-react'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { Bar, Card, Counter, PageHeader, Reveal, axisProps, tooltipStyle } from '../components/ui'

function Ring({ value, max = 10, color, size = 96 }) {
  const r = 40
  const c = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className="-rotate-90">
      <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(148,163,184,0.1)" strokeWidth="8" />
      <motion.circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        whileInView={{ strokeDashoffset: c * (1 - value / max) }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ filter: `drop-shadow(0 0 6px ${color})` }}
      />
    </svg>
  )
}

function WellnessScoreBanner() {
  return (
    <Reveal>
      <Card className="relative grid items-center gap-8 overflow-hidden md:grid-cols-[auto_1fr_auto] md:!p-10">
        <div className="anim-drift absolute -right-24 -top-24 h-72 w-72 rounded-full bg-coral/10 blur-3xl" />
        <div className="relative">
          <Ring value={8.2} color="#5eead4" size={150} />
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <div className="font-display text-5xl leading-none">
                <Counter to={8.2} decimals={1} />
              </div>
              <div className="font-mono text-[10px] text-mist">/ 10</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="flex items-center gap-2 text-sm text-coral">
            <HeartPulse className="h-4 w-4" /> Outdoor wellness score
          </div>
          <h2 className="mt-2 font-display text-4xl md:text-5xl">A great day to be outside.</h2>
          <p className="mt-2 max-w-lg text-mist">Low pollution and mild temperatures. Tree pollen is the only watch-out — allergy sufferers should take antihistamines before noon.</p>
        </div>
        <div className="relative grid grid-cols-2 gap-6 md:grid-cols-1">
          <div>
            <div className="flex items-center gap-2 text-xs text-mist">
              <Droplet className="h-3.5 w-3.5 text-sky" /> Hydration
            </div>
            <div className="mt-1 text-xl font-semibold">2.1 L</div>
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs text-mist">
              <Sun className="h-3.5 w-3.5 text-ember" /> Safe sun
            </div>
            <div className="mt-1 text-xl font-semibold">35 min</div>
          </div>
        </div>
      </Card>
    </Reveal>
  )
}

const risks = [
  { icon: Brain, name: 'Migraine', v: 6.5, level: 'Elevated', note: 'Pressure drop of 8 hPa expected Thursday.', c: '#fbbf24' },
  { icon: Wind, name: 'Asthma', v: 2.4, level: 'Low', note: 'Clean air and low ozone today.', c: '#5eead4' },
  { icon: Waves, name: 'Arthritis', v: 5.1, level: 'Moderate', note: 'Cool, damp nights may cause stiffness.', c: '#fb923c' },
  { icon: Thermometer, name: 'Heat stress', v: 1.2, level: 'Minimal', note: 'Mild temperatures all week.', c: '#7cc4ff' },
]

const pollen = [
  { name: 'Tree', v: 72, c: '#5eead4', note: 'Oak, cypress' },
  { name: 'Grass', v: 38, c: '#fbbf24', note: 'Ryegrass' },
  { name: 'Weed', v: 14, c: '#a78bfa', note: 'Ragweed' },
  { name: 'Mold', v: 46, c: '#7cc4ff', note: 'Alternaria' },
]

function RiskIndicesGrid() {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {risks.map((r, i) => (
        <Reveal key={r.name} delay={i * 0.07}>
          <motion.div whileHover={{ y: -4 }} className="glass h-full rounded-3xl p-6">
            <div className="flex items-start justify-between">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.04]">
                <r.icon className="h-5 w-5" style={{ color: r.c }} />
              </div>
              <div className="relative">
                <Ring value={r.v} color={r.c} size={64} />
                <div className="absolute inset-0 grid place-items-center font-mono text-sm">{r.v}</div>
              </div>
            </div>
            <div className="mt-6 font-display text-2xl">{r.name}</div>
            <div className="text-xs font-semibold" style={{ color: r.c }}>
              {r.level}
            </div>
            <p className="mt-2 text-sm text-mist">{r.note}</p>
          </motion.div>
        </Reveal>
      ))}
    </div>
  )
}

function PollenCard() {
  return (
    <Reveal>
      <Card className="h-full">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">Pollen count</div>
            <div className="mt-1 font-display text-3xl">Tree pollen running high</div>
          </div>
          <Flower2 className="h-6 w-6 text-pulse" />
        </div>
        <div className="mt-8 grid gap-6">
          {pollen.map((p, i) => (
            <div key={p.name}>
              <div className="mb-2 flex justify-between text-sm">
                <span>
                  {p.name} <span className="text-mist">· {p.note}</span>
                </span>
                <span className="font-mono" style={{ color: p.c }}>
                  {p.v}
                </span>
              </div>
              <Bar pct={p.v} color={p.c} delay={i * 0.1} />
            </div>
          ))}
        </div>
      </Card>
    </Reveal>
  )
}

const uv = Array.from({ length: 15 }, (_, i) => {
  const h = 6 + i
  return { h: `${h}:00`, uv: Math.max(0, Math.round(6 * Math.sin(((h - 6) / 13) * Math.PI) * 10) / 10) }
})

const activities = [
  { icon: Footprints, name: 'Running', score: 9, when: 'Best 7–10am' },
  { icon: Bike, name: 'Cycling', score: 8, when: 'Best 10am–1pm' },
  { icon: Sun, name: 'Sunbathing', score: 5, when: 'SPF 30 after 11am' },
  { icon: Flower2, name: 'Gardening', score: 6, when: 'High tree pollen' },
]

function UvIndexCard() {
  return (
    <Reveal delay={0.08}>
      <Card className="h-full">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">UV index today</div>
            <div className="mt-1 font-display text-3xl">Peaks at 6 around 1pm</div>
          </div>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
            <Sun className="h-6 w-6 text-ember" />
          </motion.div>
        </div>
        <div className="mt-6 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={uv}>
              <defs>
                <linearGradient id="uvGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fb7185" stopOpacity={0.6} />
                  <stop offset="60%" stopColor="#fbbf24" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="h" {...axisProps} interval={2} />
              <Tooltip {...tooltipStyle} />
              <Area dataKey="uv" type="monotone" stroke="#fbbf24" strokeWidth={2.5} fill="url(#uvGrad)" animationDuration={1600} name="UV" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </Reveal>
  )
}

function ActivityForecastSection() {
  return (
    <>
      <Reveal>
        <h3 className="mt-16 font-display text-4xl">Activity forecast</h3>
      </Reveal>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {activities.map((a, i) => (
          <Reveal key={a.name} delay={i * 0.06}>
            <Card className="group h-full">
              <a.icon className="h-6 w-6 text-pulse transition-transform group-hover:scale-110" />
              <div className="mt-6 flex items-end justify-between">
                <div>
                  <div className="font-semibold">{a.name}</div>
                  <div className="text-xs text-mist">{a.when}</div>
                </div>
                <div className="font-display text-4xl">
                  {a.score}
                  <span className="text-base text-mist">/10</span>
                </div>
              </div>
              <div className="mt-4 flex gap-1">
                {Array.from({ length: 10 }).map((_, j) => (
                  <motion.span
                    key={j}
                    className="h-1.5 flex-1 rounded-full"
                    style={{ background: j < a.score ? '#5eead4' : 'rgba(148,163,184,0.12)' }}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + j * 0.04 }}
                  />
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </>
  )
}

export default function Health() {
  return (
    <div className="mx-auto max-w-7xl px-6">
      <PageHeader eyebrow="Health · weather-triggered" title="How today’s weather" accent="meets your body." sub="Personal health indices derived from pressure, humidity, pollen, UV and air quality — updated hourly." />
      <WellnessScoreBanner />
      <RiskIndicesGrid />
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <PollenCard />
        <UvIndexCard />
      </div>
      <ActivityForecastSection />
    </div>
  )
}
