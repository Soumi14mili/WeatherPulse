import React, { useMemo } from 'react';
import {
  HeartPulse, Droplets, Sun, Brain, Wind, Activity,
  Thermometer, Flower2, Footprints, Bike, Sprout,
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';
import { useWeatherContext } from '../context/WeatherContext';

const C = {
  bg: '#060a13',
  pulse: '#5eead4',
  sky: '#7cc4ff',
  ember: '#fbbf24',
  orange: '#f97316',
  coral: '#fb7185',
  violet: '#a78bfa',
  frost: '#e6edf7',
  mist: '#94a3b8',
  line: 'rgb(148 163 184 / 0.12)',
};

const glass = {
  background: 'linear-gradient(180deg, rgb(255 255 255 / 0.045), rgb(255 255 255 / 0.015))',
  border: `1px solid ${C.line}`,
  backdropFilter: 'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',
  borderRadius: '1.15rem',
};

/* Full 360° glowing circular ring matching step_52_shot_1.png */
function WellnessRing({ size = 132, strokeWidth = 9, pct = 0.82, color = C.pulse, children }) {
  const r = (size - strokeWidth * 2) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - Math.min(1, Math.max(0, pct)));

  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', display: 'block', overflow: 'visible' }}>
        <defs>
          <filter id="ringGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="rgb(255 255 255 / 0.08)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
          filter="url(#ringGlow)"
          style={{ transition: 'stroke-dashoffset 0.9s ease' }}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
    </div>
  );
}

function SmallRing({ score, color }) {
  return (
    <WellnessRing size={54} strokeWidth={4} pct={score / 10} color={color}>
      <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: C.frost, lineHeight: 1 }}>
        {score.toFixed(1)}
      </span>
    </WellnessRing>
  );
}

function PollenBar({ label, sub, value, color }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.45rem' }}>
        <div style={{ fontSize: 13 }}>
          <span style={{ color: C.frost, fontWeight: 500 }}>{label}</span>
          <span style={{ color: C.mist }}> · {sub}</span>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 600, color }}>
          {value}
        </span>
      </div>
      <div style={{ height: 5, borderRadius: 999, background: 'rgb(255 255 255 / 0.06)', overflow: 'hidden' }}>
        <div
          style={{
            width: `${value}%`,
            height: '100%',
            borderRadius: 999,
            background: color,
            transition: 'width 0.8s ease',
          }}
        />
      </div>
    </div>
  );
}

function ConditionCard({ icon: Icon, iconColor, title, risk, riskColor, score, reason }) {
  return (
    <div style={{ ...glass, padding: '1.35rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 9999,
            background: `${iconColor}14`,
            border: `1px solid ${iconColor}2d`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon size={17} style={{ color: iconColor }} />
        </div>
        <SmallRing score={score} color={iconColor} />
      </div>

      <div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 400, color: C.frost, margin: '0 0 0.25rem' }}>
          {title}
        </h3>
        <div style={{ fontSize: 12, fontWeight: 600, color: riskColor, marginBottom: '0.55rem' }}>
          {risk}
        </div>
        <p style={{ fontSize: 12.5, color: C.mist, lineHeight: 1.55, margin: 0 }}>
          {reason}
        </p>
      </div>
    </div>
  );
}

