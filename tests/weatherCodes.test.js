import test from 'node:test';
import assert from 'node:assert/strict';
import { getWeatherInfo } from '../src/utils/weatherCodes.js';

test('getWeatherInfo maps clear sky for day and night', () => {
  const day = getWeatherInfo(0, 1);
  assert.equal(day.description, 'Clear sky');
  assert.equal(day.icon, 'sun');

  const night = getWeatherInfo(0, 0);
  assert.equal(night.description, 'Clear sky');
  assert.equal(night.icon, 'moon');
});

test('getWeatherInfo handles rain and thunderstorm codes', () => {
  assert.equal(getWeatherInfo(63, 1).description, 'Moderate rain');
  assert.equal(getWeatherInfo(95, 1).description, 'Thunderstorm');
  assert.equal(getWeatherInfo(99, 0).icon, 'cloud-lightning');
});

test('getWeatherInfo returns safe fallback for unknown WMO code', () => {
  const unknown = getWeatherInfo(999, 1);
  assert.equal(unknown.description, 'Unknown');
  assert.equal(unknown.icon, 'help-circle');
});
