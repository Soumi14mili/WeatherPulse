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

function HeroLiveCard({ place, live, loading, sky, isDay, preview, setPreview, setPickerOpen }) {
  const { I: Icon, c: iconColor } = skyIcon(sky, isDay)
  const meta = skyMeta[sky]
  const aqi = live?.aqi ?? null
  const lvl = aqiLevel(aqi ?? 0)
  const stroke = isDay ? (sky === 'clear' || sky === 'partly' ? '#fbbf24' : '#5eead4') : '#a5b4fc'

  return (
    <motion.div initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}>
      <Card className="bg-ink/45 !p-7">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-sm text-mist">
              <MapPin className="h-3.5 w-3.5 text-pulse" /> {place.landmark}
              {place.borrowedFrom && <span className="text-mist/60">· near {place.borrowedFrom}</span>}
            </div>
            <button onClick={() => setPickerOpen(true)} className="group mt-1 text-left text-lg font-semibold">
              <span className="underline decoration-line decoration-dashed underline-offset-4 group-hover:decoration-pulse">{place.name}</span>{' '}
              <span className="font-normal text-mist">· {place.region}</span>
            </button>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${sky}-${isDay}`}
              initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            >
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
                <Icon className="h-12 w-12" strokeWidth={1.4} style={{ color: iconColor, filter: `drop-shadow(0 0 16px ${iconColor}88)` }} />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-4 flex items-end gap-3">
          <span className="font-display text-8xl leading-none">
            {live ? <Counter to={live.temp} /> : '--'}°
          </span>
          <div className="pb-3 text-sm text-mist">
            <div className="flex items-center gap-1.5 text-frost">
              {meta.label}
              {loading && <Loader2 className="h-3.5 w-3.5 animate-spin text-mist" />}
            </div>
            {live ? `H ${live.high}° · L ${live.low}° · Feels ${live.feels}°` : 'Loading…'}
          </div>
        </div>

        <div className="-mx-2 mt-4 h-16">
          {live && (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={live.hourly} key={place.id}>
                <defs>
                  <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={stroke} stopOpacity={0.5} />
                    <stop offset="100%" stopColor={stroke} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area dataKey="temp" type="monotone" stroke={stroke} strokeWidth={2} fill="url(#heroArea)" animationDuration={1600} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2 border-t border-line pt-4 text-center">
          {[
            { i: Droplets, v: live ? `${live.humidity}%` : '--', l: 'Humidity' },
            { i: Wind, v: live ? `${live.wind}` : '--', l: 'km/h' },
            { i: Gauge, v: live ? `${live.uv}` : '--', l: 'UV' },
            { i: Leaf, v: aqi != null ? `${aqi}` : '--', l: 'AQI', c: aqi != null ? lvl.color : undefined },
          ].map(({ i: I, v, l, c }) => (
            <div key={l}>
              <I className="mx-auto h-4 w-4 text-mist" style={c ? { color: c } : undefined} />
              <div className="mt-1.5 font-mono text-sm">{v}</div>
              <div className="text-[10px] uppercase tracking-wider text-mist/70">{l}</div>
            </div>
          ))}
        </div>

        {/* Condition preview */}
        <div className="mt-5 border-t border-line pt-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">Sky animation</span>
            <button
              onClick={() => setPreview(null)}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                preview ? 'text-mist hover:text-frost' : 'bg-pulse/15 text-pulse'
              }`}
            >
              <Radio className="h-3 w-3" /> Live
            </button>
          </div>
          <div className="mt-3 grid grid-cols-7 gap-1">
            {skies.map((s) => {
              const { I } = skyIcon(s, true)
              const active = preview === s
              return (
                <button
                  key={s}
                  title={skyMeta[s].label}
                  aria-label={`Preview ${skyMeta[s].label}`}
                  onClick={() => setPreview(s)}
                  className={`grid h-9 place-items-center rounded-xl transition-colors ${active ? 'bg-frost text-ink' : 'bg-white/[0.04] text-mist hover:bg-white/10 hover:text-frost'}`}
                >
                  <I className="h-4 w-4" />
                </button>
              )
            })}
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

export function Hero() {
  const { place, setPlace, setPickerOpen, live, loading, preview, setPreview, sky, isDay } = useWeather()
  const featured = [place, ...featuredIds.filter((id) => id !== place.id).map((id) => places.find((p) => p.id === id))].slice(0, 6)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const skyY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const meta = skyMeta[sky]

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
      <HeroSceneLayers
        place={place}
        sky={sky}
        isDay={isDay}
        preview={preview}
        drizzle={live?.drizzle}
        skyY={skyY}
        imgY={imgY}
        imgScale={imgScale}
      />

      <motion.div style={{ opacity: fade }} className="relative mx-auto grid min-h-[100svh] max-w-7xl items-end gap-10 px-6 pb-14 pt-32 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Eyebrow>
              {live?.source === 'live' ? 'Live' : 'Demo'} · {place.name} · {meta.label}
            </Eyebrow>
          </motion.div>
          <h1 className="mt-6 font-display text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.88] tracking-tight">
            {['Feel', 'the', 'sky’s'].map((w, i) => (
              <motion.span
                key={w}
                className="mr-[0.22em] inline-block"
                initial={{ opacity: 0, y: 60, rotate: 4 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            ))}
            <br />
            <motion.em
              className="text-gradient inline-block pr-2"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              every pulse.
            </motion.em>
          </h1>
          <AnimatePresence mode="wait">
            <motion.p
              key={`${place.id}-${sky}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="mt-6 max-w-lg text-lg text-frost/80"
            >
              {meta.tagline} over the {place.landmark}
              {place.borrowedFrom ? `, ${place.borrowedFrom}` : ''}. Forecasts, air quality and health insights for {place.name}, fused into one living dashboard.
            </motion.p>
          </AnimatePresence>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }} className="mt-8 flex flex-wrap gap-3">
            <a
              href={href('forecast')}
              className="group inline-flex items-center gap-2 rounded-full bg-pulse px-6 py-3 text-sm font-semibold text-ink shadow-[0_0_40px] shadow-pulse/40 transition-transform hover:scale-[1.03]"
            >
              See the forecast <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href={href('air')} className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium hover:bg-white/10">
              Check air quality
            </a>
          </motion.div>

          <HeroLocationBar
            place={place}
            featured={featured}
            sky={sky}
            isDay={isDay}
            setPlace={setPlace}
            setPickerOpen={setPickerOpen}
          />
        </div>

        <HeroLiveCard
          place={place}
          live={live}
          loading={loading}
          sky={sky}
          isDay={isDay}
          preview={preview}
          setPreview={setPreview}
          setPickerOpen={setPickerOpen}
        />
      </motion.div>
    </section>
  )
}
