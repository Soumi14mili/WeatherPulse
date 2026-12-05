import { useEffect, useState } from 'react'
import { href, parseRoute, routes } from './utils/routeParser'

export { href, routes }

export function useRoute() {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash, window.location.pathname))
  useEffect(() => {
    const on = () => {
      setRoute(parseRoute(window.location.hash, window.location.pathname))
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
