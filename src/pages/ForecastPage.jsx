import React, { useState, useMemo } from 'react';
import { C, glassCard, fonts } from '../styles/tokens';
import { formatHour24 } from '../utils/formatters';
import { useWeatherContext } from '../context/WeatherContext';
import HourlyChartSection from '../components/forecast/HourlyChartSection';
import HourlyStrip from '../components/forecast/HourlyStrip';
import TenDayOutlook from '../components/forecast/TenDayOutlook';
import DaylightArc from '../components/forecast/DaylightArc';
import ForecastMetricsGrid from '../components/forecast/ForecastMetricsGrid';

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
      time: formatHour24(hourly[maxIdx].time),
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

  return (
    <div style={{ background: C.bg, minHeight: '100vh', color: C.frost }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'calc(80px + 3rem) 1.5rem 2rem' }}>

        <header style={{ marginBottom: '2.5rem' }}>
          <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>• FORECAST · NEXT 10 DAYS</div>
          <h1 className="hero-headline-sm" style={{ margin: '0 0 0.85rem', fontWeight: 400 }}>
            The week ahead, <em className="text-gradient" style={{ fontStyle: 'italic' }}>hour by hour.</em>
          </h1>
          <p style={{ ...fonts.sans, fontSize: '0.95rem', color: C.mist, maxWidth: 540, lineHeight: 1.6, margin: 0 }}>
            {editorialSummary}
          </p>
        </header>

        <section style={{ ...glassCard, padding: '1.5rem 1.75rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <div style={{ ...fonts.mono, fontSize: 10, color: C.mist, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                NEXT 24 HOURS
              </div>
              <h2 style={{ ...fonts.serif, fontSize: '1.55rem', fontWeight: 400, color: C.frost, margin: 0 }}>
                {tabTitles[activeTab]}
              </h2>
            </div>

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

          <HourlyChartSection hourly={hourly} activeTab={activeTab} />
          <HourlyStrip hourly={hourly} />
        </section>

        <section className="wp-grid-forecast" style={{ alignItems: 'start' }}>
          <TenDayOutlook daily={daily} weekMin={weekMin} weekMax={weekMax} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ ...glassCard, padding: '1.5rem' }}>
              <div style={{ ...fonts.mono, fontSize: 10, color: C.mist, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                DAYLIGHT
              </div>
              <DaylightArc sunrise={todaySunrise} sunset={todaySunset} />
            </div>

            <ForecastMetricsGrid current={current} />
          </div>
        </section>
      </div>
    </div>
  );
}
