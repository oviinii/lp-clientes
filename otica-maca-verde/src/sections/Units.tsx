import { motion } from 'motion/react'
import { ArrowUpRight, Clock, MapPin, MessageCircle } from 'lucide-react'
import { TiltCard } from '../components/TiltCard'
import { mapsLink, units } from '../data/content'

export function Units() {
  return (
    <section
      id="unidades"
      className="relative border-y border-line bg-forest-2 py-28 sm:py-36"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-apple" />
              Unidades
            </p>
            <h2 className="mt-6 font-display text-4xl leading-[1.04] tracking-[-0.01em] text-cream sm:text-5xl">
              Três lojas.
              <span className="italic text-apple"> O mesmo cuidado.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-cream-dim">
            Passa em qualquer uma delas: o atendimento Maçã Verde é o mesmo em
            todo lugar. Delivery disponível em todo o Vale.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {units.map((unit, index) => (
            <TiltCard key={unit.id} intensity={4} className="h-full">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                style={{ transformPerspective: 900 }}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-forest p-7 transition-colors duration-300 hover:border-apple/40">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 -top-8 font-display text-[7rem] leading-none text-cream/[0.04] transition-colors duration-300 group-hover:text-apple/[0.07]"
                  >
                    {`0${index + 1}`}
                  </span>

                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-2xl text-cream">
                      {unit.name}
                    </h3>
                    <span className="rounded-full border border-apple/30 px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-apple">
                      {unit.role}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-cream-dim">
                    <li className="flex items-start gap-3">
                      <MapPin
                        size={15}
                        className="mt-0.5 shrink-0 text-apple/70"
                      />
                      {unit.address}
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock
                        size={15}
                        className="mt-0.5 shrink-0 text-apple/70"
                      />
                      {unit.hours}
                    </li>
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                    <a
                      href={unit.whatsapp}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full bg-apple px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest transition hover:bg-cream"
                    >
                      <MessageCircle size={13} />
                      {unit.phoneLabel}
                    </a>
                    <a
                      href={mapsLink(unit)}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-cream-dim transition hover:text-apple"
                    >
                      Como chegar
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </article>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
