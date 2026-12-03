import React from 'react';
import { TrendingUp, CloudRain, Flame, Snowflake } from 'lucide-react';
import { C, glassCard, fonts } from '../../styles/tokens';

function KpiCard({ label, icon: Icon, iconColor, value, unit, signal, signalColor }) {
  return (
    <div style={{ ...glassCard, padding: '1.25rem 1.35rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 12.5, color: C.mist }}>{label}</span>
        <Icon size={15} style={{ color: iconColor }} />
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginTop: '0.35rem' }}>
        <span style={{ ...fonts.serif, fontSize: '2.5rem', color: C.frost, lineHeight: 1 }}>{value}</span>
        <span style={{ fontSize: 13.5, color: C.mist }}>{unit}</span>
      </div>
      <div style={{ fontSize: 12, fontWeight: 500, color: signalColor }}>{signal}</div>
    </div>
  );
}

export default function ClimateKpiRow({ hottestDay, coldestNight }) {
  return (
    <section className="wp-grid-4" style={{ marginBottom: '1.5rem' }}>
      <KpiCard label="Vs. 30-yr average" icon={TrendingUp} iconColor={C.coral} value="1.3" unit="°C" signal="Warmer than normal" signalColor={C.coral} />
      <KpiCard label="Annual rainfall" icon={CloudRain} iconColor={C.sky} value="547" unit="mm" signal="−12% vs. normal" signalColor={C.sky} />
      <KpiCard label="Hottest day" icon={Flame} iconColor={C.ember} value={hottestDay} unit="°C" signal="Peak 10-day forecast" signalColor={C.ember} />
      <KpiCard label="Coldest night" icon={Snowflake} iconColor={C.pulse} value={coldestNight} unit="°C" signal="Overnight 10-day low" signalColor={C.pulse} />
    </section>
  );
}
