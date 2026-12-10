import { useEffect, useState } from 'react'

export type SectionId =
  | 'inicio'
  | 'a-faculdade'
  | 'graduacao'
  | 'pos-graduacao'
  | 'extensao'
  | 'vestibular'
  | 'contato'
  | 'consulta-de-diploma'
  | 'cpa'
  | 'politica-de-privacidade'

export interface ParsedRoute {
  path: string
  section: SectionId
  slug?: string
}

const STATIC_PATHS: Record<string, SectionId> = {
  '': 'inicio',
  'a-faculdade': 'a-faculdade',
  graduacao: 'graduacao',
  'pos-graduacao': 'pos-graduacao',
  extensao: 'extensao',
  vestibular: 'vestibular',
  contato: 'contato',
  'consulta-de-diploma': 'consulta-de-diploma',
  cpa: 'cpa',
  'politica-de-privacidade': 'politica-de-privacidade',
}

export function parseHash(hash: string): ParsedRoute {
  const clean = hash.replace(/^#\/?/, '').split('?')[0].replace(/\/$/, '')
  if (clean in STATIC_PATHS) {
    return { path: clean, section: STATIC_PATHS[clean] }
  }
  const parts = clean.split('/')
  if (parts[0] === 'cursos' && parts[1]) {
    return { path: clean, section: 'graduacao', slug: parts[1] }
  }
  if (parts[0] === 'pos-graduacao' && parts[1]) {
    return { path: clean, section: 'pos-graduacao', slug: parts[1] }
  }
  if (parts[0] === 'extensao' && parts[1]) {
    return { path: clean, section: 'extensao', slug: parts[1] }
  }
  return { path: '', section: 'inicio' }
}

export function useHashRoute(): ParsedRoute {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHash(window.location.hash))

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash(window.location.hash))
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}

export function href(path: string): string {
  return path ? `#/${path}` : '#/'
}

export const NAV: { id: SectionId; label: string; path: string }[] = [
  { id: 'inicio', label: 'Início', path: '' },
  { id: 'a-faculdade', label: 'A Faculdade', path: 'a-faculdade' },
  { id: 'graduacao', label: 'Graduação', path: 'graduacao' },
  { id: 'pos-graduacao', label: 'Pós-Graduação', path: 'pos-graduacao' },
  { id: 'extensao', label: 'Extensão', path: 'extensao' },
  { id: 'vestibular', label: 'Vestibular', path: 'vestibular' },
  { id: 'contato', label: 'Contato', path: 'contato' },
]
