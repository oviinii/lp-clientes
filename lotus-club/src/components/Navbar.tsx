import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { LotusMark } from './LotusMark'
import { WA } from '../data/content'

const NAV = [
  { label: 'Início', href: '#top' },
  { label: 'Jornada', href: '#jornada' },
  { label: 'Modalidades', href: '#modalidades' },
  { label: 'Professores', href: '#professores' },
  { label: 'Onde treinar', href: '#local' },
  { label: 'Contato', href: '#contato' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'border-b border-line bg-ink/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-6 lg:px-10">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3"
          aria-label="Lotus Club Jiu Jitsu Guaratinguetá — início"
        >
          <LotusMark className="h-8 w-8 text-chalk-bright transition-transform duration-500 group-hover:-rotate-12" />
          <span className="leading-none">
            <span className="block font-display text-lg font-semibold uppercase tracking-wide text-cream">
              Lotus Club
            </span>
            <span className="mt-1 block text-[9px] uppercase tracking-[0.3em] text-cream-dim">
              Jiu Jitsu · Guaratinguetá
            </span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-7 xl:flex"
          aria-label="Navegação principal"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] uppercase tracking-[0.22em] text-cream-dim transition hover:text-chalk-bright"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={WA.experimental}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden items-center gap-2 rounded-full bg-chalk px-5 py-2.5 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition hover:bg-chalk-bright hover:text-ink sm:inline-flex"
          >
            Aula grátis
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-cream transition hover:border-chalk/60 xl:hidden"
            aria-expanded={open}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-ink/95 px-6 pb-8 pt-4 backdrop-blur-xl xl:hidden">
          <nav className="flex flex-col" aria-label="Menu móvel">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/60 py-4 text-sm uppercase tracking-[0.2em] text-cream-dim transition hover:text-chalk-bright"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={WA.experimental}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-chalk px-5 py-3 font-display text-[11px] uppercase tracking-[0.18em] text-ink"
          >
            Agendar aula experimental grátis
          </a>
        </div>
      )}
    </header>
  )
}
