import React, { useMemo, useState } from 'react';
import {
  ComposedChart, Line, Area, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';
import { TrendingUp, CloudRain, Flame, Snowflake, ThermometerSun } from 'lucide-react';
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

const glass = {
  background: 'linear-gradient(180deg, rgb(255 255 255 / 0.045), rgb(255 255 255 / 0.015))',
  border: `1px solid ${C.line}`,
  backdropFilter: 'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',
  borderRadius: '1.15rem',
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const DATA_BY_YEAR = {
  '2025': MONTHS.map((month, i) => ({
    month,
    temp: [11.2, 12.6, 13.8, 14.5, 16.0, 17.8, 18.4, 19.0, 20.4, 18.2, 14.8, 11.9][i],
    baseline: [10.1, 11.4, 12.4, 13.3, 14.7, 16.2, 16.8, 17.3, 18.1, 16.5, 13.2, 10.6][i],
    rain: [108, 92, 66, 28, 14, 4, 2, 3, 6, 26, 52, 98][i],
  })),
  '2024': MONTHS.map((month, i) => ({
    month,
    temp: [10.8, 12.1, 13.1, 14.0, 15.6, 17.4, 18.1, 18.5, 19.6, 17.7, 14.1, 11.2][i],
    baseline: [10.1, 11.4, 12.4, 13.3, 14.7, 16.2, 16.8, 17.3, 18.1, 16.5, 13.2, 10.6][i],
    rain: [118, 98, 72, 32, 16, 5, 1, 2, 10, 24, 61, 90][i],
  })),
};

// Deterministic pseudo-random 52x7 daily temperature grid
function generateHeatmapData() {
  return Array.from({ length: 52 * 7 }, (_, i) => {
    const seasonal = 15 + 8.5 * Math.sin(((i - 80) * Math.PI) / 182);
    const wave = Math.sin(i * 0.73) * 2.6 + Math.cos(i * 1.91) * 1.4;
    return { temp: seasonal + wave };
  });
}

function getTempColor(temp) {
  if (temp < 8) return '#1e3a5f';
  if (temp < 13) return C.sky;
  if (temp < 18) return C.pulse;
  if (temp < 23) return C.ember;
  return C.coral;
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: 'rgba(11, 18, 32, 0.94)',
        border: `1px solid ${C.line}`,
        borderRadius: 10,
        padding: '10px 14px',
        fontSize: 12,
        fontFamily: 'var(--font-mono)',
        color: C.frost,
      }}
    >
      <div style={{ marginBottom: 6, color: C.mist }}>{label}</div>
      {payload
        .filter((p) => p.name !== 'Temp area')
        .map((p) => (
          <div key={p.dataKey} style={{ color: p.color || C.frost, marginBottom: 2 }}>
            {p.name}: {p.value}
            {p.dataKey === 'rain' ? ' mm' : ' °C'}
          </div>
        ))}
    </div>
  );
}

function KpiCard({ label, icon: Icon, iconColor, value, unit, signal, signalColor }) {
  return (
    <div style={{ ...glass, padding: '1.25rem 1.35rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 12.5, color: C.mist }}>{label}</span>
        <Icon size={15} style={{ color: iconColor }} />
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginTop: '0.35rem' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: C.frost, lineHeight: 1 }}>
          {value}
        </span>
        <span style={{ fontSize: 13.5, color: C.mist }}>{unit}</span>
      </div>
      <div style={{ fontSize: 12, fontWeight: 500, color: signalColor }}>{signal}</div>
    </div>
  );
}

function YearPillBar({ label, value, total, gradient }) {
  const pct = Math.min(100, Math.max(2, (value / total) * 100));
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '112px 1fr 44px',
        alignItems: 'center',
        gap: '0.85rem',
      }}
    >
      <span style={{ fontSize: 12.5, color: C.mist, whiteSpace: 'nowrap' }}>{label}</span>
      <div style={{ height: 18, borderRadius: 9999, background: 'rgb(255 255 255 / 0.045)', overflow: 'hidden', padding: 2 }}>
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            borderRadius: 9999,
            background: gradient,
            transition: 'width 0.8s ease',
          }}
        />
      </div>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: C.frost, textAlign: 'right' }}>
        {value}
      </span>
    </div>
  );
}

