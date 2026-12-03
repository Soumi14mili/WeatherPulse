import React from 'react';
import { Footprints, Bike, Sun, Sprout } from 'lucide-react';
import { C, glassCard, fonts } from '../../styles/tokens';

function ActivityCard({ icon: Icon, title, subtitle, scoreNum }) {
  return (
    <div style={{ ...glassCard, padding: '1.35rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Icon size={18} style={{ color: C.pulse }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '0.5rem' }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.frost, marginBottom: '0.2rem' }}>{title}</div>
          <div style={{ fontSize: 12, color: C.mist }}>{subtitle}</div>
        </div>
        <div style={{ lineHeight: 1, flexShrink: 0 }}>
          <span style={{ ...fonts.serif, fontSize: '2.1rem', color: C.frost }}>{scoreNum}</span>
          <span style={{ ...fonts.mono, fontSize: 11, color: C.mist }}>/10</span>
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

export default function ActivityForecastGrid({ scores, maxDailyUV }) {
  return (
    <section style={{ marginBottom: '2rem' }}>
      <h2 style={{ ...fonts.serif, fontSize: '2rem', fontWeight: 400, color: C.frost, margin: '0 0 1.25rem' }}>
        Activity forecast
      </h2>

      <div className="wp-grid-4">
        <ActivityCard icon={Footprints} title="Running" subtitle={scores.run >= 8 ? 'Best 7–10am' : 'Prefer early morning'} scoreNum={scores.run} />
        <ActivityCard icon={Bike} title="Cycling" subtitle={scores.cycling >= 8 ? 'Best 10am–1pm' : 'Moderate headwinds'} scoreNum={scores.cycling} />
        <ActivityCard icon={Sun} title="Sunbathing" subtitle={maxDailyUV >= 5 ? 'SPF 30 after 11am' : 'Mild solar intensity'} scoreNum={scores.sunbathing} />
        <ActivityCard icon={Sprout} title="Gardening" subtitle="High tree pollen" scoreNum={scores.gardening} />
      </div>
    </section>
  );
}
