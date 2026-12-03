const BASE_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality';
const REQUEST_TIMEOUT_MS = 12000;

export const fetchAirQuality = async (lat, lng) => {
  if (!Number.isFinite(Number(lat)) || !Number.isFinite(Number(lng))) {
    throw new Error('Valid latitude and longitude coordinates are required');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const params = new URLSearchParams({
    latitude: lat,
    longitude: lng,
    hourly: 'pm2_5,pm10,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone,us_aqi,european_aqi',
    current: 'pm2_5,pm10,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone,us_aqi,european_aqi',
    timezone: 'auto',
  });

  try {
    const response = await fetch(`${BASE_URL}?${params.toString()}`, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Air Quality API responded with status ${response.status}`);
    }
    return response.json();
  } finally {
    clearTimeout(timeout);
  }
};

export const getAQILevel = (aqi) => {
  const value = Number.isFinite(aqi) ? Math.max(0, aqi) : 0;
  if (value <= 50) return { level: 'Good', color: 'green', description: 'Air quality is considered satisfactory.', healthImplication: 'None' };
  if (value <= 100) return { level: 'Moderate', color: 'yellow', description: 'Air quality is acceptable.', healthImplication: 'Unusually sensitive people should consider limiting prolonged outdoor exertion.' };
  if (value <= 150) return { level: 'Unhealthy for Sensitive Groups', color: 'orange', description: 'Members of sensitive groups may experience health effects.', healthImplication: 'Children, active adults, and people with respiratory disease, such as asthma, should limit prolonged outdoor exertion.' };
  if (value <= 200) return { level: 'Unhealthy', color: 'red', description: 'Everyone may begin to experience health effects.', healthImplication: 'Active children and adults, and people with respiratory disease, such as asthma, should avoid prolonged outdoor exertion; everyone else, especially children, should limit prolonged outdoor exertion.' };
  if (value <= 300) return { level: 'Very Unhealthy', color: 'purple', description: 'Health warnings of emergency conditions.', healthImplication: 'Active children and adults, and people with respiratory disease, such as asthma, should avoid all outdoor exertion; everyone else, especially children, should limit outdoor exertion.' };
  return { level: 'Hazardous', color: 'maroon', description: 'Health alert: everyone may experience more serious health effects.', healthImplication: 'Everyone should avoid all outdoor exertion.' };
};
