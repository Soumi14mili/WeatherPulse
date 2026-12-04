import { useEffect, useState } from 'react'

export const routes = [
  { id: 'home', label: 'Overview' },
  { id: 'forecast', label: 'Forecast' },
  { id: 'air', label: 'Air Quality' },
  { id: 'health', label: 'Health' },
  { id: 'analytics', label: 'Analytics' },
]

function parse() {
  const rawHash = window.location.hash.replace(/^#\/?/, '')
  const normalized = rawHash === 'air-quality' ? 'air' : rawHash
  if (routes.some((r) => r.id === normalized)) return normalized

  const path = window.location.pathname.replace(/^\/+|\/+$/g, '')
  const pathNormalized = path === 'air-quality' ? 'air' : path
  return routes.some((r) => r.id === pathNormalized) ? pathNormalized : 'home'
}

export function useRoute() {
  const [route, setRoute] = useState(parse)
  useEffect(() => {
    const on = () => {
      setRoute(parse())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', on)
    window.addEventListener('popstate', on)
    return () => {
      window.removeEventListener('hashchange', on)
      window.removeEventListener('popstate', on)
    }
  }, [])
  return route
}

export const href = (r) => `#/${r === 'home' ? '' : r}`
