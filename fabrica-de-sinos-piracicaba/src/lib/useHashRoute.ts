import { useCallback, useEffect, useState } from 'react'

export type Route =
  | { name: 'home'; lang: 'pt' | 'es' }
  | { name: 'blog' }
  | { name: 'post'; slug: string }

function parse(hash: string): Route {
  const h = hash.replace(/^#\/?/, '')
  if (h === 'es') return { name: 'home', lang: 'es' }
  if (h === 'blog') return { name: 'blog' }
  if (h.startsWith('blog/')) return { name: 'post', slug: h.slice(5) }
  return { name: 'home', lang: 'pt' }
}

export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash))

  useEffect(() => {
    const onChange = () => {
      const h = window.location.hash
      if (h === '' || h.startsWith('#/')) setRoute(parse(h))
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const navigate = useCallback((to: string) => {
    if (window.location.hash === to) {
      setRoute(parse(to))
      return
    }
    window.location.hash = to
  }, [])

  return { route, navigate }
}
