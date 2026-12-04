import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion'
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
