export const city = { name: 'San Francisco', region: 'California, US', updated: '2 min ago' }

export const current = {
  temp: 18,
  feels: 16,
  condition: 'Partly Cloudy',
  high: 21,
  low: 12,
  humidity: 68,
  wind: 14,
  windDir: 'WSW',
  pressure: 1014,
  uv: 5,
  visibility: 16,
  dew: 11,
  rainChance: 20,
  sunrise: '6:58',
  sunset: '17:12',
  aqi: 42,
}

export const hourly = Array.from({ length: 24 }, (_, i) => {
  const hour = (new Date().getHours() + i) % 24
  const t = 14 + 6 * Math.sin(((hour - 9) / 24) * Math.PI * 2) + (i % 3 === 0 ? 0.6 : 0)
  const rain = Math.max(0, Math.round(35 * Math.sin((i / 24) * Math.PI * 3) + 10))
  return {
    label: i === 0 ? 'Now' : `${String(hour).padStart(2, '0')}:00`,
    hour,
    temp: Math.round(t * 10) / 10,
    feels: Math.round((t - 1.8) * 10) / 10,
    rain,
    wind: Math.round(10 + 8 * Math.abs(Math.sin(i / 4))),
  }
})

export const daily = [
  { day: 'Today', date: 'Nov 30', icon: 'cloud-sun', summary: 'Partly cloudy', low: 12, high: 21, rain: 20 },
  { day: 'Mon', date: 'Dec 1', icon: 'sun', summary: 'Clear and bright', low: 11, high: 23, rain: 5 },
  { day: 'Tue', date: 'Dec 2', icon: 'sun', summary: 'Sunny, light breeze', low: 13, high: 24, rain: 0 },
  { day: 'Wed', date: 'Dec 3', icon: 'cloud', summary: 'Overcast', low: 12, high: 19, rain: 30 },
  { day: 'Thu', date: 'Dec 4', icon: 'drizzle', summary: 'Light drizzle', low: 10, high: 16, rain: 60 },
  { day: 'Fri', date: 'Dec 5', icon: 'storm', summary: 'Thunderstorms', low: 9, high: 14, rain: 85 },
  { day: 'Sat', date: 'Dec 6', icon: 'rain', summary: 'Showers', low: 8, high: 13, rain: 70 },
  { day: 'Sun', date: 'Dec 7', icon: 'cloud-sun', summary: 'Clearing skies', low: 9, high: 17, rain: 25 },
  { day: 'Mon', date: 'Dec 8', icon: 'sun', summary: 'Sunny', low: 10, high: 19, rain: 5 },
  { day: 'Tue', date: 'Dec 9', icon: 'cloud-sun', summary: 'Mostly sunny', low: 11, high: 20, rain: 10 },
]

export const pollutants = [
  { key: 'PM2.5', name: 'Fine particles', value: 9.8, unit: 'µg/m³', limit: 35, color: 'var(--color-pulse)' },
  { key: 'PM10', name: 'Coarse particles', value: 21, unit: 'µg/m³', limit: 150, color: 'var(--color-sky)' },
  { key: 'O₃', name: 'Ozone', value: 48, unit: 'ppb', limit: 70, color: 'var(--color-ember)' },
  { key: 'NO₂', name: 'Nitrogen dioxide', value: 17, unit: 'ppb', limit: 100, color: 'var(--color-violet)' },
  { key: 'SO₂', name: 'Sulfur dioxide', value: 3, unit: 'ppb', limit: 75, color: 'var(--color-pulse)' },
  { key: 'CO', name: 'Carbon monoxide', value: 0.4, unit: 'ppm', limit: 9, color: 'var(--color-coral)' },
]

export const aqiTrend = Array.from({ length: 24 }, (_, i) => ({
  label: `${String(i).padStart(2, '0')}h`,
  aqi: Math.round(32 + 22 * Math.sin((i - 6) / 3.8) + (i > 16 && i < 20 ? 14 : 0)),
}))

export const stations = [
  { name: 'Mission District', aqi: 38 },
  { name: 'Downtown', aqi: 57 },
  { name: 'Golden Gate Park', aqi: 22 },
  { name: 'Oakland Port', aqi: 74 },
  { name: 'Presidio', aqi: 19 },
]

export function aqiLevel(aqi) {
  if (aqi <= 50) return { label: 'Good', color: '#5eead4', note: 'Air quality is satisfying and poses little or no risk.' }
  if (aqi <= 100) return { label: 'Moderate', color: '#fbbf24', note: 'Acceptable, though sensitive groups may notice effects.' }
  if (aqi <= 150) return { label: 'Unhealthy for some', color: '#fb923c', note: 'Sensitive groups should reduce prolonged exertion.' }
  return { label: 'Unhealthy', color: '#fb7185', note: 'Everyone may begin to experience health effects.' }
}

export const monthly = [
  { m: 'Jan', avg: 11, hist: 10.5, rain: 112 },
  { m: 'Feb', avg: 12.4, hist: 11.8, rain: 98 },
  { m: 'Mar', avg: 13.6, hist: 12.6, rain: 74 },
  { m: 'Apr', avg: 14.2, hist: 13.4, rain: 38 },
  { m: 'May', avg: 15.9, hist: 14.6, rain: 16 },
  { m: 'Jun', avg: 17.8, hist: 16.2, rain: 4 },
  { m: 'Jul', avg: 18.6, hist: 16.8, rain: 1 },
  { m: 'Aug', avg: 19.1, hist: 17.2, rain: 2 },
  { m: 'Sep', avg: 20.4, hist: 18.1, rain: 6 },
  { m: 'Oct', avg: 18.2, hist: 16.9, rain: 28 },
  { m: 'Nov', avg: 14.7, hist: 13.5, rain: 64 },
  { m: 'Dec', avg: 12.1, hist: 11.2, rain: 104 },
]
