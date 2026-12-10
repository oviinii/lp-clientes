import { useState, type FormEvent, type ReactNode } from 'react'
import {
  BadgeCheck,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react'
import { NAV, href, type SectionId } from '../lib/router'
import {
  ADDRESS_FULL,
  EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  LOGO_FOOTER,
  LOGO_HEADER,
  MAPS_EMBED_URL,
  PHONE_DISPLAY,
  PORTAL_ALUNO_URL,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from '../data/content'

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-widest text-royal">{children}</p>
  )
}

export function FacebookIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.3v3h2.4v7h2.8z" />
    </svg>
  )
}

export function InstagramIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function Topbar({ section }: { section: SectionId }) {
  return (
    <div className="bg-navy text-xs text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-2">
        <span>
          <Megaphone className="mr-2 inline h-3.5 w-3.5 text-sun" />
          2026 · Inscrições abertas!
        </span>
        <span className="flex flex-wrap items-center gap-4 sm:gap-5">
          <a
            href={whatsappLink('Olá! Quero informações sobre matrículas na Faal.')}
            target="_blank"
            rel="noreferrer"
            className="hover:text-sun"
          >
            <MessageCircle className="mr-1 inline h-3.5 w-3.5 text-zap" />
            {WHATSAPP_DISPLAY} · Matrículas
          </a>
          <a
            href={href('consulta-de-diploma')}
            className={`hidden sm:inline ${section === 'consulta-de-diploma' ? 'text-sun' : 'hover:text-sun'}`}
          >
            <BadgeCheck className="mr-1 inline h-3.5 w-3.5" />
            Consulta de Diploma
          </a>
          <a
            href={PORTAL_ALUNO_URL}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-sun hover:text-white"
          >
            Portal do Aluno (Unim)
            <ExternalLink className="ml-1 inline h-3.5 w-3.5" />
          </a>
        </span>
      </div>
    </div>
  )
}

function Header({ section }: { section: SectionId }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <a href={href('')} aria-label="Faal — Início" className="shrink-0">
          <img src={LOGO_HEADER} alt="Faal" className="h-12 w-auto" />
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium xl:flex">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={href(item.path)}
              className={
                section === item.id
                  ? 'border-b-2 border-sun pb-1 font-bold text-navy'
                  : 'text-royal hover:text-navy'
              }
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={href('vestibular')}
            className="hidden rounded-full bg-sun px-5 py-3 text-sm font-bold text-navy transition hover:bg-navy hover:text-white sm:inline-flex"
          >
            Vestibular 2027
          </a>
          <button
            type="button"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-navy/10 bg-white px-5 py-5 xl:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={href(item.path)}
                onClick={() => setOpen(false)}
                className={section === item.id ? 'font-bold text-navy' : 'text-royal'}
              >
                {item.label}
              </a>
            ))}
            <a href={href('consulta-de-diploma')} onClick={() => setOpen(false)} className="text-royal">
              Consulta de Diploma
            </a>
            <a
              href={PORTAL_ALUNO_URL}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-royal"
            >
              Portal do Aluno (Unim) <ExternalLink className="inline h-4 w-4" />
            </a>
            <a
              href={href('vestibular')}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-fit rounded-full bg-sun px-5 py-3 font-bold text-navy"
            >
              Vestibular 2027
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

const footerInput =
  'mt-1 w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white placeholder-white/60 focus:border-sky'

function FooterContactForm() {
  const [sent, setSent] = useState(false)
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const message =
      `Olá! Enviei uma mensagem pelo rodapé do site da Faal.\n\n` +
      `Nome: ${String(data.get('nome') ?? '')}\n` +
      `E-mail: ${String(data.get('email') ?? '')}\n` +
      `Telefone: ${String(data.get('telefone') ?? '')}\n` +
      `Mensagem: ${String(data.get('mensagem') ?? '')}`
    setSent(true)
    window.open(whatsappLink(message), '_blank')
  }
  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-xs font-medium text-white/80">
          Nome
          <input name="nome" required type="text" placeholder="Nome" className={footerInput} />
        </label>
        <label className="block text-xs font-medium text-white/80">
          E-mail
          <input name="email" required type="email" placeholder="E-mail" className={footerInput} />
        </label>
      </div>
      <label className="block text-xs font-medium text-white/80">
        Telefone
        <input name="telefone" required type="tel" placeholder="Telefone" className={footerInput} />
      </label>
      <label className="block text-xs font-medium text-white/80">
        Mensagem
        <textarea name="mensagem" required rows={3} placeholder="Mensagem" className={footerInput} />
      </label>
      <button
        type="submit"
        className="rounded-full bg-sky px-6 py-3 text-sm font-semibold text-white transition hover:bg-royal"
      >
        Enviar
        <Send className="ml-2 inline h-4 w-4" />
      </button>
      {sent && (
        <p role="status" className="text-xs text-sun">
          Abrimos o WhatsApp com a sua mensagem pronta — é só enviar por lá.
        </p>
      )}
    </form>
  )
}

