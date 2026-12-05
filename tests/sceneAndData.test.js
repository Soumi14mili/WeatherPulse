import test from 'node:test'
import assert from 'node:assert/strict'
import { aqiLevel, aqiTrend, daily, hourly, monthly, pollutants, stations } from '../src/data.js'
import { landmarkFilter, mood, skySwatch } from '../src/utils/sceneMood.js'

test('sceneMood returns distinct day/night sky gradients and landmark CSS filters', () => {
  const skies = ['clear', 'partly', 'cloudy', 'fog', 'rain', 'snow', 'storm']
  for (const sky of skies) {
    const dayMood = mood(sky, true)
    const nightMood = mood(sky, false)
    assert.ok(dayMood.sky.startsWith('linear-gradient('))
    assert.ok(nightMood.sky.startsWith('linear-gradient('))
    assert.equal(skySwatch(sky, true), dayMood.sky)
    assert.ok(landmarkFilter(sky, true).includes('brightness('))
    assert.ok(landmarkFilter(sky, false).includes('brightness('))
  }
  assert.equal(mood('storm', false).key, 'night-storm')
  assert.equal(mood('clear', false).key, 'night-clear')
})

test('data datasets provide 24h hourly, 10-day daily, 6 pollutants, 5 stations, and 12 months', () => {
  assert.equal(hourly.length, 24)
  assert.equal(hourly[0].label, 'Now')
  assert.equal(daily.length, 10)
  assert.equal(pollutants.length, 6)
  assert.equal(aqiTrend.length, 24)
  assert.equal(stations.length, 5)
  assert.equal(monthly.length, 12)
})

test('aqiLevel categorizes EPA US AQI thresholds cleanly', () => {
  assert.equal(aqiLevel(42).label, 'Good')
  assert.equal(aqiLevel(75).label, 'Moderate')
  assert.equal(aqiLevel(125).label, 'Unhealthy for some')
  assert.equal(aqiLevel(180).label, 'Unhealthy')
})
