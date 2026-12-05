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
