import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import {
  CloudSun, Sun, Moon, Cloud, CloudRain, CloudDrizzle, CloudSnow, CloudLightning, CloudFog,
  Droplets, Wind, Gauge, Leaf, HeartPulse, BarChart2, ArrowRight, ArrowUpRight, Map,
} from 'lucide-react';
import { useWeatherContext } from '../context/WeatherContext';
import WeatherAnimationCanvas from '../components/animations/WeatherAnimationCanvas';

const C = {
  ink: '#060a13',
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
};

function HeroWeatherGlyph({ code, isDay = 1, size = 34 }) {
  const props = { size, strokeWidth: 1.5 };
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

function RainLayer() {
  const streaks = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 4.3 + (i % 3) * 1.7) % 100}%`,
        height: `${55 + (i % 5) * 18}px`,
        duration: `${0.7 + (i % 4) * 0.16}s`,
        delay: `${(i % 7) * 0.28}s`,
        opacity: 0.25 + (i % 4) * 0.08,
      })),
    []
  );

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
      {streaks.map((s) => (
        <div
          key={s.id}
          className="anim-rain-streak"
          style={{
            left: s.left,
            height: s.height,
            animationDuration: s.duration,
            animationDelay: s.delay,
            opacity: s.opacity,
            top: 0,
          }}
        />
      ))}
    </div>
  );
}

function Sparkline({ hourlyTemps = [] }) {
  const W = 380;
  const H = 64;
  const values = hourlyTemps.length >= 6
    ? hourlyTemps.slice(0, 12)
    : [17, 18, 19, 20, 20, 19, 18, 17, 16, 15, 14, 13];

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * W;
    const y = H - 14 - ((v - min) / range) * (H - 26);
    return { x, y };
  });

  // Smooth quadratic polyline
  let linePath = `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const cx = ((prev.x + curr.x) / 2).toFixed(1);
    linePath += ` Q ${prev.x.toFixed(1)},${prev.y.toFixed(1)} ${cx},${((prev.y + curr.y) / 2).toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  linePath += ` L ${last.x.toFixed(1)},${last.y.toFixed(1)}`;

  const areaPath = `${linePath} L ${W},${H} L 0,${H} Z`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      style={{ width: '100%', height: 64, display: 'block', margin: '1.1rem 0 0.75rem' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="heroSparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={C.pulse} stopOpacity="0.22" />
          <stop offset="100%" stopColor={C.pulse} stopOpacity="0" />
        </linearGradient>
        <filter id="heroSparkGlow" x="-10%" y="-20%" width="120%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Vertical hairline guides aligning with the 4 stats */}
      {[0.125, 0.375, 0.625, 0.875].map((r, i) => (
        <line
          key={i}
          x1={W * r}
          y1={8}
          x2={W * r}
          y2={H}
          stroke="rgb(148 163 184 / 0.08)"
          strokeWidth="1"
        />
      ))}
      <path d={areaPath} fill="url(#heroSparkFill)" />
      <path
        d={linePath}
        fill="none"
        stroke={C.pulse}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#heroSparkGlow)"
      />
    </svg>
  );
}

function LiveWeatherCard({ weatherData, airQualityData, location }) {
  if (!weatherData) {
    return (
      <div
        className="weather-hero-card"
        style={{
          padding: '1.75rem',
          minHeight: 310,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ height: 22, width: 140, borderRadius: 6, background: 'rgb(255 255 255 / 0.06)' }} />
        <div style={{ height: 64, width: 180, borderRadius: 10, background: 'rgb(255 255 255 / 0.06)' }} />
        <div style={{ height: 56, width: '100%', borderRadius: 8, background: 'rgb(255 255 255 / 0.04)' }} />
      </div>
    );
  }

  const temp = Math.round(weatherData?.current?.temp ?? 0);
  const condition = weatherData?.current?.condition ?? '—';
  const tempMax = Math.round(weatherData?.daily?.[0]?.temp_max ?? 0);
  const tempMin = Math.round(weatherData?.daily?.[0]?.temp_min ?? 0);
  const humidity = weatherData?.current?.humidity ?? '—';
  const windSpeed = Math.round(weatherData?.current?.wind_speed ?? 0);
  const uv = Math.round(weatherData?.current?.uv ?? 0);
  const aqi = airQualityData?.aqi ?? '—';
  const hourlyTemps = (weatherData?.hourly || []).slice(0, 12).map((h) => h.temp);

  const regionLine = [location?.admin1, location?.country].filter(Boolean).join(', ');

  const stats = [
    { icon: Droplets, label: 'HUMIDITY', value: humidity !== '—' ? `${humidity}%` : '—' },
    { icon: Wind, label: 'KM/H', value: `${windSpeed}` },
    { icon: Gauge, label: 'UV', value: `${uv}` },
    { icon: Leaf, label: 'AQI', value: `${aqi}` },
  ];

  return (
    <div
      className="weather-hero-card"
      style={{
        padding: '1.75rem',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
      }}
    >
      {/* Top location + icon */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div>
          {regionLine && (
            <div style={{ fontSize: '0.75rem', color: C.mist, marginBottom: '0.15rem' }}>
              {regionLine}
            </div>
          )}
          <div style={{ fontSize: '1.0625rem', fontWeight: 600, color: C.frost, letterSpacing: '-0.01em' }}>
            {location?.name || 'San Francisco'}
          </div>
        </div>
        <HeroWeatherGlyph
          code={weatherData?.current?.weather_code}
          isDay={weatherData?.current?.is_day}
          size={36}
        />
      </div>

      {/* Temp + condition side by side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.35rem', flexWrap: 'wrap' }}>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '4.75rem',
            color: C.frost,
            lineHeight: 0.92,
            letterSpacing: '-0.03em',
          }}
        >
          {temp}°
        </div>
        <div>
          <div style={{ fontSize: '0.9375rem', fontWeight: 500, color: C.frost, marginBottom: '0.2rem' }}>
            {condition}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: C.mist }}>
            H {tempMax}° · L {tempMin}°
          </div>
        </div>
      </div>

      {/* Sparkline */}
      <Sparkline hourlyTemps={hourlyTemps} />

      {/* Bottom 4 stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: '0.5rem',
          borderTop: `1px solid ${C.line}`,
          paddingTop: '1rem',
        }}
      >
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.35rem' }}>
              <Icon size={14} style={{ color: C.mist }} />
            </div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', fontWeight: 600, color: C.frost }}>
              {value}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.625rem', color: C.mist, letterSpacing: '0.12em', marginTop: '0.15rem' }}>
              {label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const CITIES_TICKER = [
  { label: 'Tokyo', temp: '14°', desc: 'Clear' },
  { label: 'London', temp: '8°', desc: 'Drizzle' },
  { label: 'New York', temp: '6°', desc: 'Windy' },
  { label: 'Sydney', temp: '27°', desc: 'Sunny' },
  { label: 'Lagos', temp: '31°', desc: 'Humid' },
  { label: 'Reykjavík', temp: '-2°', desc: 'Snow' },
  { label: 'Mumbai', temp: '30°', desc: 'Haze' },
  { label: 'Paris', temp: '9°', desc: 'Cloudy' },
  { label: 'Dubai', temp: '29°', desc: 'Clear' },
  { label: 'São Paulo', temp: '24°', desc: 'Storms' },
];

function CityTicker() {
  const items = [...CITIES_TICKER, ...CITIES_TICKER];
  return (
    <div
      style={{
        overflow: 'hidden',
        width: '100%',
        borderTop: `1px solid ${C.line}`,
        borderBottom: `1px solid ${C.line}`,
        padding: '0.85rem 0',
        background: 'rgb(255 255 255 / 0.015)',
      }}
    >
      <div className="anim-marquee" style={{ gap: '2.5rem' }}>
        {items.map((city, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', whiteSpace: 'nowrap' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: C.mist }}>
              {city.label}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: C.frost, fontWeight: 600 }}>
              {city.temp}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'rgb(148 163 184 / 0.65)' }}>
              {city.desc}
            </span>
            <span style={{ color: 'rgb(148 163 184 / 0.25)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', marginLeft: '1.25rem' }}>
              /
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

const STATS = [
  { number: '40', suffix: 'k+', label: 'Weather stations' },
  { number: '98.2', suffix: '%', label: 'Next-hour accuracy' },
  { number: '60', suffix: 's', label: 'Refresh interval' },
  { number: '2.4', suffix: 'M', label: 'Daily active users' },
];

const fadeVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function HomePage() {
  const { weatherData, airQualityData, location } = useWeatherContext();

  const aqiVal = airQualityData?.aqi ?? 42;
  const lenses = [
    {
      icon: CloudSun,
      iconColor: C.ember,
      tag: '10-day',
      title: 'Forecast',
      desc: 'Minute-by-minute precision for the next 10 days, down to your street.',
      href: '/forecast',
    },
    {
      icon: Leaf,
      iconColor: C.pulse,
      tag: `AQI ${aqiVal}`,
      title: 'Air Quality',
      desc: 'Live AQI and six pollutants tracked from neighbourhood sensors.',
      href: '/air-quality',
    },
    {
      icon: HeartPulse,
      iconColor: C.coral,
      tag: '6 indices',
      title: 'Health',
      desc: 'Pollen, UV and weather-triggered risks translated into plain advice.',
      href: '/health',
    },
    {
      icon: BarChart2,
      iconColor: C.violet,
      tag: '30 years',
      title: 'Analytics',
      desc: 'Decades of climate history compared with what is happening now.',
      href: '/analytics',
    },
  ];

  const cityUpper = (location?.name || 'San Francisco').toUpperCase();

  return (
    <div style={{ background: C.ink, color: C.frost, minHeight: '100vh' }}>
      {/* ── 1. HERO SECTION ──────────────────────────────────────────────── */}
      <section
        style={{
          position: 'relative',
          minHeight: '96vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          padding: '7.5rem 1.5rem 4.5rem',
        }}
      >
        {/* Atmospheric storm backdrop */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            backgroundImage: `
              linear-gradient(180deg, rgba(6,10,19,0.55) 0%, rgba(6,10,19,0.28) 45%, #060a13 100%),
              url('/hero-storm.jpg'),
              radial-gradient(ellipse 70% 55% at 62% 45%, rgba(251, 146, 60, 0.16) 0%, rgba(14, 34, 58, 0.5) 45%, #060a13 85%)
            `,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* Subtle live weather animation canvas behind hero */}
        {weatherData && (
          <div style={{ position: 'absolute', inset: 0, zIndex: 1, opacity: 0.45, pointerEvents: 'none' }}>
            <WeatherAnimationCanvas
              weatherCode={weatherData.current.weather_code}
              isDay={weatherData.current.is_day === 1}
            />
          </div>
        )}

        {/* Rain streaks matching Figma hero texture */}
        <RainLayer />

        {/* Two-column container */}
        <div
          className="wp-grid-hero"
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            maxWidth: 1280,
            margin: '0 auto',
          }}
        >
          {/* Left copy */}
          <motion.div custom={0} initial="hidden" animate="visible" variants={fadeVariants}>
            <div
              className="eyebrow"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                marginBottom: '1.35rem',
              }}
            >
              <span style={{ position: 'relative', width: 8, height: 8, display: 'inline-flex' }}>
                <span
                  className="anim-ping-ring"
                  style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: C.pulse }}
                />
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: C.pulse, position: 'relative' }} />
              </span>
              <span>LIVE · {cityUpper} · UPDATED JUST NOW</span>
            </div>

            <h1 className="hero-headline" style={{ margin: '0 0 1.4rem', fontWeight: 400 }}>
              Feel the sky’s
              <br />
              <em className="text-gradient" style={{ fontStyle: 'italic' }}>every pulse.</em>
            </h1>

            <p
              style={{
                fontSize: '1rem',
                color: C.mist,
                lineHeight: 1.65,
                maxWidth: 460,
                margin: '0 0 2.15rem',
              }}
            >
              Forecasts, air quality and health insights fused into one living dashboard — so you always know what the atmosphere is doing to your day.
            </p>

            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <NavLink to="/forecast" className="btn-primary">
                <span>See the forecast</span>
                <ArrowRight size={15} />
              </NavLink>
              <NavLink to="/air-quality" className="btn-glass">
                Check air quality
              </NavLink>
              <NavLink to="/map" className="btn-glass" title="Open interactive weather radar map">
                <Map size={14} style={{ color: C.pulse }} />
                <span>Radar map</span>
              </NavLink>
            </div>
          </motion.div>

          {/* Right Live Weather Card */}
          <motion.div custom={1} initial="hidden" animate="visible" variants={fadeVariants}>
            <LiveWeatherCard
              weatherData={weatherData}
              airQualityData={airQualityData}
              location={location}
            />
          </motion.div>
        </div>
      </section>

      {/* ── 2. CITY MARQUEE ──────────────────────────────────────────────── */}
      <CityTicker />

      {/* ── 3. ONE ATMOSPHERE, FOUR LENSES ──────────────────────────────── */}
      <motion.section
        custom={1}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeVariants}
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '6.5rem 1.5rem 4.5rem',
        }}
      >
        <div className="eyebrow" style={{ marginBottom: '1rem' }}>
          • ONE ATMOSPHERE, FOUR LENSES
        </div>

        <div className="wp-grid-2" style={{ alignItems: 'end', marginBottom: '3rem' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.25rem, 4.2vw, 3.35rem)',
              fontWeight: 400,
              lineHeight: 1.08,
              color: C.frost,
              margin: 0,
            }}
          >
            Everything the air is telling you,
            <br />
            <em style={{ fontStyle: 'italic', color: C.mist }}>decoded.</em>
          </h2>
          <p
            style={{
              fontSize: '0.9375rem',
              color: C.mist,
              lineHeight: 1.65,
              maxWidth: 380,
              justifySelf: 'end',
              margin: 0,
            }}
          >
            Each view is tuned for a different question — from “do I need a jacket?” to “is it safe to run?”
          </p>
        </div>

        <div className="wp-grid-4">
          {lenses.map(({ icon: Icon, iconColor, tag, title, desc, href }) => (
            <NavLink
              key={title}
              to={href}
              className="glass"
              style={{
                borderRadius: '1.25rem',
                padding: '1.65rem',
                display: 'flex',
                flexDirection: 'column',
                textDecoration: 'none',
                transition: 'transform 0.2s ease, border-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'rgb(94 234 212 / 0.28)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = C.line;
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.75rem' }}>
                <Icon size={22} strokeWidth={1.6} style={{ color: iconColor }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: C.mist }}>
                  {tag}
                </span>
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.65rem',
                  fontWeight: 400,
                  color: C.frost,
                  margin: '0 0 0.5rem',
                }}
              >
                {title}
              </h3>

              <p
                style={{
                  fontSize: '0.84375rem',
                  color: C.mist,
                  lineHeight: 1.6,
                  margin: '0 0 1.4rem',
                  flex: 1,
                }}
              >
                {desc}
              </p>

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  color: C.frost,
                }}
              >
                <span>Explore</span>
                <ArrowUpRight size={14} style={{ color: C.mist }} />
              </span>
            </NavLink>
          ))}
        </div>
      </motion.section>

      {/* ── 4. STATS BANNER ──────────────────────────────────────────────── */}
      <motion.section
        custom={2}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeVariants}
        style={{
          maxWidth: 1280,
          margin: '0 auto 6rem',
          padding: '0 1.5rem',
        }}
      >
        <div
          className="glass wp-grid-4"
          style={{
            borderRadius: '1.5rem',
            padding: '2.75rem 2rem',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* subtle radial teal accent matching screenshot */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(ellipse 35% 90% at 85% 20%, rgb(94 234 212 / 0.08), transparent 70%)',
              pointerEvents: 'none',
            }}
          />
          {STATS.map((s) => (
            <div key={s.label} style={{ position: 'relative' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.25rem, 4vw, 3.25rem)', lineHeight: 1 }}>
                <span style={{ color: C.frost }}>{s.number}</span>
                <span style={{ color: C.pulse }}>{s.suffix}</span>
              </div>
              <div style={{ fontSize: '0.8125rem', color: C.mist, marginTop: '0.55rem' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ── 5. FINAL CTA ─────────────────────────────────────────────────── */}
      <motion.section
        custom={3}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeVariants}
        style={{
          textAlign: 'center',
          padding: '2rem 1.5rem 2rem',
          maxWidth: 960,
          margin: '0 auto',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 5.2vw, 4.25rem)',
            fontWeight: 400,
            lineHeight: 1.08,
            color: C.frost,
            margin: '0 0 2rem',
          }}
        >
          Stop guessing.{' '}
          <em className="text-gradient" style={{ fontStyle: 'italic' }}>Start sensing.</em>
        </h2>

        <NavLink
          to="/forecast"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.85rem 2rem',
            background: C.frost,
            color: C.ink,
            borderRadius: 9999,
            fontSize: '0.875rem',
            fontWeight: 600,
            textDecoration: 'none',
            transition: 'transform 0.2s ease, opacity 0.2s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          <span>Open your climate dashboard</span>
          <ArrowRight size={15} />
        </NavLink>
      </motion.section>
    </div>
  );
}
