import { useEffect, useState } from 'react'

export type RouteId =
  | 'inicio'
  | 'a-faculdade'
  | 'graduacao'
  | 'pos-graduacao'
  | 'extensao'
  | 'vestibular'
  | 'contato'
  | 'consulta-de-diploma'

export const ROUTES: Record<RouteId, string> = {
  inicio: '#/',
  'a-faculdade': '#/a-faculdade',
  graduacao: '#/graduacao',
  'pos-graduacao': '#/pos-graduacao',
  extensao: '#/extensao',
  vestibular: '#/vestibular',
  contato: '#/contato',
  'consulta-de-diploma': '#/consulta-de-diploma',
}

export const NAV: { id: RouteId; label: string }[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'a-faculdade', label: 'A Faculdade' },
  { id: 'graduacao', label: 'Graduação' },
  { id: 'pos-graduacao', label: 'Pós-Graduação' },
  { id: 'extensao', label: 'Extensão' },
  { id: 'vestibular', label: 'Vestibular' },
  { id: 'contato', label: 'Contato' },
]

function parseHash(): RouteId {
  const key = window.location.hash.replace(/^#\/?/, '') as RouteId
  return key in ROUTES ? key : 'inicio'
}

export function useHashRoute(): RouteId {
  const [route, setRoute] = useState<RouteId>(() => parseHash())

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash())
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

export function href(id: RouteId): string {
  return ROUTES[id]
}
