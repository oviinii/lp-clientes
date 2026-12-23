import { useEffect, useState } from 'react'
import { Menu, Phone, MapPin, X } from 'lucide-react'
import type { SiteContent } from '../data/content'
import { WhatsAppIcon } from './icons'

export function Navbar({
  content,
  isHome,
  onHome,
  onAnchor,
}: {
  content: SiteContent
  isHome: boolean
  onHome: () => void
  onAnchor: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const link = (id: string, label: string) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={(e) => {
        e.preventDefault()
        setOpen(false)
        onAnchor(id)
      }}
      className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.22em] text-white/70 transition-colors hover:text-champagne"
    >
      {label}
    </a>
  )

  return (
    <header
      className={`sticky top-0 z-50 border-b border-gold/20 bg-ink-deep/95 text-white backdrop-blur-md transition-shadow ${
        scrolled ? 'shadow-[0_18px_40px_-30px_rgba(0,0,0,.9)]' : ''
      }`}
    >
      <div
        className={`hidden overflow-hidden border-b border-white/5 transition-all duration-500 lg:block ${
          scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-5 text-[10px] uppercase tracking-[0.22em] text-white/45 md:px-8">
          <span className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-gold" />
            {content.footer.address}
          </span>
          <div className="flex items-center gap-6">
            <a
              href={content.footer.phoneHref}
              className="flex items-center gap-2 transition-colors hover:text-champagne"
            >
              <Phone className="h-3 w-3 text-gold" />
              {content.footer.phone}
            </a>
            <a
              href={content.footer.whatsappHref}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-2 transition-colors hover:text-champagne"
            >
              <WhatsAppIcon className="h-3 w-3 text-gold" />
              {content.footer.whatsapp}
            </a>
          </div>
        </div>
      </div>

      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-[height] duration-500 md:px-8 ${
          scrolled ? 'h-[68px]' : 'h-20'
        }`}
      >
        <button onClick={onHome} aria-label="Ir para o início" className="shrink-0">
          <img
            src="/images/Logo-Perfil_Prancheta-1-1024x205.png"
            alt="Fábrica de Sinos Piracicaba"
            className={`w-auto transition-all duration-500 ${scrolled ? 'h-8 md:h-9' : 'h-9 md:h-10'}`}
          />
        </button>

        <nav aria-label="Menu" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {content.nav.map((item) => link(item.id, item.label))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={content.switchHref}
            className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-champagne"
            title={content.switchLabel}
          >
            {content.switchLabel}
            <span className="border border-gold/40 px-2 py-1 text-[10px] text-champagne">{content.switchTo}</span>
          </a>
          <div className="hidden md:block">
            <a
              href={content.footer.whatsappHref}
              target="_blank"
              rel="noopener"
              className="btn btn-gold shrink-0 whitespace-nowrap !px-5 !py-3"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {content.navCta}
            </a>
          </div>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            className="p-2 text-champagne lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-gold/15 bg-ink-deep lg:hidden">
          <nav aria-label="Menu mobile" className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-6">
            {content.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  setOpen(false)
                  onAnchor(item.id)
                }}
                className="border-b border-white/5 py-4 font-display text-lg text-white/85 transition-colors hover:text-champagne"
              >
                {item.label}
              </a>
            ))}
            <a
              href={content.footer.whatsappHref}
              target="_blank"
              rel="noopener"
              className="btn btn-gold mt-5 self-start"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {content.navCta}
            </a>
          </nav>
        </div>
      )}
      {!isHome && (
        <span aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gold/30" />
      )}
    </header>
  )
}
