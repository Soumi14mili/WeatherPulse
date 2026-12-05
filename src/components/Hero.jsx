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
