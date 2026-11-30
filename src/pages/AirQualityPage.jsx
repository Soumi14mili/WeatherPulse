import React, { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid,
} from 'recharts';
import { Wind, Bike, Home, ShieldAlert } from 'lucide-react';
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
};

function aqiColor(val) {
  if (val <= 50) return C.pulse;
  if (val <= 100) return C.ember;
  if (val <= 150) return C.orange;
  if (val <= 200) return C.coral;
  return C.violet;
}

function aqiLabel(val) {
  if (val <= 50) return 'Good';
  if (val <= 100) return 'Moderate';
  if (val <= 150) return 'Sensitive';
  if (val <= 200) return 'Unhealthy';
  return 'Hazardous';
}

function AQIGauge({ aqi }) {
  const cx = 130;
  const cy = 118;
  const r = 82;
  const START_DEG = 135;
  const TOTAL_DEG = 270;
  const toRad = (d) => (d * Math.PI) / 180;

  const arcPath = (startDeg, endDeg, radius) => {
    const s = toRad(startDeg);
    const e = toRad(endDeg);
    const x1 = cx + radius * Math.cos(s);
    const y1 = cy + radius * Math.sin(s);
    const x2 = cx + radius * Math.cos(e);
    const y2 = cy + radius * Math.sin(e);
    const large = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${radius} ${radius} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  };

  // Scale 0..300 visually across 270deg (so 42 shows ~16% arc as seen in Figma)
  const fraction = Math.min(Math.max(aqi, 4), 250) / 250;
  const fillDeg = TOTAL_DEG * fraction;
  const bgPath = arcPath(START_DEG, START_DEG + TOTAL_DEG, r);
  const fillPath = arcPath(START_DEG, START_DEG + fillDeg, r);

  const badgeColor = aqiColor(aqi);
  const level = aqiLabel(aqi);

  // 25 radial tick marks around inner ring
  const ticks = Array.from({ length: 25 }, (_, i) => {
    const deg = START_DEG + (i / 24) * TOTAL_DEG;
    const rad = toRad(deg);
    return {
      x1: cx + (r - 17) * Math.cos(rad),
      y1: cy + (r - 17) * Math.sin(rad),
      x2: cx + (r - 12) * Math.cos(rad),
      y2: cy + (r - 12) * Math.sin(rad),
    };
  });

  const segments = [
    { label: 'Good', range: '0–50', color: C.pulse },
    { label: 'Moderate', range: '51–100', color: C.ember },
    { label: 'Sensitive', range: '101–150', color: C.orange },
    { label: 'Unhealthy', range: '151–200', color: C.coral },
    { label: 'Hazardous', range: '201+', color: C.violet },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', gap: '1.25rem' }}>
      <div style={{ width: '100%', maxWidth: 260, margin: '0 auto' }}>
        <svg viewBox="0 0 260 205" style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
          <defs>
            <filter id="aqiGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle tick marks */}
          {ticks.map((t, i) => (
            <line
              key={i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke="rgb(148 163 184 / 0.22)"
              strokeWidth="1.2"
            />
          ))}

          {/* Track arc */}
          <path d={bgPath} fill="none" stroke="rgb(148 163 184 / 0.1)" strokeWidth="14" strokeLinecap="round" />

          {/* Active arc */}
          <path
            d={fillPath}
            fill="none"
            stroke={badgeColor}
            strokeWidth="14"
            strokeLinecap="round"
            filter="url(#aqiGlow)"
          />

          {/* Labels inside gauge */}
          <text
            x={cx}
            y={cy - 34}
            textAnchor="middle"
            fill={C.mist}
            fontFamily="var(--font-mono)"
            fontSize="10"
            letterSpacing="2"
          >
            US AQI
          </text>
          <text
            x={cx}
            y={cy + 8}
            textAnchor="middle"
            fill={C.frost}
            fontFamily="var(--font-display)"
            fontSize="56"
          >
            {aqi}
          </text>

          {/* Status badge */}
          <rect x={cx - 34} y={cy + 28} width="68" height="22" rx="11" fill={`${badgeColor}20`} stroke={`${badgeColor}55`} strokeWidth="1" />
          <text
            x={cx}
            y={cy + 40}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={badgeColor}
            fontFamily="var(--font-sans)"
            fontSize="11"
            fontWeight="600"
          >
            {level}
          </text>
        </svg>
      </div>

      {/* Bottom 5-stop scale */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 4 }}>
        {segments.map((seg) => (
          <div key={seg.label}>
            <div style={{ height: 3, borderRadius: 999, background: seg.color, opacity: 0.75, marginBottom: 6 }} />
            <div style={{ fontSize: 10, color: C.mist, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {seg.label}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'rgb(148 163 184 / 0.55)' }}>
              {seg.range}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const POLLUTANT_META = {
  'PM2.5': { title: <>PM<sub style={{ fontSize: '0.68em', verticalAlign: 'baseline' }}>2.5</sub></>, full: 'Fine particles', color: C.pulse },
  'PM10':  { title: <>PM<sub style={{ fontSize: '0.68em', verticalAlign: 'baseline' }}>10</sub></>, full: 'Coarse particles', color: C.sky },
  'O₃':    { title: <>O<sub style={{ fontSize: '0.68em', verticalAlign: 'baseline' }}>3</sub></>, full: 'Ozone', color: C.ember },
  'NO₂':   { title: <>NO<sub style={{ fontSize: '0.68em', verticalAlign: 'baseline' }}>2</sub></>, full: 'Nitrogen dioxide', color: C.violet },
  'SO₂':   { title: <>SO<sub style={{ fontSize: '0.68em', verticalAlign: 'baseline' }}>2</sub></>, full: 'Sulfur dioxide', color: C.pulse },
  'CO':    { title: 'CO', full: 'Carbon monoxide', color: C.coral },
};
const POLLUTANT_ORDER = ['PM2.5', 'PM10', 'O₃', 'NO₂', 'SO₂', 'CO'];

function PollutantCard({ id, data }) {
  const meta = POLLUTANT_META[id] || { title: id, full: id, color: C.frost };
  const pct = Math.min(100, Math.max(4, Math.round(((data.value ?? 0) / (data.max || 1)) * 100)));

  return (
    <div
      style={{
        ...glass,
        borderRadius: '1rem',
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '0.85rem',
      }}
    >
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.2rem' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: C.frost, lineHeight: 1 }}>
            {meta.title}
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: C.mist }}>
            {pct}% of limit
          </span>
        </div>
        <div style={{ fontSize: 12, color: C.mist }}>{meta.full}</div>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.3rem', marginBottom: '0.65rem' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', color: C.frost, lineHeight: 1 }}>
            {typeof data.value === 'number' ? Number(data.value.toFixed(1)) : data.value}
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: C.mist }}>
            {data.unit}
          </span>
        </div>

        <div style={{ height: 5, borderRadius: 999, background: 'rgb(148 163 184 / 0.12)', overflow: 'hidden' }}>
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              borderRadius: 999,
              background: meta.color,
              transition: 'width 0.7s ease',
            }}
          />
        </div>
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const val = payload[0]?.value ?? 0;
  return (
    <div
      style={{
        background: 'rgba(11, 18, 32, 0.94)',
        border: `1px solid ${C.line}`,
        borderRadius: 8,
        padding: '6px 10px',
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        color: C.frost,
      }}
    >
      AQI {val} · {aqiLabel(val)}
    </div>
  );
}

