import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight, Search, Cloud, CloudFog, CloudLightning, CloudMoon, CloudRain, CloudSnow, CloudSun, Droplets, Gauge, Leaf, Loader2, MapPin, Moon, Radio, Sun, Wind,
} from 'lucide-react'
import { useRef } from 'react'
import { Area, AreaChart, ResponsiveContainer } from 'recharts'
import { aqiLevel } from '../data'
import { featuredIds, places, skyMeta } from '../locations'
import { href } from '../router'
import { useWeather } from '../weather'
import { Card, Counter, Eyebrow } from './ui'
import { SkyBackdrop, WeatherFront, landmarkFilter, skySwatch } from './WeatherScene'

const skyIcon = (sky, day) =>
  ({
    clear: day ? { I: Sun, c: '#fbbf24' } : { I: Moon, c: '#e6edf7' },
    partly: day ? { I: CloudSun, c: '#fbbf24' } : { I: CloudMoon, c: '#e6edf7' },
    cloudy: { I: Cloud, c: '#cbd5e1' },
    fog: { I: CloudFog, c: '#cbd5e1' },
    rain: { I: CloudRain, c: '#7cc4ff' },
    snow: { I: CloudSnow, c: '#e0f2fe' },
    storm: { I: CloudLightning, c: '#a78bfa' },
  })[sky]

const skies = Object.keys(skyMeta)

function HeroSceneLayers({ place, sky, isDay, preview, drizzle, skyY, imgY, imgScale }) {
  return (
    <>
      {/* Live sky (behind the landmark) */}
      <motion.div style={{ y: skyY }} className="absolute inset-0 scale-110">
        <SkyBackdrop sky={sky} isDay={isDay} />
      </motion.div>

      {/* Landmark cut-out with transparent sky */}
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0 origin-bottom">
        <AnimatePresence>
          <motion.img
            key={place.id}
            src={place.image}
            alt={`${place.landmark}, ${place.name}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover object-bottom transition-[filter] duration-[1600ms]"
            style={{ filter: landmarkFilter(sky, isDay) }}
          />
        </AnimatePresence>
      </motion.div>

      <WeatherFront sky={sky} isDay={isDay} drizzle={!preview && drizzle} />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,19,0.45)_0%,transparent_22%,transparent_62%,#060a13_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/25 to-transparent" />
    </>
  )
}

function HeroLocationBar({ place, featured, sky, isDay, setPlace, setPickerOpen }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mt-10">
      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist">Choose a location</div>
      <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-2">
        <button
          onClick={() => setPickerOpen(true)}
          className="flex shrink-0 items-center gap-2 rounded-full bg-pulse/15 py-1 pl-1 pr-3.5 text-sm font-medium text-pulse ring-1 ring-pulse/30 transition-colors hover:bg-pulse/25"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-pulse/20">
            <Search className="h-3.5 w-3.5" />
          </span>
          All of India
        </button>
        {featured.map((p) => {
          const active = p.id === place.id
          return (
            <button
              key={p.id}
              onClick={() => setPlace(p)}
              className={`group relative flex shrink-0 items-center gap-2 rounded-full py-1 pl-1 pr-3.5 text-sm transition-colors ${
                active ? 'text-ink' : 'glass text-frost/80 hover:text-frost'
              }`}
            >
              {active && <motion.span layoutId="city-pill" className="absolute inset-0 rounded-full bg-frost" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <img
                src={p.thumb}
                alt=""
                className="relative h-7 w-7 rounded-full object-cover"
                style={{ background: active ? skySwatch(sky, isDay) : skySwatch(p.fallback.sky, true) }}
              />
              <span className="relative font-medium">{p.name}</span>
            </button>
          )
        })}
      </div>
    </motion.div>
  )
}
