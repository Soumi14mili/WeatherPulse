import { createContext, useContext, useEffect, useState } from 'react'
import { indiaPlaces, places, skyFromCode } from './locations'

const WeatherCtx = createContext(null)

export function demo(p) {
  const t = p.fallback.temp
  return {
    temp: t,
    feels: t - 2,
    humidity: 64,
    wind: 12,
    uv: 3,
    high: t + 3,
    low: t - 5,
    isDay: true,
    sky: p.fallback.sky,
    drizzle: false,
    aqi: 42,
    hourly: Array.from({ length: 12 }, (_, i) => ({ temp: t + 3 * Math.sin(i / 3) })),
    source: 'demo',
  }
}

async function fetchLive(p, signal) {
  const w = `https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,is_day,weather_code,wind_speed_10m,uv_index&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min&forecast_days=2&timezone=auto`
  const a = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${p.lat}&longitude=${p.lon}&current=us_aqi`
  const [wr, ar] = await Promise.all([fetch(w, { signal }), fetch(a, { signal }).catch(() => null)])
  if (!wr.ok) throw new Error('weather')
  const d = await wr.json()
  const aq = ar && ar.ok ? await ar.json() : null
  const c = d.current
  const start = Math.max(0, d.hourly.time.findIndex((t) => t >= c.time.slice(0, 13)))
  return {
    temp: Math.round(c.temperature_2m),
    feels: Math.round(c.apparent_temperature),
    humidity: c.relative_humidity_2m,
    wind: Math.round(c.wind_speed_10m),
    uv: Math.round(c.uv_index ?? 0),
    high: Math.round(d.daily.temperature_2m_max[0]),
    low: Math.round(d.daily.temperature_2m_min[0]),
    isDay: c.is_day === 1,
    sky: skyFromCode(c.weather_code),
    drizzle: c.weather_code >= 51 && c.weather_code <= 57,
    aqi: aq?.current?.us_aqi ?? null,
    hourly: d.hourly.temperature_2m.slice(start, start + 12).map((temp) => ({ temp })),
    source: 'live',
  }
}

function restore() {
  const fallback = places.find((p) => p.id === 'delhi') ?? places[0]
  try {
    const raw = localStorage.getItem('wp-place')
    if (!raw) return fallback
    const saved = raw.startsWith('{') ? JSON.parse(raw) : { id: raw }
    if (saved.id?.startsWith('geo-') && saved.lat != null) {
      // Re-resolve borrowed assets, since bundled asset URLs can change between builds.
      const near = indiaPlaces.find((p) => p.name === saved.borrowedFrom) ?? fallback
      return { ...saved, image: near.image, thumb: near.thumb, landmark: near.landmark }
    }
    return places.find((p) => p.id === saved.id) ?? fallback
  } catch {
    return fallback
  }
}

export function WeatherProvider({ children }) {
  const [place, setPlaceState] = useState(restore)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [live, setLive] = useState(null)
  const [loading, setLoading] = useState(true)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    const ctl = new AbortController()
    setLoading(true)
    fetchLive(place, ctl.signal)
      .then(setLive)
      .catch((e) => {
        if (e.name !== 'AbortError') setLive(demo(place))
      })
      .finally(() => !ctl.signal.aborted && setLoading(false))
    return () => ctl.abort()
  }, [place.id])

  const setPlace = (next) => {
    localStorage.setItem('wp-place', JSON.stringify(next.id.startsWith('geo-') ? next : { id: next.id }))
    setPreview(null)
    setPickerOpen(false)
    setPlaceState(next)
  }

  const sky = preview ?? live?.sky ?? place.fallback.sky
  const isDay = preview ? true : (live?.isDay ?? true)

  return (
    <WeatherCtx.Provider value={{ place, setPlace, pickerOpen, setPickerOpen, live, loading, preview, setPreview, sky, isDay }}>
      {children}
    </WeatherCtx.Provider>
  )
}

export function useWeather() {
  const c = useContext(WeatherCtx)
  if (!c) throw new Error('useWeather must be used within WeatherProvider')
  return c
}
