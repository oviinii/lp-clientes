import { Clock, MapPin, MessageCircle, Navigation } from 'lucide-react'
import {
  ADDRESS,
  HOURS,
  MAPS_EMBED,
  MAPS_URL,
  WA,
  WHATSAPP_DISPLAY,
} from '../data/content'

export function Local() {
  return (
    <section
      id="local"
      className="relative border-y border-line bg-ink-2 py-28 sm:py-36"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-chalk-bright" />
              Onde treinar
            </p>
            <h2 className="mt-6 font-display text-4xl uppercase leading-[1.02] text-cream sm:text-5xl">
              Chega mais.
              <span className="text-chalk-bright"> O tatame é aqui.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-cream-dim">
            Beira Rio I, Guaratinguetá. Fácil de chegar, difícil de sair.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col rounded-2xl border border-line bg-ink p-7">
            <div className="flex items-start gap-4">
              <MapPin size={18} className="mt-1 shrink-0 text-chalk-bright" />
              <div>
                <p className="text-sm leading-relaxed text-cream">
                  {ADDRESS.street}
                </p>
                <p className="text-sm text-cream-dim">{ADDRESS.city}</p>
                <p className="mt-1 text-xs text-cream-dim/80">
                  {ADDRESS.landmark}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-4 border-t border-line pt-6">
              <Clock size={18} className="mt-1 shrink-0 text-chalk-bright" />
              <ul className="w-full space-y-1.5 text-sm">
                {HOURS.map((item) => (
                  <li
                    key={item.days}
                    className="flex items-center justify-between gap-4 text-cream-dim"
                  >
                    <span>{item.days}</span>
                    <span className="text-cream">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <a
                href={WA.experimental}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full bg-chalk px-5 py-3 font-display text-[10px] uppercase tracking-[0.18em] text-ink transition hover:bg-chalk-bright hover:text-ink"
              >
                <MessageCircle size={13} />
                {WHATSAPP_DISPLAY}
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-display text-[10px] uppercase tracking-[0.18em] text-cream-dim transition hover:border-chalk/50 hover:text-chalk-bright"
              >
                <Navigation size={13} />
                Como chegar
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line">
            <iframe
              src={MAPS_EMBED}
              title="Mapa da Lotus Club Jiu Jitsu em Guaratinguetá"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full lg:h-full lg:min-h-[380px] [filter:invert(0.92)_grayscale(1)]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
