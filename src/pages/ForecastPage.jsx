import React, { useState, useMemo } from 'react';
import {
  AreaChart, Area, BarChart, Bar, CartesianGrid,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  Sun, Moon, Cloud, CloudSun, CloudRain, CloudDrizzle,
  CloudSnow, CloudLightning, CloudFog,
  Droplets, Wind, Thermometer, Eye, Gauge, Umbrella, Sunrise, Sunset,
} from 'lucide-react';
import { useWeatherContext } from '../context/WeatherContext';

const C = {
  bg: '#060a13',
  pulse: '#5eead4',
  sky: '#7cc4ff',
  ember: '#fbbf24',
  coral: '#fb7185',
  violet: '#a78bfa',
  frost: '#e6edf7',
  mist: '#94a3b8',
  line: 'rgb(148 163 184 / 0.12)',
};

const glassCard = {
  background: 'linear-gradient(180deg, rgb(255 255 255 / 0.045), rgb(255 255 255 / 0.015))',
  border: `1px solid ${C.line}`,
  backdropFilter: 'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',
  borderRadius: '1.15rem',
};

const mono = { fontFamily: 'var(--font-mono)' };
const serif = { fontFamily: 'var(--font-display)' };
const sans = { fontFamily: 'var(--font-sans)' };

function formatHour(timeStr) {
  if (!timeStr) return '';
  try {
    return new Date(timeStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  } catch {
    return timeStr;
  }
}

function getWindCompass(deg) {
  if (deg === undefined || deg === null) return '';
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(deg / 22.5) % 16];
}

function ConditionIcon({ code, isDay = 1, size = 18 }) {
  const props = { size, strokeWidth: 1.6 };
  if (code === undefined || code === null || code <= 1) {
    return isDay
      ? <Sun {...props} style={{ color: C.ember }} />
      : <Moon {...props} style={{ color: C.sky }} />;
  }
  if (code === 2) return <CloudSun {...props} style={{ color: C.ember }} />;
  if (code === 3) return <Cloud {...props} style={{ color: C.mist }} />;
  if (code === 45 || code === 48) return <CloudFog {...props} style={{ color: C.mist }} />;
  if (code >= 51 && code <= 57) return <CloudDrizzle {...props} style={{ color: C.sky }} />;
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return <CloudSnow {...props} style={{ color: C.frost }} />;
  }
  if (code >= 95) return <CloudLightning {...props} style={{ color: C.violet }} />;
  if (code >= 61 && code <= 82) return <CloudRain {...props} style={{ color: C.sky }} />;
  return <CloudSun {...props} style={{ color: C.ember }} />;
}

function CustomTooltip({ active, payload, label, suffix = '', primaryLabel = 'Value', color = C.ember }) {
  if (!active || !payload?.length) return null;
  const primary = payload[0]?.value;
  const feels = payload[1]?.value;
  return (
    <div style={{ ...glassCard, borderRadius: '0.65rem', padding: '0.55rem 0.85rem', fontSize: 12, ...mono, color: C.frost, background: 'rgba(11, 18, 32, 0.94)' }}>
      <div style={{ color: C.mist, marginBottom: 4 }}>{formatHour(label)}</div>
      <div style={{ color }}>{primaryLabel}: {Math.round(primary)}{suffix}</div>
      {feels !== undefined && (
        <div style={{ color: C.mist, marginTop: 2 }}>Feels like: {Math.round(feels)}{suffix}</div>
      )}
    </div>
  );
}

