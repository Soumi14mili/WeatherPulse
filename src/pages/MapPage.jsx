import React from 'react';
import { useWeatherContext } from '../context/WeatherContext';
import SearchBar from '../components/common/SearchBar';
import WeatherMap from '../components/map/WeatherMap';
import { Map } from 'lucide-react';

export default function MapPage() {
  const { location } = useWeatherContext();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-ink)', paddingTop: 'calc(80px + 2.5rem)', paddingBottom: '2rem' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <div className="eyebrow" style={{ marginBottom: '0.75rem' }}>• RADAR · INTERACTIVE MAP</div>
          <h1 className="hero-headline-sm" style={{ margin: '0 0 0.5rem' }}>
            Explore weather <em className="text-gradient" style={{ fontStyle: 'italic' }}>anywhere.</em>
          </h1>
          <p style={{ fontSize: '0.9375rem', color: 'var(--color-mist)', margin: 0 }}>
            Tap any coordinate for instant hyperlocal readings, toggle radar layers, or locate your position ({location?.name || 'San Francisco'}).
          </p>
        </div>

        <div className="glass" style={{ position: 'relative', height: 'calc(100vh - 240px)', minHeight: 520, borderRadius: '1.25rem', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '1rem', left: '1rem', right: '7.5rem', zIndex: 1000, display: 'flex', alignItems: 'center', gap: '0.75rem', pointerEvents: 'none' }}>
            <div className="glass" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.45rem 0.85rem', borderRadius: 9999, pointerEvents: 'auto' }}>
              <Map size={14} style={{ color: 'var(--color-pulse)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-frost)' }}>RADAR VIEW</span>
            </div>
            <div style={{ flex: 1, maxWidth: 360, pointerEvents: 'auto' }}>
              <SearchBar />
            </div>
          </div>
          <WeatherMap />
        </div>
      </div>
    </div>
  );
}
