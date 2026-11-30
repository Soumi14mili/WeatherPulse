import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useWeatherContext } from '../../context/WeatherContext';
import { reverseGeocode } from '../../services/geocodingService';
import { fetchCurrentWeather } from '../../services/weatherService';
import {
  Navigation, Info, Layers, Droplets, Wind, Thermometer, Cloud,
  Sun, Moon, CloudSun, CloudRain, CloudDrizzle, CloudSnow, CloudLightning, CloudFog, MapPin,
} from 'lucide-react';
import toast from 'react-hot-toast';
import MapWeatherOverlay from './MapWeatherOverlay';
import { getWeatherInfo } from '../../utils/weatherCodes';

// Fix Leaflet default icon path issue in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom pulsing GPS dot marker
const createPulsingDotIcon = () =>
  L.divIcon({
    className: '',
    html: `
      <div style="position:relative;width:20px;height:20px;">
        <div style="
          position:absolute;inset:0;border-radius:50%;
          background:rgba(124,196,255,0.28);
          animation:gpsPulse 2s ease-out infinite;
        "></div>
        <div style="
          position:absolute;top:50%;left:50%;
          width:13px;height:13px;
          transform:translate(-50%,-50%);
          border-radius:50%;
          background:#7cc4ff;
          border:2.5px solid #e6edf7;
          box-shadow:0 0 12px rgba(124,196,255,0.8);
        "></div>
      </div>
      <style>
        @keyframes gpsPulse {
          0%   { transform:scale(1); opacity:0.85; }
          100% { transform:scale(3.4); opacity:0; }
        }
      </style>
    `,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -14],
  });

// Custom active city pin (#5eead4 pulse accent)
const createActiveCityIcon = () =>
  L.divIcon({
    className: '',
    html: `
      <div style="width:28px;height:38px;position:relative;filter:drop-shadow(0 6px 14px rgba(94,234,212,0.45));">
        <svg viewBox="0 0 28 38" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14 0C6.268 0 0 6.268 0 14c0 9.625 14 24 14 24S28 23.625 28 14C28 6.268 21.732 0 14 0z" fill="#5eead4"/>
          <circle cx="14" cy="14" r="7" fill="#060a13"/>
          <circle cx="14" cy="14" r="3.5" fill="#5eead4"/>
        </svg>
      </div>
    `,
    iconSize: [28, 38],
    iconAnchor: [14, 38],
    popupAnchor: [0, -38],
  });

function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 9, { duration: 1.4 });
    }
  }, [center, map]);
  return null;
}

function MapEventsHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function PopupWeatherIcon({ code, isDay = 1 }) {
  const props = { size: 28, strokeWidth: 1.6 };
  if (code === undefined || code === null || code <= 1) {
    return isDay
      ? <Sun {...props} style={{ color: '#fbbf24' }} />
      : <Moon {...props} style={{ color: '#7cc4ff' }} />;
  }
  if (code === 2) return <CloudSun {...props} style={{ color: '#fbbf24' }} />;
  if (code === 3) return <Cloud {...props} style={{ color: '#94a3b8' }} />;
  if (code === 45 || code === 48) return <CloudFog {...props} style={{ color: '#94a3b8' }} />;
  if (code >= 51 && code <= 57) return <CloudDrizzle {...props} style={{ color: '#7cc4ff' }} />;
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return <CloudSnow {...props} style={{ color: '#e6edf7' }} />;
  if (code >= 95) return <CloudLightning {...props} style={{ color: '#a78bfa' }} />;
  if (code >= 61 && code <= 82) return <CloudRain {...props} style={{ color: '#7cc4ff' }} />;
  return <CloudSun {...props} style={{ color: '#fbbf24' }} />;
}

