import type { SiteContent } from '../data/content'
import { Reveal } from '../components/Reveal'

export function Workshop({ content }: { content: SiteContent }) {
  const w = content.workshop
  return (
    <section aria-label="Ateliê" className="bg-paper py-14 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 md:grid-cols-3 md:px-8">
        {w.images.map((src, i) => (
          <Reveal key={src} delay={i * 0.08}>
            <div className="group overflow-hidden border border-line bg-ivory">
              <img
                src={src}
                alt=""
                aria-hidden
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
