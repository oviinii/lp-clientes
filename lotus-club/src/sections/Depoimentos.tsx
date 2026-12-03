import { Camera, Star } from 'lucide-react'
import { INSTAGRAM_URL, REVIEWS } from '../data/content'
import { Reveal } from '../components/Reveal'

export function Depoimentos() {
  return (
    <section id="depoimentos" className="border-b border-line bg-cream-2/60">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-jade">Depoimentos</p>
          <h2 className="display-title mt-3 text-4xl text-ink md:text-5xl">
            Quem vem, <span className="text-jade">fica e indica</span>
          </h2>
          <p className="mt-4 font-sans text-ink-2">
            5,0 estrelas no Google e no Wellhub. Mas o que vale mesmo é o que as pessoas contam
            depois de entrar no tatame.
          </p>
        </Reveal>

        <div className="mt-11 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.quote} delay={(i % 3) * 0.06}>
              <figure className="h-full rounded-3xl border border-line bg-white p-6 shadow-soft">
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={14} className="fill-gold" />
                  ))}
                </div>
                <blockquote className="mt-4 font-sans text-sm leading-relaxed text-ink-2">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-2/60">
                  {r.author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-9 text-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-ink transition hover:border-jade hover:text-jade-deep"
          >
            <Camera size={16} /> Ver mais no @lotusclubjiujitsuguaratingueta
          </a>
        </div>
      </div>
    </section>
  )
}
