import { Clock, MapPin, MessageCircle } from 'lucide-react'
import { ADDRESS, HOURS, MAPS_EMBED, MAPS_URL, WA } from '../data/content'
import { Reveal } from '../components/Reveal'

export function Local() {
  return (
    <section id="local" className="border-t border-line bg-cream-2/60">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-jade">Onde estamos</p>
          <h2 className="display-title mt-3 text-4xl text-ink md:text-5xl">
            Fácil de chegar, <span className="text-jade">difícil de sair</span>
          </h2>
        </Reveal>

        <div className="mt-11 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-line bg-white p-8 shadow-soft">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-jade-deep" />
                <div>
                  <p className="font-display text-xl uppercase text-ink">Beira Rio I</p>
                  <p className="mt-1 font-sans text-sm leading-relaxed text-ink-2">
                    {ADDRESS.street}
                    <br />
                    {ADDRESS.city}
                    <br />
                    <span className="text-ink-2/70">{ADDRESS.landmark}</span>
                  </p>
                </div>
              </div>

              <div className="mt-7 flex items-start gap-3">
                <Clock size={20} className="mt-0.5 shrink-0 text-jade-deep" />
                <div>
                  <p className="font-display text-xl uppercase text-ink">Horários</p>
                  <ul className="mt-2 space-y-1.5 font-sans text-sm text-ink-2">
                    {HOURS.map((h) => (
                      <li key={h.days} className="flex justify-between gap-4 border-b border-line pb-1.5">
                        <span>{h.days}</span>
                        <strong className="text-ink">{h.time}</strong>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 font-sans text-xs text-ink-2/70">
                    Treinos pela manhã e à noite. Grade completa por turma no WhatsApp.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex justify-center rounded-full border border-ink/20 px-6 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-ink transition hover:border-jade hover:text-jade-deep"
                >
                  Como chegar
                </a>
                <a
                  href={WA.experimental}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-jade px-6 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-jade-deep"
                >
                  <MessageCircle size={15} /> Agendar aula grátis
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full overflow-hidden rounded-3xl border border-line shadow-soft">
              <iframe
                title="Mapa da Lotus Club Jiu Jitsu Guaratinguetá"
                src={MAPS_EMBED}
                className="h-full min-h-[420px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
