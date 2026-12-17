import { AppleMark } from './AppleMark'
import { links, units } from '../data/content'

const socials = [
  { label: 'Instagram', href: links.instagram },
  { label: 'Facebook', href: links.facebook },
  { label: 'TikTok', href: links.tiktok },
  { label: 'YouTube', href: links.youtube },
]

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line bg-forest">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-10">
        <div>
          <a href="#top" className="flex items-center gap-3">
            <AppleMark className="h-9 w-9" />
            <span className="font-display text-xl text-cream">
              Óticas Maçã Verde
            </span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream-dim">
            Cuidando da sua visão no Vale do Paraíba há mais de 25 anos. Óculos
            de grau, lentes de contato e multifocais personalizadas em Lorena,
            Guaratinguetá e Cachoeira Paulista.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-cream-dim">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                className="transition hover:text-apple"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow">Unidades</p>
          <ul className="mt-5 space-y-5">
            {units.map((unit) => (
              <li key={unit.id}>
                <p className="text-sm text-cream">{unit.name}</p>
                <p className="mt-0.5 text-xs text-cream-dim">{unit.address}</p>
                <a
                  href={unit.whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-0.5 inline-block text-xs text-apple transition hover:text-cream"
                >
                  {unit.phoneLabel}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Horários</p>
          <ul className="mt-5 space-y-2 text-sm text-cream-dim">
            <li className="text-cream">Segunda a sexta · 9h às 18h</li>
            <li className="text-cream">Sábado · 9h às 13h</li>
            <li className="pt-3 text-xs leading-relaxed">
              Delivery em todo o Vale e convênios com empresas. Consulte a
              unidade mais próxima.
            </li>
          </ul>
          <a
            href={links.clubeVip}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-apple/40 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-apple transition hover:bg-apple hover:text-forest"
          >
            Clube VIP
          </a>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-6 py-6 text-[11px] uppercase tracking-[0.18em] text-cream-dim/70 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p>© {YEAR} Óticas Maçã Verde</p>
          <p>Feito com cuidado no Vale do Paraíba</p>
        </div>
      </div>
    </footer>
  )
}
