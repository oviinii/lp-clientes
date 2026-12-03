import { MapPin, MessageCircle } from 'lucide-react'
import { ADDRESS, INSTAGRAM_URL, WA, WHATSAPP_DISPLAY } from '../data/content'

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line-light bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3 lg:px-10">
        <div>
          <p className="font-display text-2xl tracking-[0.12em] text-cream">LOTUS CLUB</p>
          <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.28em] text-gold">
            Jiu Jitsu · Guaratinguetá
          </p>
          <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-cream/65">
            Muito mais que uma academia. Uma família em busca de evolução — desde 1989, agora em
            Guaratinguetá.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line-light text-gold transition hover:bg-gold hover:text-ink"
            >
              <InstagramIcon />
            </a>
            <a
              href={WA.geral}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line-light text-gold transition hover:bg-gold hover:text-ink"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
            Onde treinar
          </p>
          <p className="mt-4 flex items-start gap-3 font-sans text-sm leading-relaxed text-cream/70">
            <MapPin size={17} className="mt-0.5 shrink-0 text-jade" />
            <span>
              {ADDRESS.street}
              <br />
              {ADDRESS.city}
              <br />
              {ADDRESS.landmark}
            </span>
          </p>
          <p className="mt-4 font-sans text-sm text-cream/70">{ADDRESS.hours}</p>
          <a
            href={WA.geral}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex rounded-full bg-jade px-6 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-jade-deep"
          >
            {WHATSAPP_DISPLAY}
          </a>
        </div>

        <div>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
            Navegue
          </p>
          <ul className="mt-4 space-y-2.5 font-sans text-sm text-cream/70">
            <li><a href="#modalidades" className="hover:text-gold">Modalidades</a></li>
            <li><a href="#beneficios" className="hover:text-gold">Benefícios do Jiu-Jitsu</a></li>
            <li><a href="#estrutura" className="hover:text-gold">Por que escolher a Lotus Club</a></li>
            <li><a href="#professores" className="hover:text-gold">Professores</a></li>
            <li><a href="#galeria" className="hover:text-gold">Galeria</a></li>
            <li><a href="#faq" className="hover:text-gold">Dúvidas frequentes</a></li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hover:text-gold">
                @lotusclubjiujitsuguaratingueta
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line-light py-6 text-center font-sans text-[11px] uppercase tracking-[0.2em] text-cream/40">
        Lotus Club Jiu Jitsu Guaratinguetá · Tradição desde 1989
      </div>
    </footer>
  )
}
