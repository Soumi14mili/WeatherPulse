export const formatTemp = (celsius) =>
  Number.isFinite(celsius) ? `${Math.round(celsius)}°C` : '--';

export const formatWind = (kmh) =>
  Number.isFinite(kmh) ? `${Math.round(kmh)} km/h` : '--';

export const formatDate = (isoString, options = { weekday: 'short', month: 'short', day: 'numeric' }) => {
  if (!isoString) return '--';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '--';
  return date.toLocaleDateString('en-US', options);
};

export const formatTime = (isoString) => {
  if (!isoString) return '--';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '--';
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
};

export const formatHour24 = (isoString) => {
  if (!isoString) return '--';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '--';
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
};

export const formatVisibility = (meters) =>
  Number.isFinite(meters) ? `${(meters / 1000).toFixed(1)} km` : '--';

export const formatPressure = (hPa) =>
  Number.isFinite(hPa) ? `${Math.round(hPa)} hPa` : '--';

export const formatPercentage = (value) =>
  Number.isFinite(value) ? `${Math.round(value)}%` : '--';

export const getWindDirection = (degrees) => {
  if (!Number.isFinite(degrees)) return '--';
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = ((Math.round(degrees / 45) % 8) + 8) % 8;
  return directions[idx];
};

export const getWindCompass = (degrees) => {
  if (!Number.isFinite(degrees)) return '';
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const idx = ((Math.round(degrees / 22.5) % 16) + 16) % 16;
  return dirs[idx];
};