function ActivityCard({ icon: Icon, title, subtitle, scoreNum }) {
  return (
    <div style={{ ...glass, padding: '1.35rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Icon size={18} style={{ color: C.pulse }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '0.5rem' }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.frost, marginBottom: '0.2rem' }}>{title}</div>
          <div style={{ fontSize: 12, color: C.mist }}>{subtitle}</div>
        </div>
        <div style={{ lineHeight: 1, flexShrink: 0 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', color: C.frost }}>{scoreNum}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: C.mist }}>/10</span>
        </div>
      </div>

      <div className="pill-meter">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className={`pill-meter-seg ${i < scoreNum ? 'filled' : ''}`} />
        ))}
      </div>
    </div>
  );
}

function buildUVData(peakUV, hourly = []) {
  // Always plot chronologically from 06:00 -> 19:00 so the curve forms a clean daytime bell
  const byHour = {};
  hourly.slice(0, 30).forEach((h) => {
    const hr = new Date(h.time).getHours();
    if (hr >= 6 && hr <= 19 && byHour[hr] === undefined) {
      byHour[hr] = Number((h.uv ?? 0).toFixed(1));
    }
  });

  const peak = Math.max(peakUV || 6, 2);
  const hours = Array.from({ length: 14 }, (_, i) => i + 6);
  const hasRealDaytime = hours.some((hr) => (byHour[hr] ?? 0) > 0);

  return hours.map((hr, i) => {
    const label = `${String(hr).padStart(2, '0')}:00`;
    if (hasRealDaytime && byHour[hr] !== undefined) {
      return { hour: label, uv: byHour[hr] };
    }
    const t = (i - 7) / 4.2;
    const val = hr === 19 || hr === 6 ? 0 : Math.max(0, Number((peak * Math.exp(-t * t)).toFixed(1)));
    return { hour: label, uv: val };
  });
}

export default function HealthAdvisorPage() {
  const { weatherData, airQualityData } = useWeatherContext();

  const uv = weatherData?.current?.uv ?? 5;
  const maxDailyUV = Math.round(weatherData?.daily?.[0]?.uv_max ?? Math.max(uv, 6));
  const aqi = airQualityData?.aqi ?? 42;
  const humidity = weatherData?.current?.humidity ?? 68;
  const temp = weatherData?.current?.temp ?? 18;
  const wind = weatherData?.current?.wind_speed ?? 14;
  const pressure = weatherData?.current?.pressure ?? 1014;

  const wellnessScore = useMemo(() => {
    const raw = 9.4 - aqi / 75 - (maxDailyUV > 8 ? 1.4 : 0) - (humidity > 85 ? 0.8 : 0) - (temp > 34 || temp < 4 ? 1.2 : 0);
    return Math.min(9.8, Math.max(2.5, raw));
  }, [aqi, maxDailyUV, humidity, temp]);

  const hydration = (1.8 + Math.max(0, (temp - 15) * 0.045) + maxDailyUV * 0.03).toFixed(1);
  const safeSun = maxDailyUV >= 8 ? '15 min' : maxDailyUV >= 5 ? '35 min' : '60 min';

  const heroHeadline = temp > 32 || aqi > 100 ? 'Take it steady today.' : 'A great day to be outside.';
  const heroAdvisory =
    aqi > 100
      ? 'Elevated particulates detected. Sensitive groups should limit prolonged outdoor exertion.'
      : maxDailyUV >= 8
      ? 'Strong midday UV today — apply SPF 50+ and seek shade between 11am–3pm.'
      : 'Low pollution and mild temperatures. Tree pollen is the main watch-out — allergy sufferers should plan ahead.';

  // Condition risks aligned with sensor data
  const pressureDelta = pressure < 1006 || temp > 29;
  const migraineScore = pressureDelta ? 6.5 : 3.2;
  const migraineRisk = migraineScore >= 5 ? 'Elevated' : 'Low';

  const asthmaScore = aqi > 100 ? 7.6 : aqi > 50 ? 4.8 : 2.4;
  const asthmaRisk = asthmaScore >= 7 ? 'High' : asthmaScore >= 4.5 ? 'Moderate' : 'Low';

  const arthritisScore = humidity > 75 || temp < 12 ? 6.2 : humidity > 60 ? 5.1 : 2.8;
  const arthritisRisk = arthritisScore >= 6 ? 'Elevated' : arthritisScore >= 4.5 ? 'Moderate' : 'Low';

  const heatScore = temp > 33 ? 7.8 : temp > 27 ? 4.4 : 1.2;
  const heatRisk = heatScore >= 7 ? 'High' : heatScore >= 4 ? 'Moderate' : 'Minimal';

  const runScore = aqi <= 75 && temp >= 8 && temp <= 29 ? 9 : 6;
  const cycleScore = aqi <= 80 && wind <= 26 ? 8 : 5;
  const sunScore = maxDailyUV >= 4 && maxDailyUV <= 7 ? 5 : maxDailyUV > 7 ? 3 : 7;
  const gardenScore = aqi <= 90 ? 6 : 4;

  const uvData = useMemo(() => buildUVData(maxDailyUV, weatherData?.hourly), [maxDailyUV, weatherData?.hourly]);

  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.frost }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'calc(80px + 3rem) 1.5rem 2rem' }}>

        {/* ── HEADER ──────────────────────────────────────────────────────── */}
        <header style={{ marginBottom: '2.5rem' }}>
          <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>
            • HEALTH · WEATHER-TRIGGERED
          </div>
          <h1 className="hero-headline-sm" style={{ margin: '0 0 0.85rem', fontWeight: 400 }}>
            How today’s weather <em className="text-gradient" style={{ fontStyle: 'italic' }}>meets your body.</em>
          </h1>
          <p style={{ fontSize: '0.95rem', color: C.mist, maxWidth: 500, lineHeight: 1.6, margin: 0 }}>
            Personal health indices derived from pressure, humidity, pollen, UV and air quality — updated hourly.
          </p>
        </header>

        {/* ── SECTION 1: HERO WELLNESS BANNER ─────────────────────────────── */}
        <section
          className="glass wp-grid-health-hero"
          style={{
            borderRadius: '1.25rem',
            padding: '2rem',
            marginBottom: '1.5rem',
            background: 'linear-gradient(115deg, rgba(94,234,212,0.04) 0%, rgba(255,255,255,0.025) 45%, rgba(251,113,133,0.065) 100%)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <WellnessRing size={132} strokeWidth={9} pct={wellnessScore / 10} color={C.pulse}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.35rem', color: C.frost, lineHeight: 1 }}>
                {wellnessScore.toFixed(1)}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: C.mist, marginTop: 4 }}>/ 10</span>
            </WellnessRing>
          </div>

          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.5rem' }}>
              <HeartPulse size={15} style={{ color: C.coral }} />
              <span style={{ fontSize: 12.5, fontWeight: 500, color: C.coral }}>Outdoor wellness score</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: 400, color: C.frost, margin: '0 0 0.55rem' }}>
              {heroHeadline}
            </h2>
            <p style={{ fontSize: 13.5, color: C.mist, lineHeight: 1.6, margin: 0, maxWidth: 620 }}>
              {heroAdvisory}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', minWidth: 120 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5, color: C.mist, marginBottom: 4 }}>
                <Droplets size={12} style={{ color: C.sky }} />
                <span>Hydration</span>
              </div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 600, color: C.frost }}>
                {hydration} L
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5, color: C.mist, marginBottom: 4 }}>
                <Sun size={12} style={{ color: C.ember }} />
                <span>Safe sun</span>
              </div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 600, color: C.frost }}>
                {safeSun}
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: 4 CONDITION CARDS ────────────────────────────────── */}
        <section className="wp-grid-4" style={{ marginBottom: '1.5rem' }}>
          <ConditionCard
            icon={Brain}
            iconColor={C.ember}
            title="Migraine"
            risk={migraineRisk}
            riskColor={C.ember}
            score={migraineScore}
            reason={migraineRisk === 'Elevated' ? 'Pressure shifts or warmth may trigger vascular headaches.' : 'Barometric pressure is steady across the next 12 hours.'}
          />
          <ConditionCard
            icon={Wind}
            iconColor={C.pulse}
            title="Asthma"
            risk={asthmaRisk}
            riskColor={C.pulse}
            score={asthmaScore}
            reason={asthmaRisk === 'Low' ? 'Clean air and low ozone today.' : 'Elevated particulates present — keep medication nearby.'}
          />
          <ConditionCard
            icon={Activity}
            iconColor={C.orange}
            title="Arthritis"
            risk={arthritisRisk}
            riskColor={C.orange}
            score={arthritisScore}
            reason={humidity > 70 ? 'Damp air or cooler nights may cause joint stiffness.' : 'Comfortable humidity levels support joint mobility.'}
          />
          <ConditionCard
            icon={Thermometer}
            iconColor={C.sky}
            title="Heat stress"
            risk={heatRisk}
            riskColor={C.sky}
            score={heatScore}
            reason={heatRisk === 'Minimal' ? 'Mild temperatures across the afternoon.' : 'High ambient heat — hydrate frequently.'}
          />
        </section>

        {/* ── SECTION 3: POLLEN COUNT + UV INDEX TODAY ────────────────────── */}
        <section className="wp-grid-2" style={{ marginBottom: '3rem' }}>
          <div style={{ ...glass, padding: '1.5rem 1.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.35rem' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.16em', color: C.mist, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  POLLEN COUNT
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', fontWeight: 400, color: C.frost, margin: 0 }}>
                  Tree pollen running high
                </h2>
              </div>
              <Flower2 size={18} style={{ color: C.pulse }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <PollenBar label="Tree" sub="Oak, cypress" value={72} color={C.pulse} />
              <PollenBar label="Grass" sub="Ryegrass" value={38} color={C.ember} />
              <PollenBar label="Weed" sub="Ragweed" value={14} color={C.violet} />
              <PollenBar label="Mold" sub="Alternaria" value={46} color={C.sky} />
            </div>
          </div>

          <div style={{ ...glass, padding: '1.5rem 1.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.1rem' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.16em', color: C.mist, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  UV INDEX TODAY
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', fontWeight: 400, color: C.frost, margin: 0 }}>
                  Peaks at {maxDailyUV} around midday
                </h2>
              </div>
              <Sun size={18} style={{ color: C.ember }} />
            </div>

            <div style={{ width: '100%', height: 195 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={uvData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                  <defs>
                    <linearGradient id="uvCurveGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={C.coral} stopOpacity={0.38} />
                      <stop offset="55%" stopColor={C.ember} stopOpacity={0.18} />
                      <stop offset="95%" stopColor={C.ember} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgb(148 163 184 / 0.06)" vertical={false} />
                  <XAxis
                    dataKey="hour"
                    tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
                    tickLine={false}
                    axisLine={false}
                    interval={2}
                  />
                  <YAxis hide domain={[0, 'dataMax + 1']} />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(11, 18, 32, 0.94)',
                      border: `1px solid ${C.line}`,
                      borderRadius: 8,
                      color: C.frost,
                      fontFamily: 'var(--font-mono)',
                      fontSize: 12,
                    }}
                    itemStyle={{ color: C.ember }}
                    formatter={(v) => [`UV ${v}`, 'Index']}
                  />
                  <Area
                    type="monotone"
                    dataKey="uv"
                    stroke={C.ember}
                    strokeWidth={2.2}
                    fill="url(#uvCurveGrad)"
                    dot={false}
                    activeDot={{ r: 4, fill: C.ember }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* ── SECTION 4: ACTIVITY FORECAST ────────────────────────────────── */}
        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 400, color: C.frost, margin: '0 0 1.25rem' }}>
            Activity forecast
          </h2>

          <div className="wp-grid-4">
            <ActivityCard
              icon={Footprints}
              title="Running"
              subtitle={runScore >= 8 ? 'Best 7–10am' : 'Prefer early morning'}
              scoreNum={runScore}
            />
            <ActivityCard
              icon={Bike}
              title="Cycling"
              subtitle={cycleScore >= 8 ? 'Best 10am–1pm' : 'Moderate headwinds'}
              scoreNum={cycleScore}
            />
            <ActivityCard
              icon={Sun}
              title="Sunbathing"
              subtitle={maxDailyUV >= 5 ? 'SPF 30 after 11am' : 'Mild solar intensity'}
              scoreNum={sunScore}
            />
            <ActivityCard
              icon={Sprout}
              title="Gardening"
              subtitle="High tree pollen"
              scoreNum={gardenScore}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
