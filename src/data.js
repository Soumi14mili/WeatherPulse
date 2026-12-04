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
