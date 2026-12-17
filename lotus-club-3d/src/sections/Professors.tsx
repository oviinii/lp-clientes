import { motion } from 'motion/react'
import { LotusMark } from '../components/LotusMark'
import { TEACHERS } from '../data/content'

export function Professors() {
  return (
    <section
      id="professores"
      className="relative border-y border-line bg-ink-2 py-28 sm:py-36"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-chalk-bright" />
              A equipe
            </p>
            <h2 className="mt-6 font-display text-4xl uppercase leading-[1.02] text-cream sm:text-5xl">
              Quem segura
              <span className="text-chalk-bright"> esse tatame.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-cream-dim">
            Gente que treina junto, conhece cada aluno pelo nome e acompanha a
            evolução de perto.
          </p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {TEACHERS.map((teacher, index) => (
            <motion.article
              key={teacher.name}
              initial={{ opacity: 0, rotateX: 14, y: 50 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              style={{ transformPerspective: 900 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink p-7 transition-colors duration-300 hover:border-chalk/40"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-chalk/30 bg-chalk/5 font-display text-xl uppercase text-chalk-bright">
                  {teacher.initials}
                </span>
                <LotusMark className="h-6 w-6 text-chalk/40 transition-colors group-hover:text-chalk-bright" />
              </div>
              <h3 className="mt-6 font-display text-2xl uppercase text-cream">
                {teacher.name}
              </h3>
              <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-chalk-bright">
                {teacher.role}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-cream-dim">
                {teacher.text}
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {teacher.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-cream-dim"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
