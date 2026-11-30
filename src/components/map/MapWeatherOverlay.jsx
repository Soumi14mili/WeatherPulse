import React, { useEffect, useState } from 'react';
import { TileLayer } from 'react-leaflet';
import toast from 'react-hot-toast';

/**
 * Weather tile overlay layers:
 * - If VITE_OWM_API_KEY is configured, uses OpenWeatherMap 1.0 map layers.
 * - Without an OWM key, Rain uses free RainViewer radar tiles dynamically fetched
 *   from https://api.rainviewer.com/public/weather-maps.json (capped at maxNativeZoom=7).
 */

const OWM_KEY = import.meta.env.VITE_OWM_API_KEY;
const HAS_OWM_KEY = Boolean(OWM_KEY && OWM_KEY !== 'your_openweathermap_api_key_here');

const LAYER_CONFIGS = {
  rain: {
    id: 'precipitation_new',
    label: 'Precipitation',
    opacity: 0.65,
  },
  clouds: {
    id: 'clouds_new',
    label: 'Clouds',
    opacity: 0.55,
  },
  temp: {
    id: 'temp_new',
    label: 'Temperature',
    opacity: 0.55,
  },
  wind: {
    id: 'wind_new',
    label: 'Wind',
    opacity: 0.6,
  },
};

export { LAYER_CONFIGS };

export default function MapWeatherOverlay({ activeLayer }) {
  const [rainViewerUrl, setRainViewerUrl] = useState(null);

  useEffect(() => {
    if (!activeLayer || activeLayer === 'none') return;

    if (!HAS_OWM_KEY && activeLayer !== 'rain') {
      toast('Add VITE_OWM_API_KEY in .env to enable Clouds, Temp, and Wind layers.', {
        id: 'owm-key-hint',
      });
      return;
    }

    if (!HAS_OWM_KEY && activeLayer === 'rain' && !rainViewerUrl) {
      let cancelled = false;
      fetch('https://api.rainviewer.com/public/weather-maps.json')
        .then((res) => res.json())
        .then((data) => {
          if (cancelled) return;
          const past = data?.radar?.past;
          const latest = Array.isArray(past) && past.length > 0 ? past[past.length - 1] : null;
          if (data?.host && latest?.path) {
            setRainViewerUrl(`${data.host}${latest.path}/256/{z}/{x}/{y}/2/1_1.png`);
          }
        })
        .catch(() => {
          // Silently ignore transient radar metadata error
        });
      return () => {
        cancelled = true;
      };
    }
  }, [activeLayer, rainViewerUrl]);

  if (!activeLayer || activeLayer === 'none') return null;

  const config = LAYER_CONFIGS[activeLayer];
  if (!config) return null;

  if (!HAS_OWM_KEY) {
    if (activeLayer === 'rain' && rainViewerUrl) {
      return (
        <TileLayer
          url={rainViewerUrl}
          attribution='Radar &copy; <a href="https://www.rainviewer.com/">RainViewer</a>'
          opacity={0.6}
          maxNativeZoom={7}
          maxZoom={18}
          zIndex={500}
        />
      );
    }
    return null;
  }

  const tileUrl = `https://tile.openweathermap.org/map/${config.id}/{z}/{x}/{y}.png?appid=${OWM_KEY}`;

  return (
    <TileLayer
      url={tileUrl}
      attribution='&copy; <a href="https://openweathermap.org">OpenWeatherMap</a>'
      opacity={config.opacity}
      zIndex={500}
    />
  );
}
