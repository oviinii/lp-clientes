import { motion } from 'motion/react'
import {
  Eye,
  Focus,
  Glasses,
  Handshake,
  Sun,
  Truck,
  type LucideIcon,
} from 'lucide-react'
import { TiltCard } from '../components/TiltCard'
import { services, type Service } from '../data/content'

const ICONS: Record<Service['icon'], LucideIcon> = {
  glasses: Glasses,
  eye: Eye,
  focus: Focus,
  sun: Sun,
  truck: Truck,
  handshake: Handshake,
}

export function Services() {
  return (
    <section id="servicos" className="relative py-28 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-apple" />
              Serviços
            </p>
            <h2 className="mt-6 font-display text-4xl leading-[1.04] tracking-[-0.01em] text-cream sm:text-5xl">
              Tudo o que o seu olhar precisa,
              <span className="italic text-apple"> num lugar só.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-cream-dim">
            Da armação à lente, do ajuste ao delivery. Se envolve a sua visão,
            a Maçã Verde resolve.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = ICONS[service.icon]
            return (
              <TiltCard key={service.title} className="h-full">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: index * 0.05 }}
                  style={{ transformPerspective: 900 }}
                  className="h-full"
                >
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-forest-2/80 p-7 transition-colors duration-300 hover:border-apple/40 hover:bg-forest-3/80">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-apple/25 bg-apple/5 text-apple transition-colors duration-300 group-hover:bg-apple group-hover:text-forest">
                        <Icon size={18} strokeWidth={1.5} />
                      </span>
                      <span className="font-display text-sm italic text-cream-dim/50">
                        {`0${index + 1}`}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-2xl text-cream">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream-dim">
                      {service.text}
                    </p>
                    <div className="mt-auto pt-6">
                      <div className="h-px w-full bg-gradient-to-r from-apple/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>
                  </article>
                </motion.div>
              </TiltCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
