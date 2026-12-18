import { Star } from 'lucide-react'
import { REVIEWS } from '../data/content'

export function Reviews() {
  return (
    <section id="depoimentos" className="relative overflow-hidden py-28 sm:py-36">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-6 sm:flex-row sm:items-end sm:justify-between lg:px-10">
        <div>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-chalk-bright" />
            Quem treina, indica
          </p>
          <h2 className="mt-6 max-w-xl font-display text-4xl uppercase leading-[1.02] text-cream sm:text-5xl">
            5,0 no Google
            <span className="text-chalk-bright"> e no Wellhub.</span>
          </h2>
        </div>
        <div className="flex items-center gap-3 rounded-full border border-line px-5 py-2.5">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }, (_, index) => (
              <Star key={index} size={12} className="fill-cream text-cream" />
            ))}
          </div>
          <span className="text-[10px] uppercase tracking-[0.22em] text-cream-dim">
            100+ avaliações
          </span>
        </div>
      </div>

      <div className="marquee mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee-slow flex w-max">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex shrink-0 gap-4 pr-4"
              aria-hidden={dup === 1}
            >
              {REVIEWS.map((review) => (
                <figure
                  key={`${dup}-${review.quote.slice(0, 24)}`}
                  className="flex w-[320px] shrink-0 flex-col rounded-2xl border border-line bg-ink-2/70 p-6 sm:w-[360px]"
                >
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        size={11}
                        className="fill-cream text-cream"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-cream/90">
                    “{review.quote}”
                  </blockquote>
                  <figcaption className="mt-5 border-t border-line pt-4 text-[10px] uppercase tracking-[0.2em] text-cream-dim">
                    {review.author}
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
