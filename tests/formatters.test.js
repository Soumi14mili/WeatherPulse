import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatTemp,
  formatWind,
  formatDate,
  formatTime,
  formatHour24,
  formatVisibility,
  formatPressure,
  formatPercentage,
  getWindDirection,
  getWindCompass,
} from '../src/utils/formatters.js';

test('scalar metric formatters handle finite values and invalid inputs', () => {
  assert.equal(formatTemp(18.6), '19°C');
  assert.equal(formatTemp(null), '--');
  assert.equal(formatWind(14.2), '14 km/h');
  assert.equal(formatWind(undefined), '--');
  assert.equal(formatVisibility(16000), '16.0 km');
  assert.equal(formatVisibility(NaN), '--');
  assert.equal(formatPressure(1013.8), '1014 hPa');
  assert.equal(formatPercentage(67.7), '68%');
});

test('date and time formatters return safe placeholders on bad inputs', () => {
  assert.equal(formatDate(null), '--');
  assert.equal(formatDate('not-a-date'), '--');
  assert.equal(formatTime(''), '--');
  assert.equal(formatHour24('invalid'), '--');
  assert.match(formatHour24('2026-12-03T15:30:00'), /^\d{2}:\d{2}$/);
});

test('wind direction helpers wrap cleanly around 360 degrees', () => {
  assert.equal(getWindDirection(0), 'N');
  assert.equal(getWindDirection(360), 'N');
  assert.equal(getWindDirection(-90), 'W');
  assert.equal(getWindCompass(247.5), 'WSW');
  assert.equal(getWindCompass(null), '');
});
