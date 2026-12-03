import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MONTHLY_DATA_BY_YEAR,
  generateHeatmapData,
  groupHeatmapIntoWeeks,
  getHeatmapTempColor,
} from '../src/utils/analyticsHelpers.js';
import { C } from '../src/styles/tokens.js';

test('monthly climate datasets contain 12 months for 2024 and 2025', () => {
  assert.equal(MONTHLY_DATA_BY_YEAR['2025'].length, 12);
  assert.equal(MONTHLY_DATA_BY_YEAR['2024'].length, 12);
  assert.equal(MONTHLY_DATA_BY_YEAR['2025'][0].month, 'Jan');
  assert.equal(MONTHLY_DATA_BY_YEAR['2025'][11].month, 'Dec');
});

test('heatmap generator builds 52x7 deterministic annual matrix', () => {
  const days = generateHeatmapData();
  assert.equal(days.length, 364);
  const weeks = groupHeatmapIntoWeeks(days);
  assert.equal(weeks.length, 52);
  assert.ok(weeks.every((w) => w.length === 7));
});

test('getHeatmapTempColor maps all 5 thermal color stops', () => {
  assert.equal(getHeatmapTempColor(4), '#1e3a5f');
  assert.equal(getHeatmapTempColor(10), C.sky);
  assert.equal(getHeatmapTempColor(15), C.pulse);
  assert.equal(getHeatmapTempColor(21), C.ember);
  assert.equal(getHeatmapTempColor(28), C.coral);
});