export default function AirQualityPage() {
  const { airQualityData, location } = useWeatherContext();

  const aqi = airQualityData?.aqi ?? 42;
  const pollutants = airQualityData?.pollutants ?? {
    'PM2.5': { value: 9.8, unit: 'µg/m³', max: 35 },
    'PM10': { value: 21, unit: 'µg/m³', max: 150 },
    'O₃': { value: 48, unit: 'ppb', max: 70 },
    'NO₂': { value: 17, unit: 'ppb', max: 100 },
    'SO₂': { value: 3.0, unit: 'ppb', max: 75 },
    'CO': { value: 0.4, unit: 'ppm', max: 9 },
  };
  const history = airQualityData?.history ?? [];

  const headlineAccent = aqi <= 50
    ? 'the air is clean.'
    : aqi <= 100
    ? 'air is moderate.'
    : 'limit outdoor exposure.';

  const subtitleText = aqi <= 50
    ? `Air quality in ${location?.name || 'your area'} is satisfying and poses little or no risk.`
    : airQualityData?.description || 'Real-time atmospheric particulate monitoring refreshed every 60 seconds.';

  const chartData = useMemo(() => {
    if (history.length > 0) {
      return history.map((h, i) => ({
        hour: i,
        aqi: h.aqi ?? 0,
      }));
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

  const adviceCards = [
    {
      icon: Bike,
      color: C.pulse,
      title: 'Outdoor exercise',
      desc: aqi <= 100
        ? 'Ideal conditions. Go for that long run or ride.'
        : 'Consider shifting strenuous cardio indoors today.',
    },
    {
      icon: Home,
      color: C.sky,
      title: 'Ventilation',
      desc: aqi <= 75
        ? 'Open windows — outdoor air is cleaner than indoor.'
        : 'Keep windows closed during peak traffic hours.',
    },
    {
      icon: ShieldAlert,
      color: C.ember,
      title: 'Sensitive groups',
      desc: aqi <= 50
        ? 'No precautions needed. Air quality is healthy across sensors.'
        : 'Children and asthma sufferers should keep medication handy.',
    },
  ];

  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.frost }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'calc(80px + 3rem) 1.5rem 2rem' }}>

        {/* ── HEADER ──────────────────────────────────────────────────────── */}
        <header style={{ marginBottom: '2.5rem' }}>
          <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>
            • AIR QUALITY · LIVE SENSORS
          </div>
          <h1 className="hero-headline-sm" style={{ margin: '0 0 0.85rem', fontWeight: 400 }}>
            Breathe easy — <em className="text-gradient" style={{ fontStyle: 'italic' }}>{headlineAccent}</em>
          </h1>
          <p style={{ fontSize: '0.95rem', color: C.mist, maxWidth: 520, lineHeight: 1.6, margin: 0 }}>
            {subtitleText}
          </p>
        </header>

        {/* ── SECTION 1: US AQI GAUGE + 6 POLLUTANTS ─────────────────────── */}
        <section className="wp-grid-air-top" style={{ marginBottom: '1.5rem' }}>
          <div
            style={{
              ...glass,
              borderRadius: '1.15rem',
              padding: '1.75rem',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Radial ambient glow behind gauge */}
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
              <AQIGauge aqi={aqi} />
            </div>
          </div>

          <div className="wp-grid-pollutants">
            {POLLUTANT_ORDER.map((key) =>
              pollutants[key] ? <PollutantCard key={key} id={key} data={pollutants[key]} /> : null
            )}
          </div>
        </section>

        {/* ── SECTION 2: 24H TREND + NEARBY STATIONS ─────────────────────── */}
        <section className="wp-grid-asym" style={{ marginBottom: '1.5rem' }}>
          <div style={{ ...glass, borderRadius: '1.15rem', padding: '1.5rem 1.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.16em', color: C.mist, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  LAST 24 HOURS
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', fontWeight: 400, color: C.frost, margin: 0 }}>
                  24-hour particulate trajectory
                </h2>
              </div>
              <Wind size={18} style={{ color: C.pulse }} />
            </div>

            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} barCategoryGap="18%" margin={{ top: 6, right: 6, left: -16, bottom: 0 }}>
                <CartesianGrid stroke="rgb(148 163 184 / 0.07)" vertical={false} />
                <XAxis
                  dataKey="hour"
                  tickFormatter={(h) => (h % 4 === 0 ? `${String(h).padStart(2, '0')}h` : '')}
                  tick={{ fontFamily: 'var(--font-mono)', fontSize: 10, fill: C.mist }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 'dataMax + 15']}
                  tick={{ fontFamily: 'var(--font-mono)', fontSize: 10, fill: C.mist }}
                  axisLine={false}
                  tickLine={false}
                  width={36}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgb(148 163 184 / 0.06)' }} />
                <Bar dataKey="aqi" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, idx) => (
                    <Cell key={idx} fill={aqiColor(entry.aqi)} fillOpacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div style={{ ...glass, borderRadius: '1.15rem', padding: '1.5rem 1.75rem' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.16em', color: C.mist, textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              NEARBY STATIONS
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {stations.map((s, i) => (
                <div
                  key={s.name}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.85rem 0',
                    borderBottom: i < stations.length - 1 ? `1px solid rgb(148 163 184 / 0.08)` : 'none',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: s.color,
                        boxShadow: `0 0 8px ${s.color}`,
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontSize: 13.5, color: C.frost, fontWeight: 500 }}>{s.name}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: 12, color: C.mist }}>{s.label}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, color: s.color, minWidth: 24, textAlign: 'right' }}>
                      {s.val}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 3: ADVICE CARDS ─────────────────────────────────────── */}
        <section className="wp-grid-3" style={{ marginBottom: '2rem' }}>
          {adviceCards.map(({ icon: Icon, color, title, desc }) => (
            <div
              key={title}
              style={{
                ...glass,
                borderRadius: '1.15rem',
                padding: '1.35rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1rem',
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 9999,
                  background: `${color}14`,
                  border: `1px solid ${color}33`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={17} style={{ color }} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.frost, marginBottom: '0.3rem' }}>
                  {title}
                </div>
                <p style={{ fontSize: 13, color: C.mist, lineHeight: 1.55, margin: 0 }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
