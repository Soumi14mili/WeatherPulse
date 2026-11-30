import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, X, Loader2 } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';
import { searchCities } from '../../services/geocodingService';
import { useWeatherContext } from '../../context/WeatherContext';
import { useFavorites } from '../../context/FavoritesContext';

const SearchBar = ({ className = '', onSelectCity }) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState([]);
  const wrapperRef = useRef(null);

  const debouncedQuery = useDebounce(query, 400);
  const { setLocation } = useWeatherContext();
  const { favorites } = useFavorites();

  useEffect(() => {
    const fetchCities = async () => {
      if (!debouncedQuery.trim()) {
        setResults([]);
        return;
      }
      setIsLoading(true);
      try {
        const data = await searchCities(debouncedQuery.trim());
        setResults(data || []);
      } catch (error) {
        console.error('Error searching cities', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCities();
  }, [debouncedQuery]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (city) => {
    const lat = city.latitude || city.lat;
    const lon = city.longitude || city.lng || city.lon;
    setLocation({
      lat,
      lng: lon,
      lon,
      name: city.name,
      admin1: city.admin1 || '',
      country: city.country_code || city.country || '',
    });
    setQuery('');
    setIsOpen(false);
    if (onSelectCity) onSelectCity();
  };

  return (
    <div ref={wrapperRef} className={className} style={{ position: 'relative', width: '100%', zIndex: 60 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          width: '100%',
          height: 38,
          borderRadius: 9999,
          background: 'rgb(255 255 255 / 0.05)',
          border: '1px solid rgb(148 163 184 / 0.16)',
          padding: '0 0.75rem',
          gap: '0.5rem',
        }}
      >
        <Search size={14} style={{ color: 'var(--color-mist)', flexShrink: 0 }} />
        <input
          id="search"
          type="text"
          placeholder="Search city..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--color-frost)',
            fontSize: '0.8125rem',
            fontFamily: 'var(--font-sans)',
          }}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setResults([]);
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-mist)',
              cursor: 'pointer',
              display: 'flex',
              padding: 0,
            }}
          >
            <X size={14} />
          </button>
        )}
      </div>

      {isOpen && (query || favorites?.length > 0) && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            background: 'rgba(11, 18, 32, 0.96)',
            border: '1px solid rgb(148 163 184 / 0.16)',
            borderRadius: '0.85rem',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
            overflow: 'hidden',
            zIndex: 70,
          }}
        >
          {isLoading ? (
            <div style={{ padding: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--color-mist)', fontSize: '0.8125rem' }}>
              <Loader2 size={15} className="animate-spin" style={{ color: 'var(--color-pulse)' }} />
              <span>Searching...</span>
            </div>
          ) : results.length > 0 ? (
            <ul style={{ listStyle: 'none', margin: 0, padding: '0.25rem 0', maxHeight: 240, overflowY: 'auto' }}>
              {results.map((city) => (
                <li
                  key={`${city.latitude}-${city.longitude}`}
                  onClick={() => handleSelect(city)}
                  style={{
                    padding: '0.6rem 0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    cursor: 'pointer',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgb(94 234 212 / 0.08)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                >
                  <MapPin size={14} style={{ color: 'var(--color-pulse)', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--color-frost)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {city.name} {city.country_code ? `(${city.country_code})` : ''}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--color-mist)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {city.admin1}{city.admin1 && city.country ? ', ' : ''}{city.country}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : query ? (
            <div style={{ padding: '0.9rem', textAlign: 'center', fontSize: '0.8125rem', color: 'var(--color-mist)' }}>
              No results found for "{query}"
            </div>
          ) : (
            <div style={{ padding: '0.4rem 0' }}>
              <div style={{ padding: '0.35rem 0.9rem', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-mist)' }}>
                Saved cities
              </div>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {favorites?.map((fav, i) => (
                  <li
                    key={i}
                    onClick={() => handleSelect(fav)}
                    style={{
                      padding: '0.55rem 0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgb(94 234 212 / 0.08)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                  >
                    <MapPin size={13} style={{ color: 'var(--color-pulse)' }} />
                    <span style={{ fontSize: '0.8125rem', color: 'var(--color-frost)' }}>{fav.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
