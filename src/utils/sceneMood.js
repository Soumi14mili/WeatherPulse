/**
 * Atmospheric sky mood gradients and landmark lighting filters shared by
 * WeatherScene and LocationPicker thumbnails.
 */

export function mood(sky, isDay) {
  if (!isDay) {
    const clearish = sky === 'clear' || sky === 'partly'
    return clearish
      ? { key: 'night-clear', sky: 'linear-gradient(180deg,#030614 0%,#0a1433 45%,#1d2f5e 80%,#3a4a7a 100%)', horizon: 'rgba(120,140,220,0.25)' }
      : sky === 'storm'
        ? { key: 'night-storm', sky: 'linear-gradient(180deg,#020308 0%,#0a0d18 55%,#1a1d2e 100%)', horizon: 'rgba(80,90,140,0.2)' }
        : { key: 'night-overcast', sky: 'linear-gradient(180deg,#0b0f1a 0%,#161c2b 55%,#2a3142 100%)', horizon: 'rgba(160,140,120,0.18)' }
  }
  return (
    {
      clear: { key: 'clear', sky: 'linear-gradient(180deg,#1f63c2 0%,#3f8ee0 35%,#8cc5f2 70%,#f5dcae 100%)', horizon: 'rgba(255,214,150,0.55)' },
      partly: { key: 'partly', sky: 'linear-gradient(180deg,#2c6bb5 0%,#5a97d6 40%,#a9cdec 75%,#ece3cf 100%)', horizon: 'rgba(255,230,190,0.4)' },
      cloudy: { key: 'cloudy', sky: 'linear-gradient(180deg,#4f5b6b 0%,#6f7b8b 45%,#9aa4b0 80%,#b8bec6 100%)', horizon: 'rgba(220,225,230,0.25)' },
      fog: { key: 'fog', sky: 'linear-gradient(180deg,#9aa5b1 0%,#bcc5cd 50%,#d6dbe0 100%)', horizon: 'rgba(235,238,241,0.5)' },
      rain: { key: 'rain', sky: 'linear-gradient(180deg,#1f2935 0%,#334050 45%,#55616f 85%,#6d7783 100%)', horizon: 'rgba(170,185,200,0.2)' },
      snow: { key: 'snow', sky: 'linear-gradient(180deg,#7d8ea2 0%,#a9b7c6 45%,#d3dbe3 85%,#e9edf2 100%)', horizon: 'rgba(245,248,252,0.45)' },
      storm: { key: 'storm', sky: 'linear-gradient(180deg,#07090f 0%,#141a28 40%,#262d40 80%,#3b3f52 100%)', horizon: 'rgba(130,120,170,0.25)' },
    }[sky] ?? {
      key: 'partly',
      sky: 'linear-gradient(180deg,#2c6bb5 0%,#5a97d6 40%,#a9cdec 75%,#ece3cf 100%)',
      horizon: 'rgba(255,230,190,0.4)',
    }
  )
}

/** Small sky swatch used behind city thumbnails. */
export function skySwatch(sky, isDay) {
  return mood(sky, isDay).sky
}

/** Lighting grade for the landmark so it matches the sky behind it. */
export function landmarkFilter(sky, isDay) {
  if (!isDay) return sky === 'storm' ? 'brightness(0.32) saturate(0.6) hue-rotate(15deg)' : 'brightness(0.42) saturate(0.75) hue-rotate(12deg)'
  return (
    {
      clear: 'brightness(1.06) saturate(1.15) sepia(0.08)',
      partly: 'brightness(1) saturate(1.05)',
      cloudy: 'brightness(0.84) saturate(0.72)',
      fog: 'brightness(0.96) saturate(0.5) contrast(0.82)',
      rain: 'brightness(0.62) saturate(0.7) contrast(1.05)',
      snow: 'brightness(0.98) saturate(0.55) hue-rotate(-6deg)',
      storm: 'brightness(0.45) saturate(0.6) contrast(1.1)',
    }[sky] ?? 'brightness(1) saturate(1.05)'
  )
}
