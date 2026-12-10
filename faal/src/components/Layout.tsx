import { useState, type ReactNode } from 'react'
import {
  BadgeCheck,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react'
import { NAV, href, type RouteId } from '../lib/router'
import { WHATSAPP_DISPLAY, whatsappLink } from '../data/content'

export function Logo() {
  return (
    <a href={href('inicio')} className="font-display text-3xl font-bold tracking-tight">
      faal<span className="text-coral">.</span>
    </a>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-widest text-coral">{children}</p>
  )
}

function Topbar({ route }: { route: RouteId }) {
  const diplomaActive = route === 'consulta-de-diploma'
  return (
    <div className="bg-ink text-xs text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-2">
        <span>
          <Megaphone className="mr-2 inline h-3.5 w-3.5 text-sun" />
          2026 · Inscrições abertas!
        </span>
        <span className="flex gap-5">
          <a
            href={whatsappLink('Olá! Quero informações sobre matrículas na Faal.')}
            target="_blank"
            rel="noreferrer"
            className="hover:text-sun"
          >
            <MessageCircle className="mr-1 inline h-3.5 w-3.5" />
            {WHATSAPP_DISPLAY} · Matrículas
          </a>
          <a
            href={href('consulta-de-diploma')}
            className={`hidden sm:inline ${diplomaActive ? 'text-sun' : 'hover:text-sun'}`}
          >
            <BadgeCheck className="mr-1 inline h-3.5 w-3.5" />
            Consulta de Diploma
          </a>
        </span>
      </div>
    </div>
  )
}

function Header({ route }: { route: RouteId }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm font-medium xl:flex">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={href(item.id)}
              className={route === item.id ? 'text-coral' : 'hover:text-coral'}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={href('vestibular')}
            className="hidden rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink sm:inline-flex"
          >
            Vestibular 2027
          </a>
          <button
            type="button"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-ink/10 bg-cream px-5 py-5 xl:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={href(item.id)}
                onClick={() => setOpen(false)}
                className={route === item.id ? 'text-coral' : undefined}
              >
                {item.label}
              </a>
            ))}
            <a href={href('consulta-de-diploma')} onClick={() => setOpen(false)}>
              Consulta de Diploma
            </a>
            <a
              href={href('vestibular')}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-fit rounded-full bg-coral px-5 py-3 font-semibold text-white"
            >
              Vestibular 2027
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 text-sm md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl font-bold">
            faal<span className="text-coral">.</span>
          </p>
          <p className="mt-3 max-w-sm text-white/60">
            Faculdade de Administração e Artes de Limeira.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-white/70">
          <p className="font-semibold text-white">Navegue</p>
          <a href={href('a-faculdade')} className="hover:text-sun">A Faculdade</a>
          <a href={href('graduacao')} className="hover:text-sun">Graduação</a>
          <a href={href('pos-graduacao')} className="hover:text-sun">Pós-Graduação</a>
          <a href={href('vestibular')} className="hover:text-sun">Vestibular</a>
          <a href={href('consulta-de-diploma')} className="hover:text-sun">Consulta de Diploma</a>
        </div>
        <div className="flex flex-col gap-2 text-white/70">
          <p className="font-semibold text-white">Contato</p>
          <a
            href={whatsappLink('Olá! Quero informações sobre a Faal.')}
            target="_blank"
            rel="noreferrer"
            className="hover:text-sun"
          >
            <MessageCircle className="mr-2 inline h-4 w-4" />
            {WHATSAPP_DISPLAY}
          </a>
          <span>
            <MapPin className="mr-2 inline h-4 w-4" />
            Limeira · SP
          </span>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © 2026 Faal. Todos os direitos reservados.
      </div>
    </footer>
  )
}

export function CtaBanner({
  title,
  description,
  actionLabel,
  actionHref,
  tone = 'coral',
}: {
  title: string
  description?: string
  actionLabel: string
  actionHref: string
  tone?: 'coral' | 'sun' | 'ink'
}) {
  const tones = {
    coral: 'bg-coral text-white',
    sun: 'bg-sun text-ink',
    ink: 'bg-ink text-white',
  }
  const buttonTones = {
    coral: 'bg-ink text-white',
    sun: 'bg-ink text-white',
    ink: 'bg-coral text-white',
  }
  const external = actionHref.startsWith('http')
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24">
      <div
        className={`flex flex-wrap items-center justify-between gap-6 rounded-[2.5rem] p-10 md:p-14 ${tones[tone]}`}
      >
        <div>
          <h2 className="font-display text-3xl font-bold md:text-4xl">{title}</h2>
          {description && (
            <p className={`mt-2 ${tone === 'sun' ? 'text-ink/70' : 'text-white/80'}`}>
              {description}
            </p>
          )}
        </div>
        <a
          href={actionHref}
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
          className={`rounded-full px-8 py-4 font-semibold ${buttonTones[tone]}`}
        >
          {actionLabel}
        </a>
      </div>
    </section>
  )
}

export function Layout({ route, children }: { route: RouteId; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-cream font-sans text-ink antialiased">
      <Topbar route={route} />
      <Header route={route} />
      <main key={route}>{children}</main>
      <Footer />
    </div>
  )
}
