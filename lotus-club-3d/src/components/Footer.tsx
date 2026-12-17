import { LotusMark } from './LotusMark'
import { ADDRESS, HOURS, INSTAGRAM_URL, WA, WHATSAPP_DISPLAY } from '../data/content'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-10">
        <div>
          <a href="#top" className="flex items-center gap-3">
            <LotusMark className="h-9 w-9 text-chalk-bright" />
            <span className="font-display text-xl font-semibold uppercase tracking-wide text-cream">
              Lotus Club
            </span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream-dim">
            Jiu-Jitsu, Muay Thai e Yoga em Guaratinguetá. Ambiente acolhedor
            para toda a família, do primeiro treino à faixa preta.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-cream-dim">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="transition hover:text-chalk-bright"
            >
              Instagram
            </a>
            <a
              href={WA.geral}
              target="_blank"
              rel="noreferrer noopener"
              className="transition hover:text-chalk-bright"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div>
          <p className="eyebrow">Onde treinar</p>
          <p className="mt-5 text-sm leading-relaxed text-cream">
            {ADDRESS.street}
            <br />
            {ADDRESS.city}
          </p>
          <p className="mt-2 text-xs text-cream-dim">{ADDRESS.landmark}</p>
          <a
            href={WA.geral}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-4 inline-block text-sm text-chalk-bright transition hover:text-cream"
          >
            {WHATSAPP_DISPLAY}
          </a>
        </div>

        <div>
          <p className="eyebrow">Horários</p>
          <ul className="mt-5 space-y-2 text-sm text-cream-dim">
            {HOURS.map((item) => (
              <li key={item.days} className="flex justify-between gap-4">
                <span>{item.days}</span>
                <span className="text-cream">{item.time}</span>
              </li>
            ))}
          </ul>
          <a
            href={WA.experimental}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-chalk/40 px-4 py-2 font-display text-[11px] uppercase tracking-[0.18em] text-chalk-bright transition hover:bg-chalk hover:text-ink"
          >
            Aula experimental grátis
          </a>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-6 py-6 text-[11px] uppercase tracking-[0.18em] text-cream-dim/70 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p>© {YEAR} Lotus Club Jiu Jitsu Guaratinguetá</p>
          <p>Disciplina · Respeito · Evolução</p>
        </div>
      </div>
    </footer>
  )
}