export default function AnalyticsPage() {
  const { weatherData } = useWeatherContext();
  const [activeYear, setActiveYear] = useState('2025');

  const dailyTemps = weatherData?.daily?.map((d) => d.temp_max) || [];
  const dailyLows = weatherData?.daily?.map((d) => d.temp_min) || [];
  const hottestDay = dailyTemps.length > 0 ? Math.max(...dailyTemps).toFixed(1) : '34.2';
  const coldestNight = dailyLows.length > 0 ? Math.min(...dailyLows).toFixed(1) : '3.8';

  const monthlyData = DATA_BY_YEAR[activeYear];

  const heatmapData = useMemo(() => generateHeatmapData(), []);
  const weeks = useMemo(() => {
    const cols = [];
    for (let w = 0; w < 52; w++) {
      cols.push(heatmapData.slice(w * 7, w * 7 + 7));
    }
    return cols;
  }, [heatmapData]);

  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.frost }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'calc(80px + 3rem) 1.5rem 2rem' }}>

        {/* ── HEADER ──────────────────────────────────────────────────────── */}
        <header style={{ marginBottom: '2.5rem' }}>
          <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>
            • ANALYTICS · CLIMATE INTELLIGENCE
          </div>
          <h1 className="hero-headline-sm" style={{ margin: '0 0 0.85rem', fontWeight: 400 }}>
            A year of weather, <em className="text-gradient" style={{ fontStyle: 'italic' }}>read like a story.</em>
          </h1>
          <p style={{ fontSize: '0.95rem', color: C.mist, maxWidth: 520, lineHeight: 1.6, margin: 0 }}>
            Your local climate compared against three decades of history. Every month this year ran warmer than average.
          </p>
        </header>

        {/* ── SECTION 1: 4 KPI CARDS ──────────────────────────────────────── */}
        <section className="wp-grid-4" style={{ marginBottom: '1.5rem' }}>
          <KpiCard
            label="Vs. 30-yr average"
            icon={TrendingUp}
            iconColor={C.coral}
            value="1.3"
            unit="°C"
            signal="Warmer than normal"
            signalColor={C.coral}
          />
          <KpiCard
            label="Annual rainfall"
            icon={CloudRain}
            iconColor={C.sky}
            value="547"
            unit="mm"
            signal="−12% vs. normal"
            signalColor={C.sky}
          />
          <KpiCard
            label="Hottest day"
            icon={Flame}
            iconColor={C.ember}
            value={hottestDay}
            unit="°C"
            signal="Peak 10-day forecast"
            signalColor={C.ember}
          />
          <KpiCard
            label="Coldest night"
            icon={Snowflake}
            iconColor={C.pulse}
            value={coldestNight}
            unit="°C"
            signal="Overnight 10-day low"
            signalColor={C.pulse}
          />
        </section>

        {/* ── SECTION 2: MONTHLY TEMPERATURE & RAINFALL ───────────────────── */}
        <section style={{ ...glass, padding: '1.5rem 1.75rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.35rem' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: C.mist, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                MONTHLY TEMPERATURE & RAINFALL
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', fontWeight: 400, color: C.frost, margin: 0 }}>
                Consistently above the historical line
              </h2>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
              {/* Legend */}
              <div style={{ display: 'flex', gap: '1rem', fontSize: 12, color: C.mist }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 12, height: 2, background: C.ember }} /> Avg temp
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 12, borderTop: `1.5px dashed ${C.mist}` }} /> 30-yr
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: C.sky }} /> Rain
                </span>
              </div>

              {/* Segmented pill toggle matching white active pill */}
              <div className="seg-control">
                {['2025', '2024'].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setActiveYear(yr)}
                    className={`seg-btn ${activeYear === yr ? 'active' : ''}`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={275}>
            <ComposedChart data={monthlyData} margin={{ top: 8, right: 6, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="monthTempFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.ember} stopOpacity={0.22} />
                  <stop offset="95%" stopColor={C.ember} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgb(148 163 184 / 0.06)" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                yAxisId="left"
                domain={[8, 22]}
                tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}°`}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[0, 120]}
                tick={{ fill: C.mist, fontSize: 10, fontFamily: 'var(--font-mono)' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v}mm`}
              />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgb(148 163 184 / 0.05)' }} />
              <Bar
                yAxisId="right"
                dataKey="rain"
                name="Rain"
                fill={C.sky}
                fillOpacity={0.32}
                radius={[4, 4, 0, 0]}
                barSize={16}
              />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="temp"
                name="Temp area"
                stroke="none"
                fill="url(#monthTempFill)"
                tooltipType="none"
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="baseline"
                name="30-yr"
                stroke={C.mist}
                strokeDasharray="4 4"
                strokeWidth={1.3}
                dot={false}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="temp"
                name="Avg temp"
                stroke={C.ember}
                strokeWidth={2.2}
                dot={{ fill: C.ember, r: 3.5, strokeWidth: 0 }}
                activeDot={{ r: 5, fill: C.ember }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </section>

        {/* ── SECTION 3: 52-WEEK HEATMAP + YEAR IN NUMBERS ────────────────── */}
        <section className="wp-grid-asym" style={{ marginBottom: '2rem', alignItems: 'stretch' }}>
          {/* Left: 52-week Heatmap */}
          <div style={{ ...glass, padding: '1.5rem 1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: C.mist, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  DAILY TEMPERATURE · 52 WEEKS
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', fontWeight: 400, color: C.frost, margin: 0 }}>
                  The shape of a year
                </h2>
              </div>
              <ThermometerSun size={18} style={{ color: C.ember }} />
            </div>

            <div className="hide-scrollbar" style={{ overflowX: 'auto', paddingBottom: '0.5rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(52, minmax(9px, 1fr))',
                  gap: 3,
                  minWidth: 540,
                }}
              >
                {weeks.map((week, wi) => (
                  <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {week.map((day, di) => (
                      <div
                        key={di}
                        title={`Week ${wi + 1}, Day ${di + 1}: ${day.temp.toFixed(1)}°C`}
                        style={{
                          aspectRatio: '1 / 1',
                          width: '100%',
                          borderRadius: 3,
                          background: getTempColor(day.temp),
                          opacity: 0.9,
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: '1rem', fontFamily: 'var(--font-mono)', fontSize: 10, color: C.mist }}>
              <span>6°</span>
              {['#1e3a5f', C.sky, C.pulse, C.ember, C.coral].map((col) => (
                <span key={col} style={{ width: 16, height: 8, borderRadius: 2, background: col, display: 'inline-block' }} />
              ))}
              <span>26°+</span>
            </div>
          </div>

          {/* Right: Year in Numbers */}
          <div style={{ ...glass, padding: '1.5rem 1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: C.mist, letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: '1.35rem' }}>
              YEAR IN NUMBERS
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', flex: 1, justifyContent: 'center' }}>
              <YearPillBar
                label="Sunny days"
                value={214}
                total={365}
                gradient={`linear-gradient(90deg, rgba(251,191,36,0.35), ${C.ember})`}
              />
              <YearPillBar
                label="Rainy days"
                value={63}
                total={365}
                gradient={`linear-gradient(90deg, rgba(124,196,255,0.35), ${C.sky})`}
              />
              <YearPillBar
                label="Foggy mornings"
                value={88}
                total={365}
                gradient="linear-gradient(90deg, rgba(148,163,184,0.28), #cbd5e1)"
              />
              <YearPillBar
                label="Good-air days"
                value={301}
                total={365}
                gradient={`linear-gradient(90deg, rgba(94,234,212,0.35), ${C.pulse})`}
              />
              <YearPillBar
                label="Storm alerts"
                value={7}
                total={120}
                gradient={`linear-gradient(90deg, rgba(167,139,250,0.4), ${C.violet})`}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
