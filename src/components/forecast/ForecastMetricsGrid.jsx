import React from 'react';
import { Droplets, Wind, Thermometer, Eye, Gauge, Umbrella } from 'lucide-react';
import { C, glassCard, fonts } from '../../styles/tokens';
import { getWindCompass } from '../../utils/formatters';

function MetricCard({ icon: Icon, label, value, unit, pct, barColor }) {
  const clamped = Math.min(100, Math.max(8, pct));
  return (
    <div style={{ ...glassCard, borderRadius: '1rem', padding: '1rem 1.1rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <Icon size={13} style={{ color: C.mist }} />
        <span style={{ ...fonts.sans, fontSize: 12, color: C.mist }}>{label}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
        <span style={{ ...fonts.serif, fontSize: '2rem', color: C.frost, lineHeight: 1 }}>{value}</span>
        {unit && <span style={{ ...fonts.sans, fontSize: 13, color: C.mist }}>{unit}</span>}
      </div>
      <div style={{ height: 4, borderRadius: 999, background: 'rgb(255 255 255 / 0.08)', overflow: 'hidden', marginTop: '0.15rem' }}>
        <div style={{ width: `${clamped}%`, height: '100%', borderRadius: 999, background: barColor, transition: 'width 0.7s ease' }} />
      </div>
    </div>
  );
}

export default function ForecastMetricsGrid({ current = {} }) {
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
    <div className="wp-grid-2" style={{ gap: '0.85rem' }}>
      {metrics.map((m) => (
        <MetricCard key={m.label} {...m} />
      ))}
    </div>
  );
}
