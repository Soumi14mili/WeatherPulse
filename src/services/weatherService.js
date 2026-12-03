const BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const REQUEST_TIMEOUT_MS = 12000;

export const fetchCurrentWeather = async (lat, lng) => {
  return fetchForecast(lat, lng, 1);
};

export const fetchForecast = async (lat, lng, days = 10) => {
  if (!Number.isFinite(Number(lat)) || !Number.isFinite(Number(lng))) {
    throw new Error('Valid latitude and longitude coordinates are required');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const params = new URLSearchParams({
    latitude: lat,
    longitude: lng,
    hourly: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl,visibility,uv_index,surface_pressure',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant,uv_index_max',
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl,surface_pressure,visibility,is_day',
    timezone: 'auto',
    forecast_days: days,
  });

  try {
    const response = await fetch(`${BASE_URL}?${params.toString()}`, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Weather API responded with status ${response.status}`);
    }
    return response.json();
  } finally {
    clearTimeout(timeout);
  }
};
