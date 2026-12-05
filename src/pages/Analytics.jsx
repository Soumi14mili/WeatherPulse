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
