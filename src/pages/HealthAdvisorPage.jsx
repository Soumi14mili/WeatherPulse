import React, { useMemo } from 'react';
import { Brain, Wind, Activity, Thermometer } from 'lucide-react';
import { C } from '../styles/tokens';
import { useWeatherContext } from '../context/WeatherContext';
import {
  computeWellnessScore,
  computeHydrationLiters,
  computeSafeSunWindow,
  computeConditionRisks,
  computeActivityScores,
  buildUVData,
} from '../utils/healthMetrics';
import WellnessBanner from '../components/health/WellnessBanner';
import ConditionRiskCard from '../components/health/ConditionRiskCard';
import PollenBreakdownCard from '../components/health/PollenBreakdownCard';
import UvDaylightChart from '../components/health/UvDaylightChart';
import ActivityForecastGrid from '../components/health/ActivityForecastGrid';

export default function HealthAdvisorPage() {
  const { weatherData, airQualityData } = useWeatherContext();

  const uv = weatherData?.current?.uv ?? 5;
  const maxDailyUV = Math.round(weatherData?.daily?.[0]?.uv_max ?? Math.max(uv, 6));
  const aqi = airQualityData?.aqi ?? 42;
  const humidity = weatherData?.current?.humidity ?? 68;
  const temp = weatherData?.current?.temp ?? 18;
  const wind = weatherData?.current?.wind_speed ?? 14;
  const pressure = weatherData?.current?.pressure ?? 1014;

  const wellnessScore = useMemo(
    () => computeWellnessScore({ aqi, maxDailyUV, humidity, temp }),
    [aqi, maxDailyUV, humidity, temp]
  );

  const hydration = computeHydrationLiters({ temp, maxDailyUV });
  const safeSun = computeSafeSunWindow(maxDailyUV);

  const heroHeadline = temp > 32 || aqi > 100 ? 'Take it steady today.' : 'A great day to be outside.';
  const heroAdvisory =
    aqi > 100
      ? 'Elevated particulates detected. Sensitive groups should limit prolonged outdoor exertion.'
      : maxDailyUV >= 8
      ? 'Strong midday UV today — apply SPF 50+ and seek shade between 11am–3pm.'
      : 'Low pollution and mild temperatures. Tree pollen is the main watch-out — allergy sufferers should plan ahead.';

  const risks = useMemo(
    () => computeConditionRisks({ aqi, humidity, temp, pressure }),
    [aqi, humidity, temp, pressure]
  );

  const activityScores = useMemo(
    () => computeActivityScores({ aqi, temp, wind, maxDailyUV }),
    [aqi, temp, wind, maxDailyUV]
  );

  const uvData = useMemo(() => buildUVData(maxDailyUV, weatherData?.hourly), [maxDailyUV, weatherData?.hourly]);

  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.frost }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'calc(80px + 3rem) 1.5rem 2rem' }}>
        <header style={{ marginBottom: '2.5rem' }}>
          <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>• HEALTH · WEATHER-TRIGGERED</div>
          <h1 className="hero-headline-sm" style={{ margin: '0 0 0.85rem', fontWeight: 400 }}>
            How today’s weather <em className="text-gradient" style={{ fontStyle: 'italic' }}>meets your body.</em>
          </h1>
          <p style={{ fontSize: '0.95rem', color: C.mist, maxWidth: 500, lineHeight: 1.6, margin: 0 }}>
            Personal health indices derived from pressure, humidity, pollen, UV and air quality — updated hourly.
          </p>
        </header>

        <WellnessBanner
          wellnessScore={wellnessScore}
          heroHeadline={heroHeadline}
          heroAdvisory={heroAdvisory}
          hydration={hydration}
          safeSun={safeSun}
        />

        <section className="wp-grid-4" style={{ marginBottom: '1.5rem' }}>
          <ConditionRiskCard icon={Brain} iconColor={C.ember} title="Migraine" riskColor={C.ember} {...risks.migraine} />
          <ConditionRiskCard icon={Wind} iconColor={C.pulse} title="Asthma" riskColor={C.pulse} {...risks.asthma} />
          <ConditionRiskCard icon={Activity} iconColor={C.orange} title="Arthritis" riskColor={C.orange} {...risks.arthritis} />
          <ConditionRiskCard icon={Thermometer} iconColor={C.sky} title="Heat stress" riskColor={C.sky} {...risks.heat} />
        </section>

        <section className="wp-grid-2" style={{ marginBottom: '3rem' }}>
          <PollenBreakdownCard />
          <UvDaylightChart maxDailyUV={maxDailyUV} uvData={uvData} />
        </section>

        <ActivityForecastGrid scores={activityScores} maxDailyUV={maxDailyUV} />
      </div>
    </div>
  );
}
