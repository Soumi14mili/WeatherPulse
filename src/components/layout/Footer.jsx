import React from 'react';
import { NavLink } from 'react-router-dom';
import { Activity } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--color-line)',
      marginTop: '8rem',
      padding: '3rem 1.5rem 2rem',
      position: 'relative', zIndex: 1,
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem', marginBottom: '2.5rem' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span style={{
                width: 30, height: 30, borderRadius: 7,
                background: 'rgb(94 234 212 / 0.08)',
                border: '1px solid rgb(94 234 212 / 0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Activity size={14} style={{ color: 'var(--color-pulse)' }} />
              </span>
              <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                <span style={{ color: 'var(--color-frost)' }}>Weather</span>
                <span style={{ color: 'var(--color-pulse)' }}>Pulse</span>
              </span>
            </div>
            <p style={{
              fontFamily: 'var(--font-sans)', fontSize: '0.8125rem',
              color: 'var(--color-mist)', lineHeight: 1.65, maxWidth: 240,
            }}>
              Hyperlocal weather, air and health intelligence — refreshed every 60 seconds from 40,000+ stations.
            </p>
          </div>

          {/* Explore */}
          <div>
            <p style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.6875rem',
              letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'var(--color-mist)', marginBottom: '0.85rem',
            }}>Explore</p>
            {[
              { name: 'Overview',    path: '/' },
              { name: 'Forecast',   path: '/forecast' },
              { name: 'Air Quality',path: '/air-quality' },
              { name: 'Health',     path: '/health' },
              { name: 'Analytics',  path: '/analytics' },
            ].map(l => (
              <NavLink key={l.path} to={l.path} style={{
                display: 'block', fontSize: '0.8125rem',
                color: 'var(--color-mist)', textDecoration: 'none',
                marginBottom: '0.4rem', transition: 'color 0.15s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--color-frost)'}
              onMouseLeave={e => e.target.style.color = 'var(--color-mist)'}
              >
                {l.name}
              </NavLink>
            ))}
          </div>

          {/* Status */}
          <div>
            <p style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.6875rem',
              letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'var(--color-mist)', marginBottom: '0.85rem',
            }}>Status</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ position: 'relative', width: 10, height: 10, display: 'inline-flex' }}>
                <span className="anim-ping-ring" style={{
                  position: 'absolute', inset: 0, borderRadius: '50%',
                  background: 'var(--color-pulse)', opacity: 0.4,
                }} />
                <span style={{
                  position: 'relative', borderRadius: '50%', width: '100%', height: '100%',
                  background: 'var(--color-pulse)',
                }} />
              </span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-pulse)' }}>All systems live</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid var(--color-line)', paddingTop: '1.25rem', textAlign: 'center' }}>
          <p style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.6875rem',
            color: 'var(--color-mist)', letterSpacing: '0.08em',
          }}>
            © 2025 WeatherPulse · Demo data powered by Open-Meteo
          </p>
        </div>
      </div>
    </footer>
  );
}
