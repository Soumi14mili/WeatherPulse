import test from 'node:test';
import assert from 'node:assert/strict';
import { getAQILevel } from '../src/services/airQualityService.js';

test('getAQILevel covers all EPA US AQI category thresholds', () => {
  assert.equal(getAQILevel(0).level, 'Good');
  assert.equal(getAQILevel(50).level, 'Good');
  assert.equal(getAQILevel(51).level, 'Moderate');
  assert.equal(getAQILevel(100).level, 'Moderate');
  assert.equal(getAQILevel(125).level, 'Unhealthy for Sensitive Groups');
  assert.equal(getAQILevel(175).level, 'Unhealthy');
  assert.equal(getAQILevel(250).level, 'Very Unhealthy');
  assert.equal(getAQILevel(350).level, 'Hazardous');
});

test('getAQILevel safely clamps negative and non-finite inputs', () => {
  assert.equal(getAQILevel(-20).level, 'Good');
  assert.equal(getAQILevel(Number.NaN).level, 'Good');
  assert.equal(getAQILevel(undefined).level, 'Good');
});
