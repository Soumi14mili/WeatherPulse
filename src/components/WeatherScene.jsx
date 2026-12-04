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
