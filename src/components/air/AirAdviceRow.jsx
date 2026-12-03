import React from 'react';
import { Bike, Home, ShieldAlert } from 'lucide-react';
import { C, glassCard } from '../../styles/tokens';

export default function AirAdviceRow({ aqi }) {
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
    <section className="wp-grid-3" style={{ marginBottom: '2rem' }}>
      {adviceCards.map(({ icon: Icon, color, title, desc }) => (
        <div
          key={title}
          style={{
            ...glassCard,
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
            <div style={{ fontSize: 14, fontWeight: 600, color: C.frost, marginBottom: '0.3rem' }}>{title}</div>
            <p style={{ fontSize: 13, color: C.mist, lineHeight: 1.55, margin: 0 }}>{desc}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
