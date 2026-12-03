import React from 'react';
import { C, glassCard, fonts } from '../../styles/tokens';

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
        ...glassCard,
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
          <span style={{ ...fonts.serif, fontSize: '1.5rem', color: C.frost, lineHeight: 1 }}>{meta.title}</span>
          <span style={{ ...fonts.mono, fontSize: 10, color: C.mist }}>{pct}% of limit</span>
        </div>
        <div style={{ fontSize: 12, color: C.mist }}>{meta.full}</div>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.3rem', marginBottom: '0.65rem' }}>
          <span style={{ ...fonts.serif, fontSize: '1.65rem', color: C.frost, lineHeight: 1 }}>
            {typeof data.value === 'number' ? Number(data.value.toFixed(1)) : data.value}
          </span>
          <span style={{ ...fonts.mono, fontSize: 11, color: C.mist }}>{data.unit}</span>
        </div>

        <div style={{ height: 5, borderRadius: 999, background: 'rgb(148 163 184 / 0.12)', overflow: 'hidden' }}>
          <div style={{ width: `${pct}%`, height: '100%', borderRadius: 999, background: meta.color, transition: 'width 0.7s ease' }} />
        </div>
      </div>
    </div>
  );
}

export default function PollutantGrid({ pollutants = {} }) {
  return (
    <div className="wp-grid-pollutants">
      {POLLUTANT_ORDER.map((key) =>
        pollutants[key] ? <PollutantCard key={key} id={key} data={pollutants[key]} /> : null
      )}
    </div>
  );
}
