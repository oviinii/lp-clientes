import { motion } from 'motion/react'
import { Star } from 'lucide-react'
import { testimonials } from '../data/content'

export function Testimonials() {
  return (
    <section id="depoimentos" className="relative py-28 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-apple" />
              Quem compra, recomenda
            </p>
            <h2 className="mt-6 max-w-xl font-display text-4xl leading-[1.04] tracking-[-0.01em] text-cream sm:text-5xl">
              Mais de <span className="italic text-apple">1.000 avaliações</span>{' '}
              no Google.
            </h2>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-line px-5 py-2.5">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }, (_, index) => (
                <Star
                  key={index}
                  size={12}
                  className="fill-apple text-apple"
                />
              ))}
            </div>
            <span className="text-[10px] uppercase tracking-[0.22em] text-cream-dim">
              soma das 3 unidades
            </span>
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.figure
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              className="relative flex h-full flex-col rounded-2xl border border-line bg-forest-2/60 p-7"
            >
              <span
                aria-hidden="true"
                className="font-display text-5xl leading-none text-apple/30"
              >
                “
              </span>
              <blockquote className="mt-3 flex-1 font-display text-lg leading-relaxed text-cream/90">
                {item.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between border-t border-line pt-5">
                <div>
                  <p className="text-sm text-cream">{item.name}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-cream-dim">
                    {item.city}
                  </p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }, (_, star) => (
                    <Star
                      key={star}
                      size={11}
                      className="fill-apple text-apple"
                    />
                  ))}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