export default function WeatherMap() {
  const { location, setLocation } = useWeatherContext();

  const [mapCenter, setMapCenter] = useState([37.7749, -122.4194]);
  const [gpsLocation, setGpsLocation] = useState(null);
  const [gpsAccuracy, setGpsAccuracy] = useState(null);
  const [clickedLocation, setClickedLocation] = useState(null);
  const [clickedWeatherData, setClickedWeatherData] = useState(null);
  const [fetchingClicked, setFetchingClicked] = useState(false);
  const [activeLayer, setActiveLayer] = useState('none');
  const [showLayerPanel, setShowLayerPanel] = useState(false);

  useEffect(() => {
    if (location?.lat && (location?.lon || location?.lng)) {
      setMapCenter([location.lat, location.lon ?? location.lng]);
    }
  }, [location]);

  const handleMapClick = async (lat, lng) => {
    if (fetchingClicked) return;
    setFetchingClicked(true);
    setClickedLocation(null);
    setClickedWeatherData(null);

    const loadingToast = toast.loading('Fetching weather…');
    try {
      const [geoInfo, rawWeather] = await Promise.all([
        reverseGeocode(lat, lng),
        fetchCurrentWeather(lat, lng),
      ]);
      toast.dismiss(loadingToast);

      const code = rawWeather.current.weather_code;
      const weatherInfo = getWeatherInfo(code, rawWeather.current.is_day);

      setClickedLocation({ ...geoInfo, lat, lng });
      setClickedWeatherData({
        temp: Math.round(rawWeather.current.temperature_2m),
        feelsLike: Math.round(rawWeather.current.apparent_temperature),
        humidity: rawWeather.current.relative_humidity_2m,
        windSpeed: Math.round(rawWeather.current.wind_speed_10m),
        condition: weatherInfo.description,
        code,
        isDay: rawWeather.current.is_day,
      });
    } catch (err) {
      console.error('Error fetching tapped weather:', err);
      toast.dismiss(loadingToast);
      toast.error('Could not get weather for this location.');
    } finally {
      setFetchingClicked(false);
    }
  };

  const handleSetCity = () => {
    if (clickedLocation) {
      setLocation({
        lat: clickedLocation.lat,
        lng: clickedLocation.lng,
        lon: clickedLocation.lng,
        name: clickedLocation.name,
        admin1: clickedLocation.admin1 || '',
        country: clickedLocation.country_code || clickedLocation.country || '',
      });
      setClickedLocation(null);
      setClickedWeatherData(null);
      toast.success(`Active city set to ${clickedLocation.name}`);
    }
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation not supported by your browser.');
      return;
    }
    toast.loading('Finding your location…', { id: 'gps' });
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const accuracy = position.coords.accuracy;

        setMapCenter([lat, lng]);
        setGpsLocation([lat, lng]);
        setGpsAccuracy(accuracy);
        toast.dismiss('gps');

        try {
          const geoInfo = await reverseGeocode(lat, lng);
          setLocation({
            lat,
            lng,
            lon: lng,
            name: geoInfo.name,
            admin1: geoInfo.admin1 || '',
            country: geoInfo.country_code || geoInfo.country || '',
          });
          toast.success(`Located: ${geoInfo.name}`);
        } catch {
          setLocation({ lat, lng, lon: lng, name: 'Current Location', admin1: '', country: '' });
          toast.success('Centered on your coordinates');
        }
      },
      () => {
        toast.dismiss('gps');
        toast.error('Location access denied or unavailable.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const activeCityIcon = createActiveCityIcon();
  const pulsingDotIcon = createPulsingDotIcon();

  const layerButtons = [
    { key: 'rain',   icon: Droplets,    label: 'Rain' },
    { key: 'clouds', icon: Cloud,       label: 'Clouds' },
    { key: 'temp',   icon: Thermometer, label: 'Temp' },
    { key: 'wind',   icon: Wind,        label: 'Wind' },
  ];

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 520, background: '#060a13' }}>
      <MapContainer
        center={mapCenter}
        zoom={8}
        zoomControl={false}
        style={{ width: '100%', height: '100%', minHeight: 520, background: '#060a13' }}
      >
        {/* Free Esri World Dark Gray Base + Labels (no API key watermark) */}
        <TileLayer
          attribution="Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ"
          url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
        />
        <TileLayer
          url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}"
        />

        {/* Weather overlay layer */}
        <MapWeatherOverlay activeLayer={activeLayer} />

        <MapUpdater center={mapCenter} />
        <MapEventsHandler onMapClick={handleMapClick} />

        {/* GPS pulsing dot + accuracy circle */}
        {gpsLocation && (
          <>
            {gpsAccuracy && gpsAccuracy < 5000 && (
              <Circle
                center={gpsLocation}
                radius={gpsAccuracy}
                pathOptions={{
                  color: '#7cc4ff',
                  fillColor: '#7cc4ff',
                  fillOpacity: 0.1,
                  weight: 1,
                  dashArray: '4 4',
                }}
              />
            )}
            <Marker position={gpsLocation} icon={pulsingDotIcon}>
              <Popup>
                <div style={{ textAlign: 'center', fontSize: 12, padding: '2px 4px', color: '#e6edf7' }}>
                  <div style={{ fontWeight: 600 }}>You are here</div>
                  {gpsAccuracy && (
                    <div style={{ color: '#94a3b8', fontSize: 11, marginTop: 2 }}>
                      ±{Math.round(gpsAccuracy)}m accuracy
                    </div>
                  )}
                </div>
              </Popup>
            </Marker>
          </>
        )}

        {/* Active city marker */}
        {location?.lat && (location?.lon || location?.lng) && (
          <Marker
            position={[location.lat, location.lon ?? location.lng]}
            icon={activeCityIcon}
          >
            <Popup>
              <div style={{ textAlign: 'center', minWidth: 130, padding: '2px 4px', color: '#e6edf7' }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{location.name}</div>
                {location.country && (
                  <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 1 }}>{location.country}</div>
                )}
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#5eead4', marginTop: 6, letterSpacing: '0.08em' }}>
                  ACTIVE DASHBOARD CITY
                </div>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Clicked location weather popup */}
        {clickedLocation && clickedWeatherData && (
          <Popup
            position={[clickedLocation.lat, clickedLocation.lng]}
            onClose={() => {
              setClickedLocation(null);
              setClickedWeatherData(null);
            }}
          >
            <div style={{ minWidth: 200, padding: '2px 2px', color: '#e6edf7', fontFamily: 'var(--font-sans)' }}>
              <div style={{ marginBottom: 10, paddingRight: 16 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: '#e6edf7' }}>{clickedLocation.name}</div>
                {clickedLocation.country && (
                  <div style={{ fontSize: 11, color: '#94a3b8' }}>{clickedLocation.country}</div>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <PopupWeatherIcon code={clickedWeatherData.code} isDay={clickedWeatherData.isDay} />
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 34, lineHeight: 0.95, color: '#e6edf7' }}>
                    {clickedWeatherData.temp}°
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#94a3b8', marginTop: 2 }}>
                    Feels {clickedWeatherData.feelsLike}°C
                  </div>
                </div>
              </div>

              <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 10 }}>
                {clickedWeatherData.condition}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 12 }}>
                <div style={{ background: 'rgb(255 255 255 / 0.05)', border: '1px solid rgb(148 163 184 / 0.12)', borderRadius: 8, padding: '6px 8px', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#94a3b8' }}>HUMIDITY</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#7cc4ff', marginTop: 2 }}>{clickedWeatherData.humidity}%</div>
                </div>
                <div style={{ background: 'rgb(255 255 255 / 0.05)', border: '1px solid rgb(148 163 184 / 0.12)', borderRadius: 8, padding: '6px 8px', textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#94a3b8' }}>WIND</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#5eead4', marginTop: 2 }}>{clickedWeatherData.windSpeed} km/h</div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSetCity}
                style={{
                  width: '100%',
                  padding: '0.55rem 0.75rem',
                  background: '#5eead4',
                  color: '#060a13',
                  border: 'none',
                  borderRadius: 9999,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Set as Active City
              </button>
            </div>
          </Popup>
        )}

        {/* Loading indicator */}
        {fetchingClicked && (
          <div style={{ position: 'absolute', inset: 0, zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            <div
              style={{
                background: 'rgba(11, 18, 32, 0.92)',
                border: '1px solid rgb(148 163 184 / 0.18)',
                borderRadius: 9999,
                padding: '0.55rem 1.15rem',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                backdropFilter: 'blur(16px)',
              }}
            >
              <div style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid #5eead4', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite' }} />
              <span style={{ fontSize: 12.5, color: '#e6edf7', fontWeight: 500 }}>Fetching weather…</span>
            </div>
          </div>
        )}
      </MapContainer>

      {/* ── Layer Toggle Panel ────────────────────────────────────────────── */}
      <div style={{ position: 'absolute', top: '1rem', right: '1rem', zIndex: 1000, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
        <button
          type="button"
          onClick={() => setShowLayerPanel((p) => !p)}
          title="Weather Layers"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
            padding: '0.55rem 0.9rem',
            borderRadius: 9999,
            background: showLayerPanel ? '#5eead4' : 'rgba(11, 18, 32, 0.88)',
            color: showLayerPanel ? '#060a13' : '#e6edf7',
            border: showLayerPanel ? '1px solid #5eead4' : '1px solid rgb(148 163 184 / 0.2)',
            backdropFilter: 'blur(16px)',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
          }}
        >
          <Layers size={14} />
          <span>Layers</span>
        </button>

        {showLayerPanel && (
          <div
            style={{
              width: 152,
              background: 'rgba(11, 18, 32, 0.94)',
              border: '1px solid rgb(148 163 184 / 0.16)',
              borderRadius: '0.9rem',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '0.55rem 0.8rem', borderBottom: '1px solid rgb(148 163 184 / 0.12)', fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: '#94a3b8', textTransform: 'uppercase' }}>
              Overlay
            </div>
            <button
              type="button"
              onClick={() => setActiveLayer('none')}
              style={{
                width: '100%',
                padding: '0.55rem 0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: activeLayer === 'none' ? 'rgb(94 234 212 / 0.12)' : 'transparent',
                color: activeLayer === 'none' ? '#5eead4' : '#94a3b8',
                border: 'none',
                fontSize: 12,
                fontWeight: 500,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <MapPin size={13} />
              <span>None</span>
            </button>
            {layerButtons.map(({ key, icon: Icon, label }) => {
              const active = activeLayer === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveLayer((prev) => (prev === key ? 'none' : key))}
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    background: active ? 'rgb(94 234 212 / 0.12)' : 'transparent',
                    color: active ? '#5eead4' : '#94a3b8',
                    border: 'none',
                    fontSize: 12,
                    fontWeight: 500,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <Icon size={13} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Find Me Button ─────────────────────────────────────────────────── */}
      <div style={{ position: 'absolute', bottom: '1.5rem', right: '1rem', zIndex: 1000 }}>
        <button
          type="button"
          onClick={handleLocateMe}
          title="Locate Me"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
            padding: '0.6rem 1rem',
            borderRadius: 9999,
            background: 'rgba(11, 18, 32, 0.9)',
            color: '#e6edf7',
            border: '1px solid rgb(94 234 212 / 0.32)',
            backdropFilter: 'blur(16px)',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)',
          }}
        >
          <Navigation size={14} style={{ color: '#5eead4' }} />
          <span>Find Me</span>
        </button>
      </div>

      {/* ── Info Banner ────────────────────────────────────────────────────── */}
      <div
        className="hidden sm:flex"
        style={{
          position: 'absolute',
          bottom: '1.5rem',
          left: '1rem',
          zIndex: 1000,
          maxWidth: 225,
          background: 'rgba(11, 18, 32, 0.88)',
          border: '1px solid rgb(148 163 184 / 0.16)',
          borderRadius: '0.9rem',
          padding: '0.75rem 0.9rem',
          backdropFilter: 'blur(16px)',
          alignItems: 'flex-start',
          gap: 10,
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
        }}
      >
        <Info size={14} style={{ color: '#5eead4', flexShrink: 0, marginTop: 2 }} />
        <div>
          <div style={{ fontSize: 11.5, fontWeight: 600, color: '#e6edf7', marginBottom: 2 }}>Tap anywhere</div>
          <p style={{ fontSize: 11, color: '#94a3b8', lineHeight: 1.45, margin: 0 }}>
            Inspect local weather on click, or toggle radar layers above.
          </p>
        </div>
      </div>
    </div>
  );
}
