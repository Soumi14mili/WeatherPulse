/**
 * Pure health metrics and daytime UV curve calculations derived from weather + AQI sensors.
 */

export function computeWellnessScore({ aqi = 42, maxDailyUV = 6, humidity = 68, temp = 18 }) {
  const raw =
    9.4 -
    aqi / 75 -
    (maxDailyUV > 8 ? 1.4 : 0) -
    (humidity > 85 ? 0.8 : 0) -
    (temp > 34 || temp < 4 ? 1.2 : 0);
  return Math.min(9.8, Math.max(2.5, Number(raw.toFixed(1))));
}

export function computeHydrationLiters({ temp = 18, maxDailyUV = 6 }) {
  return (1.8 + Math.max(0, (temp - 15) * 0.045) + maxDailyUV * 0.03).toFixed(1);
}

export function computeSafeSunWindow(maxDailyUV = 6) {
  if (maxDailyUV >= 8) return '15 min';
  if (maxDailyUV >= 5) return '35 min';
  return '60 min';
}

export function computeConditionRisks({ aqi = 42, humidity = 68, temp = 18, pressure = 1014 }) {
  const migraineScore = pressure < 1006 || temp > 29 ? 6.5 : 3.2;
  const asthmaScore = aqi > 100 ? 7.6 : aqi > 50 ? 4.8 : 2.4;
  const arthritisScore = humidity > 75 || temp < 12 ? 6.2 : humidity > 60 ? 5.1 : 2.8;
  const heatScore = temp > 33 ? 7.8 : temp > 27 ? 4.4 : 1.2;

  return {
    migraine: {
      score: migraineScore,
      risk: migraineScore >= 5 ? 'Elevated' : 'Low',
      reason:
        migraineScore >= 5
          ? 'Pressure shifts or warmth may trigger vascular headaches.'
          : 'Barometric pressure is steady across the next 12 hours.',
    },
    asthma: {
      score: asthmaScore,
      risk: asthmaScore >= 7 ? 'High' : asthmaScore >= 4.5 ? 'Moderate' : 'Low',
      reason:
        asthmaScore < 4.5
          ? 'Clean air and low ozone today.'
          : 'Elevated particulates present — keep medication nearby.',
    },
    arthritis: {
      score: arthritisScore,
      risk: arthritisScore >= 6 ? 'Elevated' : arthritisScore >= 4.5 ? 'Moderate' : 'Low',
      reason:
        humidity > 70
          ? 'Damp air or cooler nights may cause joint stiffness.'
          : 'Comfortable humidity levels support joint mobility.',
    },
    heat: {
      score: heatScore,
      risk: heatScore >= 7 ? 'High' : heatScore >= 4 ? 'Moderate' : 'Minimal',
      reason:
        heatScore < 4
          ? 'Mild temperatures across the afternoon.'
          : 'High ambient heat — hydrate frequently.',
    },
  };
}

export function computeActivityScores({ aqi = 42, temp = 18, wind = 14, maxDailyUV = 6 }) {
  const run = aqi <= 75 && temp >= 8 && temp <= 29 ? 9 : 6;
  const cycling = aqi <= 80 && wind <= 26 ? 8 : 5;
  const sunbathing = maxDailyUV >= 4 && maxDailyUV <= 7 ? 5 : maxDailyUV > 7 ? 3 : 7;
  const gardening = aqi <= 90 ? 6 : 4;
  return { run, cycling, sunbathing, gardening };
}

export function buildUVData(peakUV, hourly = []) {
  const byHour = {};
  hourly.slice(0, 30).forEach((h) => {
    const hr = new Date(h.time).getHours();
    if (hr >= 6 && hr <= 19 && byHour[hr] === undefined) {
      byHour[hr] = Number((h.uv ?? 0).toFixed(1));
    }
  });

  const peak = Math.max(peakUV || 6, 2);
  const hours = Array.from({ length: 14 }, (_, i) => i + 6);
  const hasRealDaytime = hours.some((hr) => (byHour[hr] ?? 0) > 0);

  return hours.map((hr, i) => {
    const label = `${String(hr).padStart(2, '0')}:00`;
    if (hasRealDaytime && byHour[hr] !== undefined) {
      return { hour: label, uv: byHour[hr] };
    }
    const t = (i - 7) / 4.2;
    const val = hr === 19 || hr === 6 ? 0 : Math.max(0, Number((peak * Math.exp(-t * t)).toFixed(1)));
    return { hour: label, uv: val };
  });
}
