import { ArrowRight } from 'lucide-react'
import { MODALITIES } from '../data/content'
import { Reveal } from '../components/Reveal'

export function Modalidades() {
  return (
    <section id="modalidades" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="eyebrow text-jade">Modalidades</p>
        <h2 className="display-title mt-3 text-4xl text-ink md:text-5xl">
          Um lugar para <span className="text-jade">cada fase</span> da sua vida
        </h2>
        <p className="mt-4 font-sans text-ink-2">
          Crianças, mulheres, adultos, iniciantes ou competidores. Todo mundo encontra seu lugar no
          tatame — e é recebido do jeito que chega.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {MODALITIES.map((m, i) => (
          <Reveal key={m.title} delay={(i % 3) * 0.07}>
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={m.image}
                  alt={m.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-4 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-jade-deep backdrop-blur">
                  {m.tag}
                </span>
                <span className="absolute bottom-3 left-3 right-3 truncate rounded-full bg-ink/80 px-3 py-1.5 text-center font-sans text-[10px] text-cream backdrop-blur sm:bottom-4 sm:left-auto sm:right-4 sm:px-4 sm:text-[11px]">
                  {m.age}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl uppercase tracking-wide text-ink">{m.title}</h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink-2">{m.description}</p>
                <ul className="mt-4 space-y-1.5">
                  {m.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 font-sans text-sm text-ink-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {it}
                    </li>
                  ))}
                </ul>
                <a
                  href={m.ctaHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-2 self-start pt-6 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-jade-deep transition hover:text-jade"
                >
                  {m.cta} <ArrowRight size={15} />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
