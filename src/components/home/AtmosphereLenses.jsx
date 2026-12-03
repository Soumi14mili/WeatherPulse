import React from 'react';
import { NavLink } from 'react-router-dom';
import { CloudSun, Leaf, HeartPulse, BarChart2, ArrowUpRight } from 'lucide-react';
import { C, fonts } from '../../styles/tokens';

export default function AtmosphereLenses({ aqiVal = 42 }) {
  const lenses = [
    {
      icon: CloudSun,
      iconColor: C.ember,
      tag: '10-day',
      title: 'Forecast',
      desc: 'Minute-by-minute precision for the next 10 days, down to your street.',
      href: '/forecast',
    },
    {
      icon: Leaf,
      iconColor: C.pulse,
      tag: `AQI ${aqiVal}`,
      title: 'Air Quality',
      desc: 'Live AQI and six pollutants tracked from neighbourhood sensors.',
      href: '/air-quality',
    },
    {
      icon: HeartPulse,
      iconColor: C.coral,
      tag: '6 indices',
      title: 'Health',
      desc: 'Pollen, UV and weather-triggered risks translated into plain advice.',
      href: '/health',
    },
    {
      icon: BarChart2,
      iconColor: C.violet,
      tag: '30 years',
      title: 'Analytics',
      desc: 'Decades of climate history compared with what is happening now.',
      href: '/analytics',
    },
  ];

  return (
    <>
      <div className="eyebrow" style={{ marginBottom: '1rem' }}>• ONE ATMOSPHERE, FOUR LENSES</div>

      <div className="wp-grid-2" style={{ alignItems: 'end', marginBottom: '3rem' }}>
        <h2
          style={{
            ...fonts.serif,
            fontSize: 'clamp(2.25rem, 4.2vw, 3.35rem)',
            fontWeight: 400,
            lineHeight: 1.08,
            color: C.frost,
            margin: 0,
          }}
        >
          Everything the air is telling you,
          <br />
          <em style={{ fontStyle: 'italic', color: C.mist }}>decoded.</em>
        </h2>
        <p
          className="wp-justify-end-desktop"
          style={{ fontSize: '0.9375rem', color: C.mist, lineHeight: 1.65, maxWidth: 380, margin: 0 }}
        >
          Each view is tuned for a different question — from “do I need a jacket?” to “is it safe to run?”
        </p>
      </div>

      <div className="wp-grid-4">
        {lenses.map(({ icon: Icon, iconColor, tag, title, desc, href }) => (
          <NavLink
            key={title}
            to={href}
            className="glass"
            style={{
              borderRadius: '1.25rem',
              padding: '1.65rem',
              display: 'flex',
              flexDirection: 'column',
              textDecoration: 'none',
              transition: 'transform 0.2s ease, border-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderColor = 'rgb(94 234 212 / 0.28)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = C.line;
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.75rem' }}>
              <Icon size={22} strokeWidth={1.6} style={{ color: iconColor }} />
              <span style={{ ...fonts.mono, fontSize: '0.6875rem', color: C.mist }}>{tag}</span>
            </div>

            <h3 style={{ ...fonts.serif, fontSize: '1.65rem', fontWeight: 400, color: C.frost, margin: '0 0 0.5rem' }}>
              {title}
            </h3>

            <p style={{ fontSize: '0.84375rem', color: C.mist, lineHeight: 1.6, margin: '0 0 1.4rem', flex: 1 }}>
              {desc}
            </p>

            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8125rem', fontWeight: 500, color: C.frost }}>
              <span>Explore</span>
              <ArrowUpRight size={14} style={{ color: C.mist }} />
            </span>
          </NavLink>
        ))}
      </div>
    </>
  );
}
