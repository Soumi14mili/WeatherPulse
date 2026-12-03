import React, { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, MapPin, Activity, LocateFixed, Map } from 'lucide-react';
import { useWeatherContext } from '../../context/WeatherContext';
import { reverseGeocode } from '../../services/geocodingService';
import SearchBar from '../common/SearchBar';
import toast from 'react-hot-toast';

const navLinks = [
  { name: 'Overview',    path: '/' },
  { name: 'Forecast',    path: '/forecast' },
  { name: 'Air Quality', path: '/air-quality' },
  { name: 'Health',      path: '/health' },
  { name: 'Analytics',   path: '/analytics' },
];

export default function Navbar() {
  const { location, setLocation } = useWeatherContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [locPopoverOpen, setLocPopoverOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const popoverRef = useRef(null);

  const cityName = location?.name || 'San Francisco';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setLocPopoverOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLocPopoverOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser.');
      return;
    }
    const toastId = toast.loading('Detecting location...');
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        try {
          const geo = await reverseGeocode(lat, lng);
          setLocation({
            lat,
            lng,
            lon: lng,
            name: geo.name,
            admin1: geo.admin1 || '',
            country: geo.country_code || geo.country || '',
          });
          toast.success(`Location set to ${geo.name}`, { id: toastId });
        } catch {
          setLocation({ lat, lng, lon: lng, name: 'Current Location', admin1: '', country: '' });
          toast.success('Centered on current coordinates', { id: toastId });
        }
        setLocPopoverOpen(false);
      },
      () => {
        toast.error('Location permission denied.', { id: toastId });
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  return (
    <header
      style={{
        position: 'fixed',
        inset: '0 0 auto 0',
        zIndex: 50,
        padding: scrolled ? '0.85rem 1.5rem 0' : '1.15rem 1.5rem 0',
        transition: 'padding 0.25s ease',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          borderRadius: 9999,
          padding: scrolled ? '0.45rem 1.1rem' : '0.45rem 0.5rem',
          background: scrolled
            ? 'linear-gradient(180deg, rgba(11, 18, 32, 0.85), rgba(6, 10, 19, 0.78))'
            : 'transparent',
          border: scrolled ? '1px solid var(--color-line)' : '1px solid transparent',
          backdropFilter: scrolled ? 'blur(22px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(22px)' : 'none',
          boxShadow: scrolled ? '0 12px 32px rgba(0, 0, 0, 0.45)' : 'none',
          transition: 'all 0.28s ease',
        }}
      >
        {/* ── Logo ── */}
        <NavLink
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: 'rgb(94 234 212 / 0.08)',
              border: '1px solid rgb(94 234 212 / 0.28)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'inset 0 0 12px rgb(94 234 212 / 0.12)',
            }}
          >
            <Activity size={16} style={{ color: 'var(--color-pulse)' }} />
          </span>
          <span style={{ fontWeight: 600, fontSize: '0.9375rem', letterSpacing: '-0.015em' }}>
            <span style={{ color: 'var(--color-frost)' }}>Weather</span>
            <span style={{ color: 'var(--color-pulse)' }}>Pulse</span>
          </span>
        </NavLink>

        {/* ── Center floating nav pill ── */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex"
          style={{
            alignItems: 'center',
            gap: '4px',
            background: 'rgb(255 255 255 / 0.04)',
            border: '1px solid var(--color-line)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderRadius: 9999,
            padding: '4px',
          }}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              style={({ isActive }) => ({
                fontFamily: 'var(--font-sans)',
                fontSize: '0.8125rem',
                fontWeight: isActive ? 600 : 500,
                padding: '0.38rem 0.95rem',
                borderRadius: 9999,
                textDecoration: 'none',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap',
                ...(isActive
                  ? {
                      background: 'var(--color-pulse)',
                      color: 'var(--color-ink)',
                      boxShadow: '0 0 18px rgb(94 234 212 / 0.32)',
                    }
                  : {
                      color: 'var(--color-mist)',
                    }),
              })}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* ── Right: Clickable Location Pill + Popover ── */}
        <div ref={popoverRef} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
          <button
            type="button"
            onClick={() => setLocPopoverOpen((v) => !v)}
            title="Change location or open Weather Map"
            aria-expanded={locPopoverOpen}
            aria-haspopup="dialog"
            aria-label={`Change location, currently ${cityName}`}
            className="hidden sm:inline-flex"
            style={{
              alignItems: 'center',
              gap: '0.4rem',
              background: locPopoverOpen ? 'rgb(255 255 255 / 0.07)' : 'transparent',
              border: '1px solid transparent',
              borderRadius: 9999,
              padding: '0.35rem 0.7rem',
              fontSize: '0.8125rem',
              color: 'var(--color-mist)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--color-frost)';
              e.currentTarget.style.background = 'rgb(255 255 255 / 0.05)';
            }}
            onMouseLeave={(e) => {
              if (!locPopoverOpen) {
                e.currentTarget.style.color = 'var(--color-mist)';
                e.currentTarget.style.background = 'transparent';
              }
            }}
          >
            <MapPin size={14} style={{ color: 'var(--color-pulse)' }} />
            <span style={{ maxWidth: 130, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {cityName}
            </span>
          </button>

          {locPopoverOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 10px)',
                right: 0,
                width: 300,
                background: 'rgba(11, 18, 32, 0.96)',
                border: '1px solid var(--color-line)',
                borderRadius: '1rem',
                padding: '0.9rem',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
                zIndex: 80,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65rem',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-mist)' }}>
                Change location
              </div>
              <SearchBar onSelectCity={() => setLocPopoverOpen(false)} />
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.15rem' }}>
                <button
                  type="button"
                  onClick={handleDetectLocation}
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    padding: '0.5rem 0.65rem',
                    borderRadius: '0.65rem',
                    background: 'rgb(94 234 212 / 0.1)',
                    border: '1px solid rgb(94 234 212 / 0.25)',
                    color: 'var(--color-pulse)',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  <LocateFixed size={13} />
                  <span>GPS Locate</span>
                </button>
                <NavLink
                  to="/map"
                  onClick={() => setLocPopoverOpen(false)}
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    padding: '0.5rem 0.65rem',
                    borderRadius: '0.65rem',
                    background: 'rgb(255 255 255 / 0.05)',
                    border: '1px solid var(--color-line)',
                    color: 'var(--color-frost)',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    textDecoration: 'none',
                  }}
                >
                  <Map size={13} />
                  <span>Weather Map</span>
                </NavLink>
              </div>
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="wp-mobile-only"
            aria-label="Toggle menu"
            style={{
              background: 'rgb(255 255 255 / 0.05)',
              border: '1px solid var(--color-line)',
              borderRadius: '0.6rem',
              cursor: 'pointer',
              color: 'var(--color-frost)',
              padding: '0.4rem',
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <div
          className="md:hidden"
          style={{
            maxWidth: 1280,
            margin: '0.5rem auto 0',
            background: 'rgba(11, 18, 32, 0.96)',
            border: '1px solid var(--color-line)',
            borderRadius: '1rem',
            padding: '1rem',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div style={{ marginBottom: '0.75rem' }}>
            <SearchBar onSelectCity={() => setMobileOpen(false)} />
          </div>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setMobileOpen(false)}
              style={({ isActive }) => ({
                display: 'block',
                padding: '0.65rem 0.75rem',
                borderRadius: '0.5rem',
                textDecoration: 'none',
                fontSize: '0.9375rem',
                fontWeight: isActive ? 600 : 400,
                marginBottom: '0.25rem',
                color: isActive ? 'var(--color-pulse)' : 'var(--color-mist)',
                background: isActive ? 'rgb(94 234 212 / 0.08)' : 'transparent',
              })}
            >
              {link.name}
            </NavLink>
          ))}
          <NavLink
            to="/map"
            onClick={() => setMobileOpen(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.65rem 0.75rem',
              borderRadius: '0.5rem',
              textDecoration: 'none',
              fontSize: '0.9375rem',
              color: 'var(--color-sky)',
            }}
          >
            <Map size={16} /> Interactive Map
          </NavLink>
        </div>
      )}
    </header>
  );
}
