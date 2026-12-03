const BASE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const REQUEST_TIMEOUT_MS = 10000;

export const searchCities = async (name, count = 8) => {
  const trimmed = typeof name === 'string' ? name.trim() : '';
  if (!trimmed) return [];

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const params = new URLSearchParams({
    name: trimmed,
    count,
    language: 'en',
    format: 'json',
  });

  try {
    const response = await fetch(`${BASE_URL}?${params.toString()}`, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Geocoding API responded with status ${response.status}`);
    }
    const data = await response.json();
    if (!data.results) return [];

    return data.results.map((city) => ({
      name: city.name,
      country: city.country || '',
      admin1: city.admin1 || '',
      latitude: city.latitude,
      longitude: city.longitude,
      country_code: city.country_code || '',
    }));
  } finally {
    clearTimeout(timeout);
  }
};

export const reverseGeocode = async (lat, lng) => {
  if (!Number.isFinite(Number(lat)) || !Number.isFinite(Number(lng))) {
    throw new Error('Valid coordinates are required for reverse geocoding');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`;

  try {
    const response = await fetch(url, {
      headers: { 'Accept-Language': 'en' },
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Reverse geocoding responded with status ${response.status}`);
    }
    const data = await response.json();
    const address = data.address || {};

    const name =
      address.city ||
      address.town ||
      address.city_district ||
      address.suburb ||
      address.village ||
      address.municipality ||
      address.county ||
      address.state ||
      'Selected Location';

    return {
      name,
      country: address.country || '',
      admin1: address.state || '',
      latitude: parseFloat(lat),
      longitude: parseFloat(lng),
      country_code: address.country_code ? address.country_code.toUpperCase() : '',
    };
  } finally {
    clearTimeout(timeout);
  }
};
