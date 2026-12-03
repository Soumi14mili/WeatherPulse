import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeWellnessScore,
  computeHydrationLiters,
  computeSafeSunWindow,
  computeConditionRisks,
  computeActivityScores,
  buildUVData,
} from '../src/utils/healthMetrics.js';

test('wellness score stays clamped between 2.5 and 9.8', () => {
  const high = computeWellnessScore({ aqi: 10, maxDailyUV: 3, humidity: 50, temp: 20 });
  assert.ok(high >= 2.5 && high <= 9.8);

  const extreme = computeWellnessScore({ aqi: 500, maxDailyUV: 11, humidity: 95, temp: 45 });
  assert.equal(extreme, 2.5);
});

test('hydration and safe sun calculations respond to heat and UV', () => {
  assert.equal(computeSafeSunWindow(9), '15 min');
  assert.equal(computeSafeSunWindow(6), '35 min');
  assert.equal(computeSafeSunWindow(2), '60 min');
  assert.ok(parseFloat(computeHydrationLiters({ temp: 35, maxDailyUV: 9 })) > parseFloat(computeHydrationLiters({ temp: 15, maxDailyUV: 2 })));
});

test('condition risks and activity scores return structured valid ranges', () => {
  const risks = computeConditionRisks({ aqi: 120, humidity: 82, temp: 36, pressure: 1001 });
  assert.equal(risks.migraine.risk, 'Elevated');
  assert.equal(risks.asthma.risk, 'High');
  assert.equal(risks.heat.risk, 'High');

  const activities = computeActivityScores({ aqi: 30, temp: 20, wind: 10, maxDailyUV: 5 });
  assert.equal(activities.run, 9);
  assert.equal(activities.cycling, 8);
});

test('buildUVData returns chronological 06:00-19:00 entries even when hourly starts at night', () => {
  const nightStartHourly = [
    { time: '2026-12-03T22:00:00', uv: 0 },
    { time: '2026-12-03T23:00:00', uv: 0 },
    { time: '2026-12-04T00:00:00', uv: 0 },
    { time: '2026-12-04T06:00:00', uv: 0.2 },
    { time: '2026-12-04T12:00:00', uv: 6.4 },
    { time: '2026-12-04T18:00:00', uv: 0.1 },
  ];

  const uvSeries = buildUVData(6, nightStartHourly);
  assert.equal(uvSeries.length, 14);
  assert.equal(uvSeries[0].hour, '06:00');
  assert.equal(uvSeries[13].hour, '19:00');
  // Midday peak must exceed early morning & dusk endpoints
  const midday = uvSeries.find((pt) => pt.hour === '12:00');
  assert.ok(midday.uv > uvSeries[0].uv);
  assert.ok(midday.uv > uvSeries[12].uv);
});
