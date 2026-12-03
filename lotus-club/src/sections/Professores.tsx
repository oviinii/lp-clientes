import { IMAGES, TEACHERS, WA } from '../data/content'
import { Reveal } from '../components/Reveal'

export function Professores() {
  return (
    <section id="professores" className="relative overflow-hidden bg-forest text-cream">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img src={IMAGES.professores} alt="" loading="lazy" className="h-full w-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-forest/90 to-ink" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-gold">Quem te acompanha</p>
          <h2 className="display-title mt-3 text-4xl md:text-5xl">
            Professores que <span className="text-gold">treinam com você</span>
          </h2>
          <p className="mt-4 font-sans text-cream/70">
            Mais do que ensinar movimentos, eles criam um ambiente onde dá para errar, perguntar e
            evoluir. É o que mais aparece nos comentários de quem treina aqui.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TEACHERS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <article className="h-full rounded-3xl border border-line-light bg-cream/5 p-7 backdrop-blur-sm">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 font-display text-2xl text-gold">
                  {t.initials}
                </div>
                <h3 className="mt-5 font-display text-2xl uppercase tracking-wide text-cream">
                  {t.name}
                </h3>
                <p className="mt-1 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-jade">
                  {t.role}
                </p>
                <p className="mt-4 font-sans text-sm leading-relaxed text-cream/70">{t.text}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line-light px-3 py-1 font-sans text-[11px] text-cream/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href={WA.geral}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-7 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold transition hover:bg-gold hover:text-ink"
          >
            Conheça a equipe na sua aula experimental
          </a>
        </Reveal>
      </div>
    </section>
  )
}
