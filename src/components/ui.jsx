import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import { Cloud, CloudDrizzle, CloudLightning, CloudRain, CloudSun, Sun } from 'lucide-react'
import { useEffect, useRef } from 'react'

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Card({ children, className = '' }) {
  return <div className={`glass rounded-3xl p-6 ${className}`}>{children}</div>
}

export function Eyebrow({ children, color = 'text-pulse' }) {
  return (
    <div className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] ${color}`}>
      <span className="relative flex h-1.5 w-1.5">
        <span className="anim-ping-ring absolute inset-0 rounded-full bg-current" />
        <span className="relative h-1.5 w-1.5 rounded-full bg-current" />
      </span>
      {children}
    </div>
  )
}

export function PageHeader({ eyebrow, title, accent, sub }) {
  return (
    <header className="relative pt-36 pb-12">
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">
          {title} <em className="text-gradient">{accent}</em>
        </h1>
      </Reveal>
      <Reveal delay={0.16}>
        <p className="mt-5 max-w-xl text-base text-mist md:text-lg">{sub}</p>
      </Reveal>
    </header>
  )
}

export function Counter({ to, decimals = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const mv = useMotionValue(0)
  const text = useTransform(mv, (v) => v.toFixed(decimals))
  useEffect(() => {
    if (inView) {
      const c = animate(mv, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1] })
      return c.stop
    }
  }, [inView, to, mv])
  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  )
}

export function Bar({ pct, color, delay = 0 }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
      <motion.div
        className="h-full rounded-full"
        style={{ background: color, boxShadow: `0 0 12px ${color}` }}
        initial={{ width: 0 }}
        whileInView={{ width: `${Math.min(100, pct)}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}

export function WeatherIcon({ icon, className = 'h-6 w-6' }) {
  const map = {
    sun: <Sun className={`${className} text-ember`} />,
    'cloud-sun': <CloudSun className={`${className} text-ember`} />,
    cloud: <Cloud className={`${className} text-mist`} />,
    rain: <CloudRain className={`${className} text-sky`} />,
    drizzle: <CloudDrizzle className={`${className} text-sky`} />,
    storm: <CloudLightning className={`${className} text-violet`} />,
  }
  return map[icon] ?? map['cloud-sun']
}

export const tooltipStyle = {
  contentStyle: {
    background: 'rgba(11,18,32,0.92)',
    border: '1px solid rgba(148,163,184,0.18)',
    borderRadius: 14,
    color: '#e6edf7',
    fontFamily: 'JetBrains Mono',
    fontSize: 12,
    backdropFilter: 'blur(12px)',
  },
  labelStyle: { color: '#94a3b8' },
  cursor: { stroke: 'rgba(94,234,212,0.35)', strokeWidth: 1 },
}

export const axisProps = {
  stroke: 'transparent',
  tick: { fill: '#64748b', fontSize: 11, fontFamily: 'JetBrains Mono' },
  tickLine: false,
  axisLine: false,
}
