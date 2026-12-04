import { AnimatePresence, motion } from 'framer-motion'
import { useMemo } from 'react'

/*
 * The hero is composited in three layers:
 *   <SkyBackdrop/>  – gradient sky, sun/moon/stars, clouds, lightning bolts (behind the landmark)
 *   landmark photo  – a cut-out with a transparent sky, graded with landmarkFilter()
 *   <WeatherFront/> – rain, snow, fog banks and lightning flashes (in front of the landmark)
 */

const rand = (seed) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

function mood(sky, isDay) {
  if (!isDay) {
    const clearish = sky === 'clear' || sky === 'partly'
    return clearish
      ? { key: 'night-clear', sky: 'linear-gradient(180deg,#030614 0%,#0a1433 45%,#1d2f5e 80%,#3a4a7a 100%)', horizon: 'rgba(120,140,220,0.25)' }
      : sky === 'storm'
        ? { key: 'night-storm', sky: 'linear-gradient(180deg,#020308 0%,#0a0d18 55%,#1a1d2e 100%)', horizon: 'rgba(80,90,140,0.2)' }
        : { key: 'night-overcast', sky: 'linear-gradient(180deg,#0b0f1a 0%,#161c2b 55%,#2a3142 100%)', horizon: 'rgba(160,140,120,0.18)' }
  }
  return {
    clear: { key: 'clear', sky: 'linear-gradient(180deg,#1f63c2 0%,#3f8ee0 35%,#8cc5f2 70%,#f5dcae 100%)', horizon: 'rgba(255,214,150,0.55)' },
    partly: { key: 'partly', sky: 'linear-gradient(180deg,#2c6bb5 0%,#5a97d6 40%,#a9cdec 75%,#ece3cf 100%)', horizon: 'rgba(255,230,190,0.4)' },
    cloudy: { key: 'cloudy', sky: 'linear-gradient(180deg,#4f5b6b 0%,#6f7b8b 45%,#9aa4b0 80%,#b8bec6 100%)', horizon: 'rgba(220,225,230,0.25)' },
    fog: { key: 'fog', sky: 'linear-gradient(180deg,#9aa5b1 0%,#bcc5cd 50%,#d6dbe0 100%)', horizon: 'rgba(235,238,241,0.5)' },
    rain: { key: 'rain', sky: 'linear-gradient(180deg,#1f2935 0%,#334050 45%,#55616f 85%,#6d7783 100%)', horizon: 'rgba(170,185,200,0.2)' },
    snow: { key: 'snow', sky: 'linear-gradient(180deg,#7d8ea2 0%,#a9b7c6 45%,#d3dbe3 85%,#e9edf2 100%)', horizon: 'rgba(245,248,252,0.45)' },
    storm: { key: 'storm', sky: 'linear-gradient(180deg,#07090f 0%,#141a28 40%,#262d40 80%,#3b3f52 100%)', horizon: 'rgba(130,120,170,0.25)' },
  }[sky]
}

/** Small sky swatch used behind city thumbnails. */
export function skySwatch(sky, isDay) {
  return mood(sky, isDay).sky
}

/* ---------- sky elements ---------- */

