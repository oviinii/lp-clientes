import { lazy, Suspense, useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { LotusMark } from '../components/LotusMark'
import { STATS } from '../data/content'

const LotusCanvas = lazy(() => import('../components/LotusCanvas'))

export function Manifesto() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.9, 1.25])

  return (
    <section
      ref={ref}
      id="sobre"
      className="relative overflow-hidden py-28 sm:py-36"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-10">
        <div>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-chalk-bright" />
            A Lotus Club
          </p>
          <h2 className="mt-6 max-w-xl font-display text-4xl uppercase leading-[1.02] text-cream sm:text-5xl lg:text-[3.6rem]">
            Mais que academia.
            <span className="block text-chalk-bright">
              Uma família em evolução.
            </span>
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-sm leading-relaxed text-cream-dim sm:text-base">
            <p>
              A tradição da Lotus vem de 1989, mas o tatame é de todo mundo:
              crianças a partir de 2 anos, turmas femininas, adultos e famílias
              inteiras treinando lado a lado. Aqui ninguém é jogado no tatame
              sem cuidado.
            </p>
            <p>
              Jiu-Jitsu, Muay Thai e Yoga com professores presentes de verdade,
              kimono cedido nos primeiros treinos e aula experimental gratuita
              para você sentir antes de decidir.
            </p>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-2 gap-x-4 gap-y-8 border-t border-line pt-8 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl font-medium uppercase text-cream">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-[10px] uppercase leading-relaxed tracking-[0.18em] text-cream-dim">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <motion.div
            aria-hidden="true"
            style={reduced ? undefined : { scale: glowScale }}
            className="absolute inset-0 m-auto h-[50%] w-[50%] rounded-full bg-chalk/15 blur-[90px]"
          />
          <Suspense
            fallback={
              <div className="flex h-[320px] items-center justify-center sm:h-[400px]">
                <LotusMark className="animate-float h-48 w-48 text-chalk/40" />
              </div>
            }
          >
            {reduced ? (
              <div className="flex h-[320px] items-center justify-center sm:h-[400px]">
                <LotusMark className="h-52 w-52 text-chalk-bright/70" />
              </div>
            ) : (
              <LotusCanvas progress={scrollYProgress} />
            )}
          </Suspense>
          <p className="mt-2 text-center text-[9px] uppercase tracking-[0.4em] text-chalk-bright/50">
            desabroche com o scroll
          </p>
        </div>
      </div>
    </section>
  )
}
