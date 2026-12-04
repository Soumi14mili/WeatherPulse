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
