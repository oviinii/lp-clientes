import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AppleMark } from './AppleMark'
import { links, nav } from '../data/content'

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
          ? 'border-b border-line bg-forest/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-6 lg:px-10">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3"
          aria-label="Óticas Maçã Verde — início"
        >
          <AppleMark className="h-8 w-8 transition-transform duration-500 group-hover:-rotate-12" />
          <span className="leading-none">
            <span className="block font-display text-lg tracking-tight text-cream">
              Óticas Maçã Verde
            </span>
            <span className="mt-1 block text-[9px] uppercase tracking-[0.3em] text-cream-dim">
              Vale do Paraíba
            </span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Navegação principal"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] uppercase tracking-[0.24em] text-cream-dim transition hover:text-apple"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={links.whatsappLorena}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden items-center gap-2 rounded-full bg-apple px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest transition hover:bg-cream sm:inline-flex"
          >
            Agendar
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-cream transition hover:border-apple/50 lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-forest/95 px-6 pb-8 pt-4 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col" aria-label="Menu móvel">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/60 py-4 text-sm uppercase tracking-[0.2em] text-cream-dim transition hover:text-apple"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={links.whatsappLorena}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-apple px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest"
          >
            Agendar no WhatsApp
          </a>
        </div>
      )}
    </header>
  )
}
