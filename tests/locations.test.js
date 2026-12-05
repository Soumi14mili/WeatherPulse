import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {
  INDIA_ROWS,
  WORLD_ROWS,
  borrowNearestLandmark,
  buildPlace,
  distanceKm,
  skyFromCode,
  skyMeta,
} from '../src/utils/placeCatalog.js'

test('location catalog contains 35 Indian and 7 World cities with unique IDs and WebP assets', () => {
  assert.equal(INDIA_ROWS.length, 35)
  assert.equal(WORLD_ROWS.length, 7)

  const allIds = [...INDIA_ROWS, ...WORLD_ROWS].map((row) => row[0])
  assert.equal(new Set(allIds).size, 42)

  for (const [id] of INDIA_ROWS) {
    const landmarkFile = id === 'agra' ? `src/assets/landmarks/${id}.webp` : `src/assets/landmarks/in/${id}.webp`
    assert.equal(fs.existsSync(path.resolve(landmarkFile)), true, `Missing landmark asset: ${landmarkFile}`)
    assert.equal(fs.existsSync(path.resolve(`src/assets/thumbs/${id}.webp`)), true, `Missing thumb: ${id}.webp`)
  }
  for (const [id] of WORLD_ROWS) {
    assert.equal(fs.existsSync(path.resolve(`src/assets/landmarks/${id}.webp`)), true, `Missing world asset: ${id}.webp`)
    assert.equal(fs.existsSync(path.resolve(`src/assets/thumbs/${id}.webp`)), true, `Missing world thumb: ${id}.webp`)
  }
})

test('skyFromCode maps WMO codes into all 7 sky categories', () => {
  assert.equal(skyFromCode(0), 'clear')
  assert.equal(skyFromCode(1), 'partly')
  assert.equal(skyFromCode(2), 'partly')
  assert.equal(skyFromCode(3), 'cloudy')
  assert.equal(skyFromCode(45), 'fog')
  assert.equal(skyFromCode(48), 'fog')
  assert.equal(skyFromCode(61), 'rain')
  assert.equal(skyFromCode(73), 'snow')
  assert.equal(skyFromCode(85), 'snow')
  assert.equal(skyFromCode(95), 'storm')
  for (const key of Object.keys(skyMeta)) {
    assert.ok(skyMeta[key].label && skyMeta[key].tagline)
  }
})

test('borrowNearestLandmark assigns nearest Indian capital landmark via Haversine distance', () => {
  const indiaPlaces = INDIA_ROWS.map(buildPlace('india', (id) => `/img/${id}.webp`, (id) => `/th/${id}.webp`))
  assert.ok(distanceKm({ lat: 28.6129, lon: 77.2295 }, { lat: 28.4595, lon: 77.0266 }) < 35)

  const gurugram = borrowNearestLandmark(
    { id: 1270642, name: 'Gurugram', admin1: 'Haryana', latitude: 28.4595, longitude: 77.0266 },
    indiaPlaces,
  )
  assert.equal(gurugram.id, 'geo-1270642')
  assert.equal(gurugram.borrowedFrom, 'New Delhi')
  assert.equal(gurugram.landmark, 'India Gate')
  assert.equal(gurugram.region, 'Haryana, IN')
})
