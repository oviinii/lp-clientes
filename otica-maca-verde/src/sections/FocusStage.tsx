import { lazy, Suspense, useRef } from 'react'
import type { MotionValue } from 'motion/react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { Glasses3D } from '../components/Glasses3D'

const GlassesCanvas = lazy(() => import('../components/GlassesCanvas'))

const FEATURES = [
  {
    title: 'Multifocais personalizadas',
    text: 'Uma lente desenhada para o seu jeito de viver: perto, longe e o meio, sem trocar de óculos.',
  },
  {
    title: 'Armações para o seu rosto',
    text: 'Centenas de modelos infantis, masculinos e femininos. A gente ajusta até encaixar de verdade.',
  },
  {
    title: 'Lentes de contato, de perto',
    text: 'Adaptação acompanhada, instruções de verdade e retorno quando você precisar.',
  },
  {
    title: 'Proteção e conforto o dia inteiro',
    text: 'Proteção UV, tratamentos antirreflexo e ajuste fino para o óculos não incomodar.',
  },
]

export function FocusStage() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })
  const wordX = useTransform(scrollYProgress, [0, 1], ['6%', '-26%'])
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.15, 0.95])

  return (
    <section
      ref={ref}
      id="armacoes"
      className="relative h-[260vh] bg-forest-2"
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden [perspective:1300px]">
        <div className="absolute inset-x-0 top-[28%] overflow-hidden" aria-hidden="true">
          <motion.p
            style={reduced ? undefined : { x: wordX }}
            className="whitespace-nowrap font-display text-[24vw] leading-none text-cream/[0.04]"
          >
            MAÇÃ VERDE · MAÇÃ VERDE · MAÇÃ VERDE
          </motion.p>
        </div>

        <motion.div
          style={reduced ? undefined : { scale: glowScale }}
          className="absolute h-[64vmin] w-[64vmin] rounded-full bg-apple/10 blur-[110px]"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full">
          {reduced ? (
            <Glasses3D className="mx-auto max-w-[560px] px-6" />
          ) : (
            <Suspense
              fallback={<Glasses3D className="mx-auto max-w-[560px] px-6" />}
            >
              <GlassesCanvas progress={scrollYProgress} />
            </Suspense>
          )}
        </div>

        <div className="absolute left-6 top-24 lg:left-10">
          <p className="eyebrow">A armação</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-cream-dim">
            Gire com o scroll · 360°
          </p>
        </div>

        <div className="relative z-20 mt-16 h-44 w-full max-w-3xl px-6 text-center sm:mt-20 sm:h-40">
          {FEATURES.map((feature, index) => (
            <FeatureCaption
              key={feature.title}
              progress={scrollYProgress}
              index={index}
              total={FEATURES.length}
              {...feature}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

type FeatureProps = {
  progress: MotionValue<number>
  index: number
  total: number
  title: string
  text: string
}

function FeatureCaption({
  progress,
  index,
  total,
  title,
  text,
}: FeatureProps) {
  const step = 1 / total
  const mid = (index + 0.5) * step
  const half = step * 0.5
  const opacity = useTransform(
    progress,
    [mid - half, mid - half + 0.06, mid + half - 0.06, mid + half],
    [index === 0 ? 1 : 0, 1, 1, 0],
  )
  const y = useTransform(progress, [mid - half, mid + half], [18, -18])

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col items-center"
    >
      <p className="text-[10px] uppercase tracking-[0.34em] text-apple">
        {`0${index + 1} / 0${total}`}
      </p>
      <h2 className="mt-3 font-display text-2xl leading-tight text-cream sm:text-3xl">
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-cream-dim">
        {text}
      </p>
    </motion.div>
  )
}
