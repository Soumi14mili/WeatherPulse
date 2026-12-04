import { AnimatePresence, motion } from 'framer-motion'
import { Check, Globe2, Landmark, Loader2, MapPin, Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { indiaPlaces, townPlace, worldPlaces } from '../locations'
import { useWeather } from '../weather'
import { skySwatch } from './WeatherScene'

function useTownSearch(q) {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    if (q.trim().length < 2) {
      setResults([])
      return
    }
    const ctl = new AbortController()
    setLoading(true)
    const t = setTimeout(() => {
      fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q.trim())}&count=12&language=en&format=json&countryCode=IN`, { signal: ctl.signal })
        .then((r) => r.json())
        .then((d) => setResults(d.results ?? []))
        .catch(() => {})
        .finally(() => !ctl.signal.aborted && setLoading(false))
    }, 280)
    return () => {
      clearTimeout(t)
      ctl.abort()
    }
  }, [q])
  return { results, loading }
}

function Thumb({ p, size = 'h-12 w-12' }) {
  return (
    <span className={`relative shrink-0 overflow-hidden rounded-xl ${size}`} style={{ background: skySwatch(p.fallback.sky, true) }}>
      <img src={p.thumb} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
    </span>
  )
}

function PlaceCard({ p, active, onPick, i }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(i * 0.015, 0.4) }}
      onClick={onPick}
      className={`group flex items-center gap-3 rounded-2xl p-2 pr-3 text-left transition-colors ${active ? 'bg-pulse/10 ring-1 ring-pulse/40' : 'hover:bg-white/[0.05]'}`}
    >
      <Thumb p={p} />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-sm font-semibold">
          <span className="truncate">{p.name}</span>
          {active && <Check className="h-3.5 w-3.5 shrink-0 text-pulse" />}
        </span>
        <span className="block truncate text-xs text-mist">{p.region.replace(/, IN$/, '')}</span>
        <span className="mt-0.5 block truncate text-[11px] text-mist/60">{p.landmark}</span>
      </span>
    </motion.button>
  )
}
