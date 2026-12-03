import React from 'react';
import { Droplets, Wind, Gauge, Leaf } from 'lucide-react';
import { C, fonts } from '../../styles/tokens';
import ConditionGlyph from '../common/ConditionGlyph';
import TempSparkline from './TempSparkline';

export default function LiveWeatherCard({ weatherData, airQualityData, location }) {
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
    <div className="weather-hero-card" style={{ padding: '1.75rem', boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div>
          {regionLine && (
            <div style={{ fontSize: '0.75rem', color: C.mist, marginBottom: '0.15rem' }}>{regionLine}</div>
          )}
          <div style={{ fontSize: '1.0625rem', fontWeight: 600, color: C.frost, letterSpacing: '-0.01em' }}>
            {location?.name || 'San Francisco'}
          </div>
        </div>
        <ConditionGlyph code={weatherData?.current?.weather_code} isDay={weatherData?.current?.is_day} size={36} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.35rem', flexWrap: 'wrap' }}>
        <div style={{ ...fonts.serif, fontSize: '4.75rem', color: C.frost, lineHeight: 0.92, letterSpacing: '-0.03em' }}>
          {temp}°
        </div>
        <div>
          <div style={{ fontSize: '0.9375rem', fontWeight: 500, color: C.frost, marginBottom: '0.2rem' }}>{condition}</div>
          <div style={{ ...fonts.mono, fontSize: '0.75rem', color: C.mist }}>
            H {tempMax}° · L {tempMin}°
          </div>
        </div>
      </div>

      <TempSparkline hourlyTemps={hourlyTemps} />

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
            <div style={{ ...fonts.sans, fontSize: '0.9375rem', fontWeight: 600, color: C.frost }}>{value}</div>
            <div style={{ ...fonts.mono, fontSize: '0.625rem', color: C.mist, letterSpacing: '0.12em', marginTop: '0.15rem' }}>
              {label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
