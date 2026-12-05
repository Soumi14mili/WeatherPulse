import test from 'node:test'
import assert from 'node:assert/strict'
import { href, parseRoute, routes } from '../src/utils/routeParser.js'

test('parseRoute resolves hash routes, aliases, and fallback to home', () => {
  assert.equal(routes.length, 5)
  assert.equal(parseRoute('#/', '/'), 'home')
  assert.equal(parseRoute('#/forecast', '/'), 'forecast')
  assert.equal(parseRoute('#/air', '/'), 'air')
  assert.equal(parseRoute('#/air-quality', '/'), 'air')
  assert.equal(parseRoute('#/health', '/'), 'health')
  assert.equal(parseRoute('#/analytics', '/'), 'analytics')
  assert.equal(parseRoute('', '/forecast'), 'forecast')
  assert.equal(parseRoute('', '/air-quality'), 'air')
  assert.equal(parseRoute('#/unknown', '/unknown'), 'home')
})

test('href generates canonical hash URLs', () => {
  assert.equal(href('home'), '#/')
  assert.equal(href('forecast'), '#/forecast')
  assert.equal(href('air'), '#/air')
  assert.equal(href('health'), '#/health')
  assert.equal(href('analytics'), '#/analytics')
})
