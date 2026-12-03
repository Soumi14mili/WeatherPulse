import React, { useMemo } from 'react';
import { C, glassCard } from '../styles/tokens';
import { useWeatherContext } from '../context/WeatherContext';
import UsAqiGauge, { aqiColor, aqiLabel } from '../components/air/UsAqiGauge';
import PollutantGrid from '../components/air/PollutantGrid';
import AqiHistoryChart from '../components/air/AqiHistoryChart';
import NearbyStationsCard from '../components/air/NearbyStationsCard';
import AirAdviceRow from '../components/air/AirAdviceRow';

const DEFAULT_POLLUTANTS = {
  'PM2.5': { value: 9.8, unit: 'µg/m³', max: 35 },
  'PM10':  { value: 21, unit: 'µg/m³', max: 150 },
  'O₃':    { value: 48, unit: 'ppb', max: 70 },
  'NO₂':   { value: 17, unit: 'ppb', max: 100 },
  'SO₂':   { value: 3.0, unit: 'ppb', max: 75 },
  'CO':    { value: 0.4, unit: 'ppm', max: 9 },
};

export default function AirQualityPage() {
  const { airQualityData, location } = useWeatherContext();

  const aqi = airQualityData?.aqi ?? 42;
  const pollutants = airQualityData?.pollutants ?? DEFAULT_POLLUTANTS;
  const history = airQualityData?.history ?? [];

  const headlineAccent = aqi <= 50 ? 'the air is clean.' : aqi <= 100 ? 'air is moderate.' : 'limit outdoor exposure.';

  const subtitleText =
    aqi <= 50
      ? `Air quality in ${location?.name || 'your area'} is satisfying and poses little or no risk.`
      : airQualityData?.description || 'Real-time atmospheric particulate monitoring refreshed every 60 seconds.';

  const chartData = useMemo(() => {
    if (history.length > 0) {
      return history.map((h, i) => ({ hour: i, aqi: h.aqi ?? 0 }));
    }
    return Array.from({ length: 24 }, (_, i) => ({
      hour: i,
      aqi: Math.round(25 + Math.sin((i - 6) / 4) * 20),
    }));
  }, [history]);

  const stations = useMemo(() => {
    const cityPrefix = location?.name || 'Central';
    const offsets = [
      { name: `${cityPrefix} North`, delta: -4 },
      { name: 'Downtown', delta: 15 },
      { name: 'Bay / Park', delta: -14 },
      { name: 'Harbor Port', delta: 24 },
      { name: 'West Ridge', delta: -18 },
    ];
    return offsets.map(({ name, delta }) => {
      const val = Math.max(8, Math.round(aqi + delta));
      return { name, val, label: aqiLabel(val), color: aqiColor(val) };
    });
  }, [aqi, location?.name]);

  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.frost }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'calc(80px + 3rem) 1.5rem 2rem' }}>
        <header style={{ marginBottom: '2.5rem' }}>
          <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>• AIR QUALITY · LIVE SENSORS</div>
          <h1 className="hero-headline-sm" style={{ margin: '0 0 0.85rem', fontWeight: 400 }}>
            Breathe easy — <em className="text-gradient" style={{ fontStyle: 'italic' }}>{headlineAccent}</em>
          </h1>
          <p style={{ fontSize: '0.95rem', color: C.mist, maxWidth: 520, lineHeight: 1.6, margin: 0 }}>{subtitleText}</p>
        </header>

        <section className="wp-grid-air-top" style={{ marginBottom: '1.5rem' }}>
          <div style={{ ...glassCard, padding: '1.75rem', position: 'relative', overflow: 'hidden' }}>
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at 22% 18%, rgb(94 234 212 / 0.14), transparent 55%)',
                pointerEvents: 'none',
              }}
            />
            <div style={{ position: 'relative', height: '100%' }}>
              <UsAqiGauge aqi={aqi} />
            </div>
          </div>

          <PollutantGrid pollutants={pollutants} />
        </section>

        <section className="wp-grid-asym" style={{ marginBottom: '1.5rem' }}>
          <AqiHistoryChart chartData={chartData} />
          <NearbyStationsCard stations={stations} />
        </section>

        <AirAdviceRow aqi={aqi} />
      </div>
    </div>
  );
}
