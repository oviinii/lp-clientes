import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { TiltCard } from '../components/TiltCard'
import { MODALITIES } from '../data/content'

export function Modalities() {
  return (
    <section id="modalidades" className="relative py-28 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-chalk-bright" />
              Modalidades
            </p>
            <h2 className="mt-6 font-display text-4xl uppercase leading-[1.02] text-cream sm:text-5xl">
              Escolha o seu
              <span className="text-chalk-bright"> caminho.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-cream-dim">
            Do primeiro contato com o tatame à equipe de competição. Tem turma
            para cada idade, cada corpo e cada rotina.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MODALITIES.map((modality, index) => (
            <TiltCard key={modality.title} intensity={5} className="h-full">
              <motion.article
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: index * 0.05 }}
                style={{ transformPerspective: 900 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-2/80 transition-colors duration-300 hover:border-chalk/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={modality.image}
                    alt={modality.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/10 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-chalk-bright backdrop-blur">
                    {modality.tag}
                  </span>
                  <span className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.2em] text-cream/85">
                    {modality.age}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl uppercase text-cream">
                    {modality.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-cream-dim">
                    {modality.description}
                  </p>
                  <a
                    href={modality.ctaHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-auto inline-flex items-center gap-2 pt-6 font-display text-[10px] uppercase tracking-[0.2em] text-chalk-bright transition hover:text-cream"
                  >
                    {modality.cta}
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </motion.article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
