import { C } from '../styles/tokens.js';

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const MONTHLY_DATA_BY_YEAR = {
  '2025': MONTHS.map((month, i) => ({
    month,
    temp: [11.2, 12.6, 13.8, 14.5, 16.0, 17.8, 18.4, 19.0, 20.4, 18.2, 14.8, 11.9][i],
    baseline: [10.1, 11.4, 12.4, 13.3, 14.7, 16.2, 16.8, 17.3, 18.1, 16.5, 13.2, 10.6][i],
    rain: [108, 92, 66, 28, 14, 4, 2, 3, 6, 26, 52, 98][i],
  })),
  '2024': MONTHS.map((month, i) => ({
    month,
    temp: [10.8, 12.1, 13.1, 14.0, 15.6, 17.4, 18.1, 18.5, 19.6, 17.7, 14.1, 11.2][i],
    baseline: [10.1, 11.4, 12.4, 13.3, 14.7, 16.2, 16.8, 17.3, 18.1, 16.5, 13.2, 10.6][i],
    rain: [118, 98, 72, 32, 16, 5, 1, 2, 10, 24, 61, 90][i],
  })),
};

export function generateHeatmapData() {
  return Array.from({ length: 52 * 7 }, (_, i) => {
    const seasonal = 15 + 8.5 * Math.sin(((i - 80) * Math.PI) / 182);
    const wave = Math.sin(i * 0.73) * 2.6 + Math.cos(i * 1.91) * 1.4;
    return { temp: seasonal + wave };
  });
}

export function groupHeatmapIntoWeeks(days = []) {
  const weeks = [];
  for (let w = 0; w < 52; w++) {
    weeks.push(days.slice(w * 7, w * 7 + 7));
  }
  return weeks;
}

export function getHeatmapTempColor(temp) {
  if (temp < 8) return '#1e3a5f';
  if (temp < 13) return C.sky;
  if (temp < 18) return C.pulse;
  if (temp < 23) return C.ember;
  return C.coral;
}
