import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { C, fonts } from '../styles/tokens';
import { useWeatherContext } from '../context/WeatherContext';
import WeatherAnimationCanvas from '../components/animations/WeatherAnimationCanvas';
import RainLayer from '../components/home/RainLayer';
import LiveWeatherCard from '../components/home/LiveWeatherCard';
import CityTicker from '../components/home/CityTicker';
import AtmosphereLenses from '../components/home/AtmosphereLenses';
import NetworkStatsBanner from '../components/home/NetworkStatsBanner';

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

        {weatherData && weatherData.current.weather_code >= 45 && (
          <div style={{ position: 'absolute', inset: 0, zIndex: 1, opacity: 0.45, pointerEvents: 'none', overflow: 'hidden' }}>
            <WeatherAnimationCanvas
              contained
              weatherCode={weatherData.current.weather_code}
              isDay={weatherData.current.is_day === 1}
            />
          </div>
        )}

        <RainLayer />

        <div
          className="wp-grid-hero"
          style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 1280, margin: '0 auto' }}
        >
          <motion.div custom={0} initial="hidden" animate="visible" variants={fadeVariants}>
            <div className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', marginBottom: '1.35rem' }}>
              <span style={{ position: 'relative', width: 8, height: 8, display: 'inline-flex' }}>
                <span className="anim-ping-ring" style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: C.pulse }} />
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: C.pulse, position: 'relative' }} />
              </span>
              <span>LIVE · {cityUpper} · UPDATED JUST NOW</span>
            </div>

            <h1 className="hero-headline" style={{ margin: '0 0 1.4rem', fontWeight: 400 }}>
              Feel the sky’s
              <br />
              <em className="text-gradient" style={{ fontStyle: 'italic' }}>every pulse.</em>
            </h1>

            <p style={{ fontSize: '1rem', color: C.mist, lineHeight: 1.65, maxWidth: 460, margin: '0 0 2.15rem' }}>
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
            </div>
          </motion.div>

          <motion.div custom={1} initial="hidden" animate="visible" variants={fadeVariants}>
            <LiveWeatherCard weatherData={weatherData} airQualityData={airQualityData} location={location} />
          </motion.div>
        </div>
      </section>

      {/* ── 2. CITY MARQUEE ──────────────────────────────────────────────── */}
      <CityTicker />

      {/* ── 3. ONE ATMOSPHERE, FOUR LENSES ──────────────────────────────── */}
      <motion.section
        custom={1}
        initial="hidden"
        animate="visible"
        variants={fadeVariants}
        style={{ maxWidth: 1280, margin: '0 auto', padding: '6.5rem 1.5rem 4.5rem' }}
      >
        <AtmosphereLenses aqiVal={aqiVal} />
      </motion.section>

      {/* ── 4. STATS BANNER ──────────────────────────────────────────────── */}
      <motion.section
        custom={2}
        initial="hidden"
        animate="visible"
        variants={fadeVariants}
        style={{ maxWidth: 1280, margin: '0 auto 6rem', padding: '0 1.5rem' }}
      >
        <NetworkStatsBanner />
      </motion.section>

      {/* ── 5. FINAL CTA ─────────────────────────────────────────────────── */}
      <motion.section
        custom={3}
        initial="hidden"
        animate="visible"
        variants={fadeVariants}
        style={{ textAlign: 'center', padding: '2rem 1.5rem', maxWidth: 960, margin: '0 auto' }}
      >
        <h2 style={{ ...fonts.serif, fontSize: 'clamp(2.5rem, 5.2vw, 4.25rem)', fontWeight: 400, lineHeight: 1.08, color: C.frost, margin: '0 0 2rem' }}>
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
