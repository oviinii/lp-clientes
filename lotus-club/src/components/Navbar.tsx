import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { WA } from '../data/content'

const links = [
  { href: '#modalidades', label: 'Modalidades' },
  { href: '#beneficios', label: 'Benefícios' },
  { href: '#estrutura', label: 'Por que nós' },
  { href: '#professores', label: 'Professores' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#local', label: 'Local' },
  { href: '#faq', label: 'FAQ' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? 'border-b border-line-light bg-ink/95 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#top" className="flex items-center gap-3 text-cream">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 font-display text-lg text-gold">
            L
          </span>
          <span className="leading-none">
            <span className="block font-display text-lg tracking-[0.12em]">LOTUS CLUB</span>
            <span className="mt-1 block font-sans text-[9px] uppercase tracking-[0.28em] text-cream/60">
              Jiu Jitsu · Guaratinguetá
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-6 xl:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-sans text-[11px] uppercase tracking-[0.18em] text-cream/70 transition-colors hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href={WA.experimental}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-jade px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-jade-deep xl:inline-flex"
        >
          Aula grátis
        </a>

        <button
          type="button"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
          className="text-cream xl:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-line-light bg-ink/95 backdrop-blur-md xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line-light py-3 font-sans text-sm uppercase tracking-[0.18em] text-cream/80"
              >
                {l.label}
              </a>
            ))}
            <a
              href={WA.experimental}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex w-full justify-center rounded-full bg-jade px-5 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              Agendar aula experimental grátis
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