function goOuvidoria() {
  window.setTimeout(() => {
    document.getElementById('ouvidoria')?.scrollIntoView({ behavior: 'smooth' })
  }, 400)
}

function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <img src={LOGO_FOOTER} alt="Faal" className="h-20 w-auto" />
          <p className="mt-4 max-w-xs text-sm text-white/70">
            Faculdade de Administração e Artes de Limeira.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook da Faal"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-royal"
            >
              <FacebookIcon />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram da Faal"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-royal"
            >
              <InstagramIcon />
            </a>
            <a
              href={href('a-faculdade')}
              onClick={goOuvidoria}
              aria-label="Ouvidoria da Faal"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-royal"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl">
            <iframe
              title="Mapa — Faal, Limeira"
              src={MAPS_EMBED_URL}
              className="h-44 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 text-sm text-white/75 lg:col-span-2">
          <p className="font-semibold text-white">Navegue</p>
          <a href={href('a-faculdade')} className="hover:text-sun">A Faculdade</a>
          <a href={href('cpa')} className="hover:text-sun">CPA</a>
          <a href={href('graduacao')} className="hover:text-sun">Graduação</a>
          <a href={href('pos-graduacao')} className="hover:text-sun">Pós-Graduação</a>
          <a href={href('extensao')} className="hover:text-sun">Extensão</a>
          <a href={href('vestibular')} className="hover:text-sun">Vestibular</a>
          <a href={href('consulta-de-diploma')} className="hover:text-sun">Consulta de Diploma</a>
          <a href={href('politica-de-privacidade')} className="hover:text-sun">Política de Privacidade</a>
          <a href={href('a-faculdade')} onClick={goOuvidoria} className="hover:text-sun">Ouvidoria</a>
        </div>

        <div className="flex flex-col gap-3 text-sm text-white/75 lg:col-span-3">
          <p className="font-semibold text-white">Contato</p>
          <span>
            <Mail className="mr-2 inline h-4 w-4 text-sun" />
            <a href={`mailto:${EMAIL}`} className="break-all hover:text-sun">{EMAIL}</a>
          </span>
          <span>
            <MapPin className="mr-2 inline h-4 w-4 shrink-0 text-sun" />
            {ADDRESS_FULL}
          </span>
          <span>
            <Phone className="mr-2 inline h-4 w-4 text-sun" />
            <a href="tel:+551934443240" className="hover:text-sun">
              {PHONE_DISPLAY} (Secretaria)
            </a>
          </span>
          <a
            href={whatsappLink('Olá! Quero informações sobre a Faal.')}
            target="_blank"
            rel="noreferrer"
            className="hover:text-sun"
          >
            <MessageCircle className="mr-2 inline h-4 w-4 text-zap" />
            {WHATSAPP_DISPLAY} (Matrículas)
          </a>
          <span>
            <Clock className="mr-2 inline h-4 w-4 text-sun" />
            Segunda a sexta, horário comercial
          </span>
        </div>

        <div className="lg:col-span-4">
          <p className="mb-4 font-semibold">Envie uma mensagem</p>
          <FooterContactForm />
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
}: {
  title: string
  description?: string
  actionLabel: string
  actionHref: string
}) {
  const external = actionHref.startsWith('http')
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-[2.5rem] bg-navy p-10 text-white md:p-14">
        <div>
          <h2 className="font-display text-3xl font-bold md:text-4xl">{title}</h2>
          {description && <p className="mt-2 text-white/75">{description}</p>}
        </div>
        <a
          href={actionHref}
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
          className="rounded-full bg-sun px-8 py-4 font-bold text-navy transition hover:bg-white"
        >
          {actionLabel}
        </a>
      </div>
    </section>
  )
}

export function Layout({ section, children }: { section: SectionId; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white font-sans text-navy antialiased">
      <Topbar section={section} />
      <Header section={section} />
      <main key={section}>{children}</main>
      <Footer />
    </div>
  )
}