function DaylightArc({ sunrise, sunset }) {
  const W = 260;
  const H = 135;
  const cx = W / 2;
  const cy = H - 14;
  const r = 104;

  function toHour(timeStr) {
    if (!timeStr) return 6.95;
    const d = new Date(timeStr);
    return d.getHours() + d.getMinutes() / 60;
  }

  function polar(deg) {
    const rad = ((deg - 180) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  const sr = sunrise ? toHour(sunrise) : 6.95;
  const ss = sunset ? toHour(sunset) : 17.2;
  const now = new Date().getHours() + new Date().getMinutes() / 60;
  const rawProgress = (now - sr) / (ss - sr || 10);
  const progress = Math.min(Math.max(rawProgress, 0.04), 0.96);

  function arcPath(p0, p1) {
    const a = polar(180 - p0 * 180);
    const b = polar(180 - p1 * 180);
    return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} A ${r} ${r} 0 0 1 ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }

  const sunPos = polar(180 - progress * 180);
  const dur = Math.max(0, ss - sr);
  const h = Math.floor(dur);
  const m = Math.round((dur - h) * 60);

  return (
    <div>
      <div style={{ width: '100%', maxWidth: W, margin: '0 auto' }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
          <defs>
            <linearGradient id="daylightGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={C.coral} />
              <stop offset="100%" stopColor={C.ember} />
            </linearGradient>
            <filter id="daylightGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Full track */}
          <path
            d={arcPath(0, 1)}
            fill="none"
            stroke="rgb(148 163 184 / 0.16)"
            strokeWidth="2.5"
            strokeDasharray="3 5"
            strokeLinecap="round"
          />
          {/* Elapsed arc */}
          <path
            d={arcPath(0, progress)}
            fill="none"
            stroke="url(#daylightGrad)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Sun orb */}
          <circle cx={sunPos.x} cy={sunPos.y} r="7.5" fill={C.ember} filter="url(#daylightGlow)" />
        </svg>
      </div>

      {/* Bottom sunrise / duration / sunset */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '0.5rem',
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', ...mono, fontSize: 12, color: C.frost }}>
          <Sunrise size={13} style={{ color: C.coral }} />
          <span>{sunrise ? formatHour(sunrise) : '06:58'}</span>
        </div>
        <div style={{ ...sans, fontSize: 12, color: C.mist }}>
          {h}h {m}m of light
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', ...mono, fontSize: 12, color: C.frost }}>
          <span>{sunset ? formatHour(sunset) : '17:12'}</span>
          <Sunset size={13} style={{ color: C.ember }} />
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, unit, pct, barColor }) {
  const clamped = Math.min(100, Math.max(8, pct));
  return (
    <div style={{ ...glassCard, borderRadius: '1rem', padding: '1rem 1.1rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <Icon size={13} style={{ color: C.mist }} />
        <span style={{ ...sans, fontSize: 12, color: C.mist }}>{label}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
        <span style={{ ...serif, fontSize: '2rem', color: C.frost, lineHeight: 1 }}>{value}</span>
        {unit && <span style={{ ...sans, fontSize: 13, color: C.mist }}>{unit}</span>}
      </div>
      {/* Inset pill bar track */}
      <div style={{ height: 4, borderRadius: 999, background: 'rgb(255 255 255 / 0.08)', overflow: 'hidden', marginTop: '0.15rem' }}>
        <div
          style={{
            width: `${clamped}%`,
            height: '100%',
            borderRadius: 999,
            background: barColor,
            transition: 'width 0.7s ease',
          }}
        />
      </div>
    </div>
  );
}

export default function ForecastPage() {
  const { weatherData, loading } = useWeatherContext();
  const [activeTab, setActiveTab] = useState('temperature');

  const hourly = weatherData?.hourly?.slice(0, 24) ?? [];
  const daily = weatherData?.daily?.slice(0, 10) ?? [];
  const current = weatherData?.current ?? {};

  const { weekMin, weekMax } = useMemo(() => {
    if (!daily.length) return { weekMin: 8, weekMax: 24 };
    const mins = daily.map((d) => d.temp_min ?? 0);
    const maxs = daily.map((d) => d.temp_max ?? 0);
    return { weekMin: Math.min(...mins), weekMax: Math.max(...maxs) };
  }, [daily]);

  const peakInfo = useMemo(() => {
    if (!hourly.length) return { temp: 20, time: '15:00' };
    let maxIdx = 0;
    hourly.forEach((h, idx) => {
      if ((h.temp ?? -99) > (hourly[maxIdx].temp ?? -99)) maxIdx = idx;
    });
    return {
      temp: Math.round(hourly[maxIdx].temp ?? 0),
      time: formatHour(hourly[maxIdx].time),
    };
  }, [hourly]);

  const tabTitles = {
    temperature: `Gentle curve, peak ${peakInfo.temp}° at ${peakInfo.time}`,
    precipitation: 'Hourly rain probability across the next 24h',
    wind: 'Surface wind velocity in km/h',
  };

  const tabs = [
    { id: 'temperature', label: 'Temperature' },
    { id: 'precipitation', label: 'Precipitation' },
    { id: 'wind', label: 'Wind' },
  ];

  // Build concise editorial summary from 10-day forecast
  const editorialSummary = useMemo(() => {
    if (!daily.length) return 'Ten-day atmospheric outlook with hourly thermal curves and sunrise tracking.';
    const rainyDay = daily.find((d) => (d.precip_prob ?? 0) >= 60);
    if (rainyDay) {
      const dayWord = new Date(rainyDay.date).toLocaleDateString([], { weekday: 'long' });
      return `Mild conditions shift toward rain around ${dayWord} (${rainyDay.precip_prob}% chance). Check hourly curves before heading out.`;
    }
    return 'Steady temperatures across the next ten days with mostly manageable winds and clear diurnal swings.';
  }, [daily]);

  if (loading && !weatherData) {
    return (
      <div style={{ background: C.bg, minHeight: '100vh', paddingTop: 'calc(80px + 3rem)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem 4rem' }}>
          <div style={{ height: 48, width: '50%', borderRadius: 10, background: 'rgb(255 255 255 / 0.06)', marginBottom: '2rem' }} />
          <div className="glass" style={{ height: 340, borderRadius: '1.25rem', marginBottom: '1.5rem' }} />
          <div className="wp-grid-forecast">
            <div className="glass" style={{ height: 480, borderRadius: '1.25rem' }} />
            <div className="glass" style={{ height: 480, borderRadius: '1.25rem' }} />
          </div>
        </div>
      </div>
    );
  }

  const todaySunrise = daily[0]?.sunrise ?? current.sunrise ?? '';
  const todaySunset = daily[0]?.sunset ?? current.sunset ?? '';

  const feelsLike = current.apparent_temp ?? current.temp ?? 0;
  const humidity = current.humidity ?? 0;
  const windSpeed = current.wind_speed ?? 0;
  const windCompass = getWindCompass(current.wind_dir);
  const pressure = Math.round(current.pressure ?? 1014);
  const visibilityKm = current.visibility != null ? Math.round(current.visibility / 1000) : 16;
  const rainChance = current.precip_prob ?? 0;

  const metrics = [
    { icon: Thermometer, label: 'Feels like', value: `${Math.round(feelsLike)}`, unit: '°', pct: Math.min(100, Math.max(15, (feelsLike + 10) * 2)), barColor: C.ember },
    { icon: Droplets, label: 'Humidity', value: `${humidity}`, unit: '%', pct: humidity, barColor: C.sky },
    { icon: Wind, label: `Wind ${windCompass}`.trim(), value: `${Math.round(windSpeed)}`, unit: 'km/h', pct: Math.min(100, (windSpeed / 50) * 100), barColor: C.pulse },
    { icon: Gauge, label: 'Pressure', value: `${pressure}`, unit: 'hPa', pct: Math.min(100, Math.max(10, ((pressure - 970) / 70) * 100)), barColor: C.violet },
    { icon: Eye, label: 'Visibility', value: `${visibilityKm}`, unit: 'km', pct: Math.min(100, (visibilityKm / 25) * 100), barColor: C.frost },
    { icon: Umbrella, label: 'Rain chance', value: `${rainChance}`, unit: '%', pct: rainChance, barColor: C.sky },
  ];

  return (
    <div style={{ background: C.bg, minHeight: '100vh', color: C.frost }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'calc(80px + 3rem) 1.5rem 2rem' }}>

        {/* ── HEADER ──────────────────────────────────────────────────────── */}
        <header style={{ marginBottom: '2.5rem' }}>
          <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>
            • FORECAST · NEXT 10 DAYS
          </div>
          <h1 className="hero-headline-sm" style={{ margin: '0 0 0.85rem', fontWeight: 400 }}>
            The week ahead, <em className="text-gradient" style={{ fontStyle: 'italic' }}>hour by hour.</em>
          </h1>
          <p style={{ ...sans, fontSize: '0.95rem', color: C.mist, maxWidth: 540, lineHeight: 1.6, margin: 0 }}>
            {editorialSummary}
          </p>
        </header>

        {/* ── SECTION 1: NEXT 24 HOURS ────────────────────────────────────── */}
        <section style={{ ...glassCard, padding: '1.5rem 1.75rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <div style={{ ...mono, fontSize: 10, color: C.mist, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                NEXT 24 HOURS
              </div>
              <h2 style={{ ...serif, fontSize: '1.55rem', fontWeight: 400, color: C.frost, margin: 0 }}>
                {tabTitles[activeTab]}
              </h2>
            </div>

            {/* Segmented control matching Figma white active pill */}
            <div className="seg-control">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`seg-btn ${activeTab === tab.id ? 'active' : ''}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div style={{ height: 210, marginBottom: '1.5rem' }}>
            <ResponsiveContainer width="100%" height="100%">
              {activeTab === 'temperature' ? (
                <AreaChart data={hourly} margin={{ top: 10, right: 12, bottom: 0, left: -10 }}>
                  <defs>
                    <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={C.ember} stopOpacity={0.28} />
                      <stop offset="95%" stopColor={C.ember} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgb(148 163 184 / 0.07)" vertical={false} />
                  <XAxis
                    dataKey="time"
                    tickFormatter={(v, idx) => (idx === 0 ? 'Now' : formatHour(v))}
                    tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
                    tickLine={false}
                    axisLine={false}
                    interval={2}
                  />
                  <YAxis
                    domain={['dataMin - 2', 'dataMax + 2']}
                    tickFormatter={(v) => `${Math.round(v)}°`}
                    tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
                    tickLine={false}
                    axisLine={false}
                    width={42}
                  />
                  <Tooltip content={<CustomTooltip primaryLabel="Temp" suffix="°" color={C.ember} />} />
                  <Area
                    type="monotone"
                    dataKey="temp"
                    stroke={C.ember}
                    strokeWidth={2.2}
                    fill="url(#tempFill)"
                    dot={false}
                    activeDot={{ r: 4, fill: C.ember }}
                  />
                  <Area
                    type="monotone"
                    dataKey="apparent_temperature"
                    stroke={C.mist}
                    strokeWidth={1.3}
                    strokeDasharray="3 4"
                    fill="none"
                    dot={false}
                    activeDot={false}
                  />
                </AreaChart>
              ) : activeTab === 'precipitation' ? (
                <BarChart data={hourly} margin={{ top: 10, right: 12, bottom: 0, left: -10 }}>
                  <CartesianGrid stroke="rgb(148 163 184 / 0.07)" vertical={false} />
                  <XAxis
                    dataKey="time"
                    tickFormatter={(v, idx) => (idx === 0 ? 'Now' : formatHour(v))}
                    tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
                    tickLine={false}
                    axisLine={false}
                    interval={2}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tickFormatter={(v) => `${v}%`}
                    tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
                    tickLine={false}
                    axisLine={false}
                    width={42}
                  />
                  <Tooltip content={<CustomTooltip primaryLabel="Rain chance" suffix="%" color={C.sky} />} cursor={{ fill: 'rgb(148 163 184 / 0.05)' }} />
                  <Bar dataKey="precip_prob" fill={C.sky} radius={[4, 4, 0, 0]} maxBarSize={20} fillOpacity={0.85} />
                </BarChart>
              ) : (
                <AreaChart data={hourly} margin={{ top: 10, right: 12, bottom: 0, left: 0 }}>
                  <defs>
                    <linearGradient id="windGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={C.pulse} stopOpacity={0.28} />
                      <stop offset="95%" stopColor={C.pulse} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgb(148 163 184 / 0.07)" vertical={false} />
                  <XAxis
                    dataKey="time"
                    tickFormatter={(v, idx) => (idx === 0 ? 'Now' : formatHour(v))}
                    tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
                    tickLine={false}
                    axisLine={false}
                    interval={2}
                  />
                  <YAxis
                    domain={['dataMin - 2', 'dataMax + 2']}
                    tickFormatter={(v) => `${Math.round(v)}`}
                    tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
                    tickLine={false}
                    axisLine={false}
                    width={42}
                  />
                  <Tooltip content={<CustomTooltip primaryLabel="Wind" suffix=" km/h" color={C.pulse} />} />
                  <Area
                    type="monotone"
                    dataKey="wind_speed"
                    stroke={C.pulse}
                    strokeWidth={2.2}
                    fill="url(#windGrad)"
                    dot={false}
                    activeDot={{ r: 4, fill: C.pulse }}
                  />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Hourly strip */}
          <div className="hide-scrollbar" style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: 4 }}>
            {hourly.map((hour, i) => (
              <div
                key={i}
                style={{
                  flex: '1 0 64px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.7rem 0.55rem',
                  borderRadius: '0.85rem',
                  background: i === 0 ? 'rgb(255 255 255 / 0.06)' : 'rgb(255 255 255 / 0.015)',
                  border: i === 0 ? '1px solid rgb(148 163 184 / 0.22)' : '1px solid transparent',
                }}
              >
                <span style={{ ...mono, fontSize: 11, color: i === 0 ? C.frost : C.mist }}>
                  {i === 0 ? 'Now' : formatHour(hour.time)}
                </span>
                <ConditionIcon code={hour.weather_code} isDay={hour.is_day} size={18} />
                <span style={{ ...sans, fontSize: 14, fontWeight: 600, color: C.frost }}>
                  {Math.round(hour.temp)}°
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── SECTION 2: 10-DAY OUTLOOK + DAYLIGHT & METRICS ──────────────── */}
        <section className="wp-grid-forecast" style={{ alignItems: 'start' }}>
          {/* Left: 10-Day Outlook */}
          <div style={{ ...glassCard, padding: '1.5rem 1.75rem' }}>
            <div style={{ ...mono, fontSize: 10, color: C.mist, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              10-DAY OUTLOOK
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              {daily.map((day, i) => {
                const isToday = i === 0;
                const dObj = new Date(day.date);
                const dayTitle = isToday ? 'Today' : dObj.toLocaleDateString([], { weekday: 'short' });
                const dateSub = dObj.toLocaleDateString([], { month: 'short', day: 'numeric' });
                const rangeTotal = weekMax - weekMin || 1;
                const leftPct = ((day.temp_min - weekMin) / rangeTotal) * 100;
                const widthPct = Math.max(8, ((day.temp_max - day.temp_min) / rangeTotal) * 100);
                const rainHigh = (day.precip_prob ?? 0) >= 50;

                return (
                  <div
                    key={day.date || i}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '64px 26px minmax(90px, 1.1fr) 34px minmax(80px, 1.2fr) 34px 48px',
                      alignItems: 'center',
                      gap: '0.65rem',
                      padding: '0.7rem 0.75rem',
                      borderRadius: '0.75rem',
                      background: isToday ? 'rgb(255 255 255 / 0.05)' : 'transparent',
                      border: isToday ? `1px solid ${C.line}` : '1px solid transparent',
                      borderBottom: !isToday && i < daily.length - 1 ? `1px solid rgb(148 163 184 / 0.06)` : undefined,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 13, fontWeight: isToday ? 600 : 500, color: isToday ? C.frost : C.mist }}>
                        {dayTitle}
                      </div>
                      <div style={{ ...mono, fontSize: 10, color: 'rgb(148 163 184 / 0.7)' }}>
                        {dateSub}
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                      <ConditionIcon code={day.weather_code} isDay={1} size={18} />
                    </div>

                    <div style={{ ...sans, fontSize: 13, color: C.mist, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {day.condition}
                    </div>

                    <div style={{ ...mono, fontSize: 12, color: C.mist, textAlign: 'right' }}>
                      {Math.round(day.temp_min)}°
                    </div>

                    <div className="temp-range-track">
                      <div
                        className="temp-range-fill"
                        style={{
                          left: `${Math.min(92, Math.max(0, leftPct))}%`,
                          width: `${Math.min(100 - leftPct, widthPct)}%`,
                        }}
                      />
                    </div>

                    <div style={{ ...mono, fontSize: 12, color: C.frost, fontWeight: 600 }}>
                      {Math.round(day.temp_max)}°
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 3, ...mono, fontSize: 11, color: rainHigh ? C.sky : C.mist }}>
                      <Umbrella size={11} />
                      <span>{day.precip_prob ?? 0}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Daylight + 2x3 Metric Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ ...glassCard, padding: '1.5rem' }}>
              <div style={{ ...mono, fontSize: 10, color: C.mist, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                DAYLIGHT
              </div>
              <DaylightArc sunrise={todaySunrise} sunset={todaySunset} />
            </div>

            <div className="wp-grid-2" style={{ gap: '0.85rem' }}>
              {metrics.map((m) => (
                <MetricCard key={m.label} {...m} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
