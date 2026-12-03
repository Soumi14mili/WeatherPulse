import React, { useMemo, useState } from 'react';
import { C } from '../styles/tokens';
import { useWeatherContext } from '../context/WeatherContext';
import { MONTHLY_DATA_BY_YEAR, generateHeatmapData, groupHeatmapIntoWeeks } from '../utils/analyticsHelpers';
import ClimateKpiRow from '../components/analytics/ClimateKpiRow';
import MonthlyClimateChart from '../components/analytics/MonthlyClimateChart';
import TemperatureHeatmap from '../components/analytics/TemperatureHeatmap';
import YearInNumbersCard from '../components/analytics/YearInNumbersCard';

export default function AnalyticsPage() {
  const { weatherData } = useWeatherContext();
  const [activeYear, setActiveYear] = useState('2025');

  const dailyTemps = weatherData?.daily?.map((d) => d.temp_max) || [];
  const dailyLows = weatherData?.daily?.map((d) => d.temp_min) || [];
  const hottestDay = dailyTemps.length > 0 ? Math.max(...dailyTemps).toFixed(1) : '34.2';
  const coldestNight = dailyLows.length > 0 ? Math.min(...dailyLows).toFixed(1) : '3.8';

  const monthlyData = MONTHLY_DATA_BY_YEAR[activeYear];
  const heatmapData = useMemo(() => generateHeatmapData(), []);
  const weeks = useMemo(() => groupHeatmapIntoWeeks(heatmapData), [heatmapData]);

  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.frost }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'calc(80px + 3rem) 1.5rem 2rem' }}>
        <header style={{ marginBottom: '2.5rem' }}>
          <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>• ANALYTICS · CLIMATE INTELLIGENCE</div>
          <h1 className="hero-headline-sm" style={{ margin: '0 0 0.85rem', fontWeight: 400 }}>
            A year of weather, <em className="text-gradient" style={{ fontStyle: 'italic' }}>read like a story.</em>
          </h1>
          <p style={{ fontSize: '0.95rem', color: C.mist, maxWidth: 520, lineHeight: 1.6, margin: 0 }}>
            Your local climate compared against three decades of history. Every month this year ran warmer than average.
          </p>
        </header>

        <ClimateKpiRow hottestDay={hottestDay} coldestNight={coldestNight} />
        <MonthlyClimateChart monthlyData={monthlyData} activeYear={activeYear} onYearChange={setActiveYear} />

        <section className="wp-grid-asym" style={{ marginBottom: '2rem', alignItems: 'stretch' }}>
          <TemperatureHeatmap weeks={weeks} />
          <YearInNumbersCard />
        </section>
      </div>
    </div>
  );
}
