import {
  INDIA_ROWS,
  WORLD_ROWS,
  borrowNearestLandmark,
  buildPlace,
  skyFromCode,
  skyMeta,
} from './utils/placeCatalog'

const images = import.meta.glob('./assets/landmarks/**/*.webp', { eager: true, query: '?url', import: 'default' })
const thumbs = import.meta.glob('./assets/thumbs/*.webp', { eager: true, query: '?url', import: 'default' })
const asset = (m, id) => Object.entries(m).find(([k]) => k.endsWith(`/${id}.webp`))?.[1] ?? ''

export const indiaPlaces = INDIA_ROWS.map(buildPlace('india', (id) => asset(images, id), (id) => asset(thumbs, id)))
export const worldPlaces = WORLD_ROWS.map(buildPlace('world', (id) => asset(images, id), (id) => asset(thumbs, id)))
export const places = [...indiaPlaces, ...worldPlaces]
export const featuredIds = ['delhi', 'mumbai', 'jaipur', 'kolkata', 'bengaluru', 'agra']

/** Build a Place for any Indian town, borrowing the nearest capital's landmark. */
export function townPlace(t) {
  return borrowNearestLandmark(t, indiaPlaces)
}

export { skyFromCode, skyMeta }
