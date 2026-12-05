export const routes = [
  { id: 'home', label: 'Overview' },
  { id: 'forecast', label: 'Forecast' },
  { id: 'air', label: 'Air Quality' },
  { id: 'health', label: 'Health' },
  { id: 'analytics', label: 'Analytics' },
]

export function parseRoute(hash = '', pathname = '/') {
  const rawHash = String(hash).replace(/^#\/?/, '')
  const normalized = rawHash === 'air-quality' ? 'air' : rawHash
  if (routes.some((r) => r.id === normalized)) return normalized

  const path = String(pathname).replace(/^\/+|\/+$/g, '')
  const pathNormalized = path === 'air-quality' ? 'air' : path
  return routes.some((r) => r.id === pathNormalized) ? pathNormalized : 'home'
}

export const href = (r) => `#/${r === 'home' ? '' : r}`
