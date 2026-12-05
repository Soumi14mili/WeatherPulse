import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, BarChart3, CloudSun, HeartPulse, Leaf } from 'lucide-react'
import { Hero } from '../components/Hero'
import { Card, Counter, Eyebrow, Reveal } from '../components/ui'
import { href } from '../router'

const features = [
  { to: 'forecast', icon: CloudSun, title: 'Forecast', text: 'Minute-by-minute precision for the next 10 days, down to your street.', color: 'text-ember', stat: '10-day' },
  { to: 'air', icon: Leaf, title: 'Air Quality', text: 'Live AQI and six pollutants tracked from neighbourhood sensors.', color: 'text-pulse', stat: 'AQI 42' },
  { to: 'health', icon: HeartPulse, title: 'Health', text: 'Pollen, UV and weather-triggered risks translated into plain advice.', color: 'text-coral', stat: '6 indices' },
  { to: 'analytics', icon: BarChart3, title: 'Analytics', text: 'Decades of climate history compared with what is happening now.', color: 'text-violet', stat: '30 years' },
]

const cities = [
  ['Tokyo', 14, 'Clear'], ['London', 8, 'Drizzle'], ['New York', 6, 'Windy'], ['Sydney', 27, 'Sunny'],
  ['Lagos', 31, 'Humid'], ['Reykjavík', -2, 'Snow'], ['Mumbai', 30, 'Haze'], ['Paris', 9, 'Cloudy'],
  ['Dubai', 29, 'Clear'], ['São Paulo', 24, 'Storms'],
]

function MarqueeStrip() {
  return (
    <section className="border-y border-line bg-ink-2/60 py-4">
      <div className="flex overflow-hidden">
        <div className="anim-marquee flex shrink-0 gap-12 pr-12">
          {[...cities, ...cities].map(([n, t, c], i) => (
            <div key={i} className="flex items-center gap-3 whitespace-nowrap font-mono text-sm">
              <span className="text-mist">{n}</span>
              <span className="text-frost">{t}°</span>
              <span className="text-pulse/70">{c}</span>
              <span className="text-line">/</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <Eyebrow>One atmosphere, four lenses</Eyebrow>
          <h2 className="mt-4 max-w-2xl font-display text-5xl leading-none md:text-6xl">
            Everything the air is telling you, <em className="text-mist">decoded.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-sm text-mist">Each view is tuned for a different question — from “do I need a jacket?” to “is it safe to run?”</p>
        </Reveal>
      </div>
      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.08}>
            <motion.a
              href={href(f.to)}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="glass group relative flex h-full min-h-72 flex-col overflow-hidden rounded-3xl p-6"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-current opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20" />
              <div className="flex items-center justify-between">
                <f.icon className={`h-7 w-7 ${f.color}`} strokeWidth={1.5} />
                <span className="font-mono text-[11px] text-mist">{f.stat}</span>
              </div>
              <h3 className="mt-auto pt-16 font-display text-3xl">{f.title}</h3>
              <p className="mt-2 text-sm text-mist">{f.text}</p>
              <div className="mt-5 flex items-center gap-1 text-sm text-frost/80 group-hover:text-pulse">
                Explore <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </motion.a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function StatsSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-28">
      <Card className="relative overflow-hidden !p-10 md:!p-14">
        <div className="anim-drift absolute -right-20 -top-20 h-80 w-80 rounded-full bg-pulse/10 blur-3xl" />
        <div className="relative grid gap-10 md:grid-cols-4">
          {[
            { v: 40, s: 'k+', l: 'Weather stations' },
            { v: 98.2, s: '%', l: 'Next-hour accuracy', d: 1 },
            { v: 60, s: 's', l: 'Refresh interval' },
            { v: 2.4, s: 'M', l: 'Daily active users', d: 1 },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-6xl">
                <Counter to={s.v} decimals={s.d} />
                <span className="text-pulse">{s.s}</span>
              </div>
              <div className="mt-2 text-sm text-mist">{s.l}</div>
            </div>
          ))}
        </div>
      </Card>
    </section>
  )
}

function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-28 text-center">
      <Reveal>
        <h2 className="mx-auto max-w-3xl font-display text-5xl leading-none md:text-7xl">
          Stop guessing. <em className="text-gradient">Start sensing.</em>
        </h2>
        <a
          href={href('analytics')}
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-frost px-7 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
        >
          Open your climate dashboard <ArrowRight className="h-4 w-4" />
        </a>
      </Reveal>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <FeaturesSection />
      <StatsSection />
      <CtaSection />
    </>
  )
}
