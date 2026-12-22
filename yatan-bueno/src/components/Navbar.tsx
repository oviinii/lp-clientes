import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { HANDLE, INSTAGRAM_URL, NAV } from '../data/content'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || open
            ? 'border-b border-line bg-ink/95 backdrop-blur-md'
            : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8 lg:px-10">
          <a href="#top" onClick={() => setOpen(false)} className="flex items-baseline gap-2">
            <span className="display text-xl leading-none md:text-2xl">
              Yatan <span className="text-signal">Bueno</span>
            </span>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.22em] text-bone-dim sm:block">
              / o trem
            </span>
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-bone-dim transition-colors hover:text-bone"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="press hidden items-center gap-2 border border-signal bg-signal px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-signal-press sm:inline-flex"
            >
              {HANDLE}
              <ArrowUpRight size={14} />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="flex h-10 w-10 items-center justify-center border border-line text-bone md:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="menu-mobile"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-5 pb-8 pt-24 md:hidden"
        >
          <nav aria-label="Menu mobile" className="flex flex-col">
            {NAV.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-line py-5"
              >
                <span className="display text-3xl uppercase">{item.label}</span>
                <span className="font-mono text-xs text-bone-dim">0{i + 1}</span>
              </a>
            ))}
          </nav>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between bg-signal px-5 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-ink"
          >
            {HANDLE}
            <ArrowUpRight size={16} />
          </a>
        </div>
      ) : null}
    </>
  )
}
