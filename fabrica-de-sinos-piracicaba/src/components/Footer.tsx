import { MapPin, Phone } from 'lucide-react'
import type { SiteContent } from '../data/content'
import { InstagramIcon, WhatsAppIcon, YoutubeIcon } from './icons'

export function Footer({
  content,
  onHome,
  onAnchor,
  onBlog,
}: {
  content: SiteContent
  onHome: () => void
  onAnchor: (id: string) => void
  onBlog: () => void
}) {
  const f = content.footer
  return (
    <footer className="bg-ink-deep text-white/60">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.2fr_.8fr_.8fr] md:px-8">
        <div>
          <button onClick={onHome} aria-label="Ir para o início">
            <img
              src="/images/Logo-Perfil_Prancheta-1-1024x205.png"
              alt="Fábrica de Sinos Piracicaba"
              className="h-10 w-auto"
            />
          </button>
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{f.tagline}</p>
          <p className="mt-6 text-xs leading-relaxed text-white/40">
            {f.cnpj}
            <br />
            {f.location}
          </p>
          <div className="mt-6 flex gap-3">
            {f.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center border border-gold/30 text-champagne transition-colors hover:border-champagne hover:bg-gold hover:text-ink-deep"
              >
                {s.icon === 'instagram' ? <InstagramIcon className="h-4 w-4" /> : <YoutubeIcon className="h-4 w-4" />}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="eyebrow text-champagne">{f.contactTitle}</h3>
          <ul className="mt-6 space-y-4 text-sm">
            <li>
              <a href={f.phoneHref} className="flex items-start gap-3 transition-colors hover:text-champagne">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {f.phone}
              </a>
            </li>
            <li>
              <a
                href={f.whatsappHref}
                target="_blank"
                rel="noopener"
                className="flex items-start gap-3 transition-colors hover:text-champagne"
              >
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {f.whatsapp}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {f.address}
            </li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-champagne">{f.navTitle}</h3>
          <ul className="mt-6 space-y-3 text-sm">
            {content.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    onAnchor(item.id)
                  }}
                  className="transition-colors hover:text-champagne"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <button onClick={onBlog} className="transition-colors hover:text-champagne">
                {f.blog}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-6 text-[11px] tracking-wide text-white/40 md:flex-row md:items-center md:px-8">
          <p>{f.copyright}</p>
          <a
            href={f.developedByHref}
            target="_blank"
            rel="noopener"
            className="flex items-center gap-3 transition-opacity hover:opacity-100"
          >
            {f.developedBy}
            <img src="/images/Logo-Oficial_Negativo.png" alt="KBZA" className="h-5 w-auto opacity-70" />
          </a>
        </div>
      </div>
    </footer>
  )
}
