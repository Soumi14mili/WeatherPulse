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

export function LocationPicker() {
  const { pickerOpen, setPickerOpen, place, setPlace } = useWeather()
  const [q, setQ] = useState('')
  const [tab, setTab] = useState('india')
  const input = useRef(null)
  const { results, loading } = useTownSearch(q)

  useEffect(() => {
    if (!pickerOpen) return
    setQ('')
    const t = setTimeout(() => input.current?.focus(), 60)
    const onKey = (e) => e.key === 'Escape' && setPickerOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [pickerOpen, setPickerOpen])

  const needle = q.trim().toLowerCase()
  const matches = useMemo(
    () => (needle ? [...indiaPlaces, ...worldPlaces].filter((p) => `${p.name} ${p.region} ${p.landmark}`.toLowerCase().includes(needle)) : []),
    [needle],
  )
  // Hide geocoder hits that duplicate a landmark city.
  const towns = results.filter((r) => !matches.some((m) => m.name.toLowerCase() === r.name.toLowerCase()))
  const list = tab === 'india' ? indiaPlaces : worldPlaces

  return (
    <AnimatePresence>
      {pickerOpen && (
        <motion.div className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-[8vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/70 backdrop-blur-md" onClick={() => setPickerOpen(false)} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Choose a location"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="glass relative flex max-h-[84vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-ink-2/90 shadow-2xl shadow-black/60"
          >
            {/* Search */}
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              <Search className="h-5 w-5 text-mist" />
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search any city or town in India…"
                className="flex-1 bg-transparent text-base text-frost placeholder:text-mist/60 focus:outline-none"
              />
              {loading && <Loader2 className="h-4 w-4 animate-spin text-mist" />}
              <button onClick={() => setPickerOpen(false)} aria-label="Close" className="grid h-8 w-8 place-items-center rounded-full text-mist hover:bg-white/10 hover:text-frost">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-4 md:p-5">
              {needle ? (
                <>
                  {matches.length > 0 && (
                    <section>
                      <h3 className="mb-2 flex items-center gap-2 px-1 font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                        <Landmark className="h-3 w-3" /> Landmark cities
                      </h3>
                      <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
                        {matches.map((p, i) => (
                          <PlaceCard key={p.id} p={p} i={i} active={p.id === place.id} onPick={() => setPlace(p)} />
                        ))}
                      </div>
                    </section>
                  )}
                  <section className={matches.length ? 'mt-5' : ''}>
                    <h3 className="mb-2 flex items-center gap-2 px-1 font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                      <MapPin className="h-3 w-3" /> Towns & cities across India
                    </h3>
                    {towns.length === 0 && !loading && <p className="px-1 py-6 text-sm text-mist">No towns found for “{q}”. Try another spelling.</p>}
                    <div className="grid gap-1 sm:grid-cols-2">
                      {towns.map((t, i) => {
                        const tp = townPlace(t)
                        return (
                          <motion.button
                            key={t.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.02 }}
                            onClick={() => setPlace(tp)}
                            className={`flex items-center gap-3 rounded-2xl p-2 pr-3 text-left hover:bg-white/[0.05] ${tp.id === place.id ? 'bg-pulse/10 ring-1 ring-pulse/40' : ''}`}
                          >
                            <Thumb p={tp} size="h-10 w-10" />
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-semibold">{t.name}</span>
                              <span className="block truncate text-xs text-mist">{[t.admin2, t.admin1].filter(Boolean).join(', ')}</span>
                            </span>
                            <span className="hidden shrink-0 text-right text-[10px] leading-tight text-mist/60 sm:block">
                              near {tp.borrowedFrom}
                              <br />
                              {tp.landmark}
                            </span>
                          </motion.button>
                        )
                      })}
                    </div>
                  </section>
                </>
              ) : (
                <>
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div className="flex gap-1 rounded-full bg-white/[0.03] p-1 ring-1 ring-line">
                      {[
                        ['india', `India · ${indiaPlaces.length}`, Landmark],
                        ['world', `World · ${worldPlaces.length}`, Globe2],
                      ].map(([id, label, I]) => (
                        <button key={id} onClick={() => setTab(id)} className={`relative flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm ${tab === id ? 'text-ink' : 'text-mist hover:text-frost'}`}>
                          {tab === id && <motion.span layoutId="picker-tab" className="absolute inset-0 rounded-full bg-frost" />}
                          <I className="relative h-3.5 w-3.5" />
                          <span className="relative font-medium">{label}</span>
                        </button>
                      ))}
                    </div>
                    <p className="hidden text-xs text-mist md:block">
                      {tab === 'india' ? 'Every state & UT capital. Search to find any other town.' : 'Iconic skylines around the globe.'}
                    </p>
                  </div>
                  <div key={tab} className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
                    {list.map((p, i) => (
                      <PlaceCard key={p.id} p={p} i={i} active={p.id === place.id} onPick={() => setPlace(p)} />
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
