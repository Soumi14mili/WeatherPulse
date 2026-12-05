import { motion } from 'framer-motion'
import { Droplets, Eye, Gauge, Sunrise, Sunset, Thermometer, Umbrella, Wind } from 'lucide-react'
import { useState } from 'react'
import { Area, AreaChart, Bar as RBar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Bar, Card, Counter, PageHeader, Reveal, WeatherIcon, axisProps, tooltipStyle } from '../components/ui'
import { current, daily, hourly } from '../data'

const tabs = [
  { id: 'temp', label: 'Temperature' },
  { id: 'rain', label: 'Precipitation' },
  { id: 'wind', label: 'Wind' },
]

function HourlyForecastCard({ tab, setTab }) {
  return (
    <Reveal>
      <Card className="!p-6 md:!p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist">Next 24 hours</div>
            <div className="mt-1 font-display text-3xl">
              {tab === 'temp' ? 'Gentle curve, peak 20° at 3pm' : tab === 'rain' ? 'Showers possible overnight' : 'Breezy afternoon gusts'}
            </div>
          </div>
          <div className="flex gap-1 rounded-full bg-white/[0.03] p-1 ring-1 ring-line">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`relative rounded-full px-4 py-1.5 text-sm ${tab === t.id ? 'text-ink' : 'text-mist hover:text-frost'}`}
              >
                {tab === t.id && <motion.span layoutId="fc-tab" className="absolute inset-0 rounded-full bg-frost" />}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="mt-8 h-72">
          <ResponsiveContainer width="100%" height="100%">
            {tab === 'rain' ? (
              <BarChart data={hourly}>
                <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.08)" />
                <XAxis dataKey="label" {...axisProps} interval={2} />
                <YAxis {...axisProps} unit="%" width={40} />
                <Tooltip {...tooltipStyle} cursor={{ fill: 'rgba(124,196,255,0.06)' }} />
                <RBar dataKey="rain" fill="#7cc4ff" radius={[6, 6, 0, 0]} animationDuration={1200} />
              </BarChart>
            ) : (
              <AreaChart data={hourly}>
                <defs>
                  <linearGradient id="fcArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={tab === 'temp' ? '#fbbf24' : '#5eead4'} stopOpacity={0.45} />
                    <stop offset="100%" stopColor={tab === 'temp' ? '#fbbf24' : '#5eead4'} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.08)" />
                <XAxis dataKey="label" {...axisProps} interval={2} />
                <YAxis {...axisProps} width={40} unit={tab === 'temp' ? '°' : ''} domain={['dataMin - 2', 'dataMax + 2']} />
                <Tooltip {...tooltipStyle} />
                {tab === 'temp' && (
                  <Area dataKey="feels" type="monotone" stroke="#94a3b8" strokeDasharray="4 4" fill="transparent" strokeWidth={1.5} name="Feels like" />
                )}
                <Area
                  key={tab}
                  dataKey={tab === 'temp' ? 'temp' : 'wind'}
                  name={tab === 'temp' ? 'Temp' : 'Wind km/h'}
                  type="monotone"
                  stroke={tab === 'temp' ? '#fbbf24' : '#5eead4'}
                  strokeWidth={2.5}
                  fill="url(#fcArea)"
                  animationDuration={1200}
                />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
        {/* Hour strip */}
        <div className="-mx-2 mt-6 flex gap-2 overflow-x-auto pb-2">
          {hourly.slice(0, 16).map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className={`flex min-w-16 flex-col items-center gap-2 rounded-2xl px-3 py-3 ${i === 0 ? 'bg-pulse/10 ring-1 ring-pulse/30' : 'bg-white/[0.02]'}`}
            >
              <span className="font-mono text-[11px] text-mist">{h.label}</span>
              <WeatherIcon icon={h.rain > 35 ? 'rain' : h.hour > 6 && h.hour < 18 ? 'cloud-sun' : 'cloud'} className="h-5 w-5" />
              <span className="text-sm font-semibold">{Math.round(h.temp)}°</span>
            </motion.div>
          ))}
        </div>
      </Card>
    </Reveal>
  )
}

function TenDayCard({ selected, setSelected }) {
  const minT = Math.min(...daily.map((d) => d.low))
  const maxT = Math.max(...daily.map((d) => d.high))

  return (
    <Reveal>
      <Card className="!p-3 md:!p-4">
        <div className="px-4 pb-2 pt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mist">10-day outlook</div>
        {daily.map((d, i) => {
          const left = ((d.low - minT) / (maxT - minT)) * 100
          const width = ((d.high - d.low) / (maxT - minT)) * 100
          return (
            <motion.button
              key={d.date}
              onClick={() => setSelected(i)}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`grid w-full grid-cols-[4.5rem_2rem_1fr_auto] items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-colors md:grid-cols-[5rem_2rem_10rem_1fr_auto] ${
                selected === i ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
              }`}
            >
              <div>
                <div className="text-sm font-semibold">{d.day}</div>
                <div className="font-mono text-[10px] text-mist">{d.date}</div>
              </div>
              <WeatherIcon icon={d.icon} />
              <div className="hidden text-sm text-mist md:block">{d.summary}</div>
              <div className="flex items-center gap-3">
                <span className="w-7 text-right font-mono text-xs text-mist">{d.low}°</span>
                <div className="relative h-1.5 flex-1 rounded-full bg-white/5">
                  <motion.div
                    className="absolute h-full rounded-full bg-gradient-to-r from-sky via-pulse to-ember"
                    style={{ left: `${left}%` }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${width}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.05 }}
                  />
                </div>
                <span className="w-7 font-mono text-xs">{d.high}°</span>
              </div>
              <div className={`flex w-12 items-center justify-end gap-1 font-mono text-xs ${d.rain > 50 ? 'text-sky' : 'text-mist/60'}`}>
                <Umbrella className="h-3 w-3" />
                {d.rain}%
              </div>
            </motion.button>
          )
        })}
      </Card>
    </Reveal>
  )
}