function Sun({ dim = false }) {
  return (
    <div className="absolute right-[8%] top-[8%] h-[38vw] max-h-[560px] w-[38vw] max-w-[560px] -translate-y-1/4 translate-x-1/4">
      <div
        className="anim-spin-slow absolute inset-0 rounded-full mix-blend-screen"
        style={{
          opacity: dim ? 0.25 : 0.5,
          background: 'repeating-conic-gradient(from 0deg, rgba(255,236,190,0.45) 0deg 3deg, transparent 3deg 14deg)',
          maskImage: 'radial-gradient(circle, black 8%, transparent 62%)',
          WebkitMaskImage: 'radial-gradient(circle, black 8%, transparent 62%)',
        }}
      />
      <motion.div
        className="absolute inset-[18%] rounded-full mix-blend-screen"
        style={{ background: 'radial-gradient(circle, rgba(255,250,230,1) 0%, rgba(255,226,160,0.75) 12%, rgba(255,200,110,0.25) 35%, transparent 65%)' }}
        animate={{ scale: [1, 1.06, 1], opacity: dim ? [0.55, 0.7, 0.55] : [0.9, 1, 0.9] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute left-1/2 top-1/2 h-[9%] w-[9%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fffaf0] shadow-[0_0_60px_25px_rgba(255,240,200,0.8)]" />
    </div>
  )
}

function Moon() {
  return (
    <div className="absolute right-[14%] top-[14%]">
      <div className="h-20 w-20 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fffdf5,#e8e4d6_60%,#cfc9b6)] shadow-[0_0_90px_30px_rgba(230,230,255,0.22)]" />
      <div className="absolute left-5 top-6 h-3 w-3 rounded-full bg-black/10" />
      <div className="absolute left-11 top-11 h-2 w-2 rounded-full bg-black/10" />
    </div>
  )
}

function Stars() {
  const stars = useMemo(
    () => Array.from({ length: 120 }, (_, i) => ({ l: rand(i) * 100, t: rand(i + 1) * 60, z: 1 + rand(i + 2) * 1.8, d: -rand(i + 3) * 4, s: 2 + rand(i + 4) * 3 })),
    [],
  )
  return (
    <>
      {stars.map((s, i) => (
        <span key={i} className="anim-twinkle absolute rounded-full bg-white" style={{ left: `${s.l}%`, top: `${s.t}%`, width: s.z, height: s.z, animationDelay: `${s.d}s`, animationDuration: `${s.s}s` }} />
      ))}
      <span className="anim-shooting absolute left-[20%] top-[12%] h-px w-32 bg-gradient-to-r from-transparent to-white" />
    </>
  )
}

/** A cumulus cloud built from overlapping soft puffs. */
function Cloud({ color, shade, w }) {
  const puffs = [
    [0, 45, 42], [22, 22, 52], [46, 12, 58], [68, 26, 48], [86, 44, 36], [30, 48, 46], [58, 46, 50],
  ]
  return (
    <div className="relative" style={{ width: w, height: w * 0.42 }}>
      {puffs.map(([x, y, s], i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${x - 6}%`,
            top: `${y - 14}%`,
            width: `${s}%`,
            aspectRatio: '1',
            background: `radial-gradient(circle at 50% 35%, ${color} 0%, ${color} 40%, ${shade} 75%, transparent 76%)`,
            filter: 'blur(6px)',
          }}
        />
      ))}
    </div>
  )
}

function CloudLayer({ count, color, shade, opacity, top = 50, speed = 1, seed = 0 }) {
  const clouds = useMemo(
    () => Array.from({ length: count }, (_, i) => ({ t: rand(i + seed) * top, w: 260 + rand(i + seed + 1) * 420, s: (70 + rand(i + seed + 2) * 80) / speed, d: -rand(i + seed + 3) * 150, o: opacity * (0.6 + rand(i + seed + 4) * 0.4) })),
    [count, top, speed, seed, opacity],
  )
  return (
    <>
      {clouds.map((c, i) => (
        <div key={i} className="anim-cloud absolute left-0" style={{ top: `${c.t}%`, opacity: c.o, animationDuration: `${c.s}s`, animationDelay: `${c.d}s` }}>
          <Cloud color={color} shade={shade} w={c.w} />
        </div>
      ))}
    </>
  )
}

/** Heavy, flat overcast deck for rain/storm/cloudy. */
function CloudDeck({ color, opacity }) {
  return (
    <div className="absolute inset-x-0 top-0 h-[55%]" style={{ opacity }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="anim-fog absolute -left-1/4 h-full w-[150%] blur-2xl"
          style={{
            top: `${i * -12}%`,
            background: `radial-gradient(ellipse 30% 40% at 20% 40%, ${color}, transparent), radial-gradient(ellipse 35% 45% at 55% 30%, ${color}, transparent), radial-gradient(ellipse 30% 40% at 85% 45%, ${color}, transparent)`,
            animationDuration: `${40 + i * 15}s`,
            animationDirection: i % 2 ? 'reverse' : 'normal',
          }}
        />
      ))}
    </div>
  )
}

function Bolts() {
  return (
    <>
      <div className="anim-sky-flash absolute inset-0 bg-[radial-gradient(ellipse_at_60%_20%,rgba(200,215,255,0.9),rgba(140,160,255,0.25)_50%,transparent_75%)]" />
      <svg className="anim-bolt absolute left-[62%] top-0 h-[62%] w-auto" viewBox="0 0 80 320" fill="none">
        <path d="M44 0 L30 90 L46 94 L22 190 L38 194 L14 320 M30 90 L12 140 M22 190 L52 238" stroke="#f2f6ff" strokeWidth="2.5" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 8px #b7d0ff) drop-shadow(0 0 26px #7ca6ff)' }} />
      </svg>
      <svg className="anim-bolt-2 absolute left-[24%] top-0 h-[45%] w-auto" viewBox="0 0 60 240" fill="none">
        <path d="M30 0 L20 70 L34 74 L16 150 L28 152 L10 240" stroke="#f2f6ff" strokeWidth="2" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 8px #b7d0ff) drop-shadow(0 0 22px #7ca6ff)' }} />
      </svg>
    </>
  )
}

export function SkyBackdrop({ sky, isDay }) {
  const m = mood(sky, isDay)
  return (
    <div className="absolute inset-0 overflow-hidden">
      <AnimatePresence>
        <motion.div
          key={`${m.key}-${sky}`}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
        >
          <div className="absolute inset-0" style={{ background: m.sky }} />
          <div className="absolute inset-x-0 bottom-[25%] h-[35%]" style={{ background: `radial-gradient(ellipse 70% 100% at 50% 100%, ${m.horizon}, transparent 70%)` }} />

          {!isDay && (sky === 'clear' || sky === 'partly') && (
            <>
              <Stars />
              <Moon />
            </>
          )}
          {isDay && sky === 'clear' && <Sun />}
          {isDay && sky === 'partly' && <Sun dim />}
          {isDay && sky === 'snow' && <div className="absolute right-[18%] top-[10%] h-40 w-40 rounded-full bg-white/40 blur-3xl" />}
          {isDay && sky === 'fog' && <div className="absolute right-[20%] top-[12%] h-32 w-32 rounded-full bg-white/70 blur-2xl" />}

          {sky === 'clear' && isDay && <CloudLayer count={2} color="#ffffff" shade="#e9f1fb" opacity={0.55} top={30} speed={0.6} />}
          {sky === 'partly' && <CloudLayer count={7} color={isDay ? '#ffffff' : '#3a4566'} shade={isDay ? '#d4e0ee' : '#232b44'} opacity={0.95} top={45} />}
          {sky === 'cloudy' && (
            <>
              <CloudDeck color={isDay ? '#c9d0d8' : '#2b3242'} opacity={0.9} />
              <CloudLayer count={9} color={isDay ? '#e2e6ea' : '#30384a'} shade={isDay ? '#a8b1bc' : '#1d2330'} opacity={0.9} top={50} speed={0.8} seed={10} />
            </>
          )}
          {sky === 'rain' && (
            <>
              <CloudDeck color={isDay ? '#3f4a58' : '#1a1f2a'} opacity={1} />
              <CloudLayer count={8} color={isDay ? '#56616e' : '#22283a'} shade={isDay ? '#2f3844' : '#121621'} opacity={0.95} top={40} speed={1.4} seed={20} />
            </>
          )}
          {sky === 'snow' && <CloudDeck color="#eef1f5" opacity={0.85} />}
          {sky === 'storm' && (
            <>
              <CloudDeck color="#1c2233" opacity={1} />
              <CloudLayer count={10} color="#2a3044" shade="#0d1018" opacity={1} top={40} speed={2.2} seed={30} />
              <Bolts />
            </>
          )}
          {sky === 'fog' && <CloudDeck color="#e4e8ec" opacity={0.9} />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* ---------- foreground weather ---------- */

function Rain({ count, heavy }) {
  const drops = useMemo(
    () => Array.from({ length: count }, (_, i) => ({ l: rand(i) * 115 - 10, d: -rand(i + 1) * 3, s: (heavy ? 0.42 : 0.65) + rand(i + 2) * 0.45, h: 50 + rand(i + 3) * 90, o: 0.25 + rand(i + 4) * 0.5 })),
    [count, heavy],
  )
  return (
    <div className="absolute inset-0 rotate-[10deg] scale-125">
      {drops.map((r, i) => (
        <span
          key={i}
          className="anim-rain absolute top-0 w-px bg-gradient-to-b from-transparent via-[#cfe3ff]/60 to-white"
          style={{ left: `${r.l}%`, height: r.h, opacity: r.o, animationDuration: `${r.s}s`, animationDelay: `${r.d}s` }}
        />
      ))}
    </div>
  )
}

function Splashes() {
  const s = useMemo(() => Array.from({ length: 26 }, (_, i) => ({ l: rand(i + 50) * 100, b: 2 + rand(i + 51) * 12, d: -rand(i + 52) * 1.2 })), [])
  return (
    <>
      {s.map((p, i) => (
        <span key={i} className="anim-splash absolute h-1 w-3 rounded-[50%] border-t border-white/50" style={{ left: `${p.l}%`, bottom: `${p.b}%`, animationDelay: `${p.d}s` }} />
      ))}
    </>
  )
}

function Snow() {
  const flakes = useMemo(
    () => Array.from({ length: 120 }, (_, i) => ({ l: rand(i) * 100, d: -rand(i + 1) * 14, s: 7 + rand(i + 2) * 10, z: 2 + rand(i + 3) * 5, o: 0.5 + rand(i + 4) * 0.5, b: rand(i + 5) > 0.7 })),
    [],
  )
  return (
    <>
      {flakes.map((f, i) => (
        <span
          key={i}
          className="anim-snow absolute -top-4 rounded-full bg-white"
          style={{ left: `${f.l}%`, width: f.z, height: f.z, opacity: f.o, filter: f.b ? 'blur(1.5px)' : undefined, animationDuration: `${f.s}s`, animationDelay: `${f.d}s` }}
        />
      ))}
    </>
  )
}

function FogBanks({ density }) {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="anim-fog absolute -left-1/2 h-[28%] w-[200%] blur-2xl"
          style={{
            top: `${38 + i * 14}%`,
            opacity: density,
            background: 'linear-gradient(90deg, transparent, rgba(230,235,240,0.55) 18%, rgba(230,235,240,0.2) 42%, rgba(230,235,240,0.6) 68%, transparent)',
            animationDuration: `${28 + i * 10}s`,
            animationDirection: i % 2 ? 'reverse' : 'normal',
          }}
        />
      ))}
    </>
  )
}

export function WeatherFront({ sky, isDay, drizzle }) {
  return (
    <AnimatePresence>
      <motion.div
        key={`${sky}-${isDay}`}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.4 }}
      >
        {sky === 'clear' && isDay && <div className="absolute inset-0 bg-[linear-gradient(200deg,rgba(255,210,140,0.18),transparent_50%)] mix-blend-screen" />}
        {sky === 'fog' && <FogBanks density={1} />}
        {sky === 'cloudy' && <FogBanks density={0.15} />}
        {sky === 'rain' && (
          <>
            <Rain count={drizzle ? 60 : 130} />
            {!drizzle && <Splashes />}
            <FogBanks density={0.25} />
          </>
        )}
        {sky === 'storm' && (
          <>
            <Rain count={190} heavy />
            <Splashes />
            <div className="anim-flash absolute inset-0 bg-[#dfe8ff] mix-blend-overlay" />
          </>
        )}
        {sky === 'snow' && (
          <>
            <Snow />
            <FogBanks density={0.3} />
          </>
        )}
      </motion.div>
    </AnimatePresence>
  )
}

/** Lighting grade for the landmark so it matches the sky behind it. */
export function landmarkFilter(sky, isDay) {
  if (!isDay) return sky === 'storm' ? 'brightness(0.32) saturate(0.6) hue-rotate(15deg)' : 'brightness(0.42) saturate(0.75) hue-rotate(12deg)'
  return {
    clear: 'brightness(1.06) saturate(1.15) sepia(0.08)',
    partly: 'brightness(1) saturate(1.05)',
    cloudy: 'brightness(0.84) saturate(0.72)',
    fog: 'brightness(0.96) saturate(0.5) contrast(0.82)',
    rain: 'brightness(0.62) saturate(0.7) contrast(1.05)',
    snow: 'brightness(0.98) saturate(0.55) hue-rotate(-6deg)',
    storm: 'brightness(0.45) saturate(0.6) contrast(1.1)',
  }[sky]
}
