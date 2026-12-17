import { useRef } from 'react'
import type { MotionValue } from 'motion/react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { AppleMark } from '../components/AppleMark'

const PHASES = [
  { label: '01 · Escuta', text: 'Primeiro, a gente escuta o seu olhar.' },
  { label: '02 · Ajuste', text: 'Depois, ajusta cada detalhe.' },
  { label: '03 · Clareza', text: 'Até o mundo ficar nítido.' },
]

const RING_TONES = [
  'border-apple/30 shadow-[0_0_120px_-40px_rgba(167,224,91,0.4)]',
  'border-cream/15',
  'border-apple/25',
  'border-cream/15',
  'border-apple/35 shadow-[0_0_120px_-40px_rgba(167,224,91,0.4)]',
  'border-cream/15',
  'border-apple/25',
]

export function LensJourney() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.7, 1.5])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [0.16, 0.35, 0.55])

  if (reduced) {
    return (
      <section
        id="experiencia"
        className="relative border-y border-line bg-forest-2 py-28"
      >
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="eyebrow">A experiência Maçã Verde</p>
          <h2 className="mt-6 font-display text-4xl leading-tight text-cream sm:text-5xl">
            Primeiro, a gente escuta. Depois, ajusta. Até o mundo ficar nítido.
          </h2>
        </div>
      </section>
    )
  }

  return (
    <section
      ref={ref}
      id="experiencia"
      className="relative h-[320vh] bg-forest"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden [perspective:900px]">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(7,19,12,0.85)_75%)]"
          aria-hidden="true"
        />

        <div className="preserve-3d absolute inset-0">
          {RING_TONES.map((tone, index) => (
            <TunnelRing
              key={tone + index}
              progress={scrollYProgress}
              index={index}
              tone={tone}
            />
          ))}
        </div>

        <motion.div
          aria-hidden="true"
          style={{ scale: glowScale, opacity: glowOpacity }}
          className="pointer-events-none absolute inset-0 m-auto h-[52vmin] w-[52vmin] rounded-full bg-[radial-gradient(circle,rgba(167,224,91,0.55),transparent_65%)] blur-2xl"
        />

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <AppleMark className="absolute top-[16%] h-7 w-7 opacity-70" />
          <div className="absolute h-[46vmin] w-[46vmin] rounded-full bg-forest/70 blur-2xl" />
          {PHASES.map((phase, index) => (
            <Phase
              key={phase.label}
              progress={scrollYProgress}
              index={index}
              total={PHASES.length}
              {...phase}
            />
          ))}
        </div>

        <div className="absolute left-6 top-24 lg:left-10">
          <p className="eyebrow">A experiência</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-cream-dim">
            Role para atravessar
          </p>
        </div>

        <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 items-center gap-3 sm:flex lg:right-10">
          <span className="text-[9px] uppercase tracking-[0.32em] text-cream-dim">
            foco
          </span>
          <div className="relative h-40 w-px bg-line">
            <motion.span
              style={{ scaleY: scrollYProgress }}
              className="absolute inset-0 origin-top bg-apple"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

type RingProps = {
  progress: MotionValue<number>
  index: number
  tone: string
}

function TunnelRing({ progress, index, tone }: RingProps) {
  const startZ = -260 - index * 300
  const z = useTransform(progress, [0, 1], [startZ, startZ + 2900])
  const opacity = useTransform(z, (value) => {
    if (value > 520) return Math.max(0, 1 - (value - 520) / 420)
    if (value < -2200) return Math.max(0, (value + 2500) / 300)
    return 1
  })
  const rotate = useTransform(
    progress,
    [0, 1],
    index % 2 === 0 ? [-24, 36] : [18, -30],
  )
  const size = 70 + index * 8

  return (
    <motion.div
      aria-hidden="true"
      style={{
        z,
        opacity,
        rotateZ: rotate,
        width: `${size}vmin`,
        height: `${size}vmin`,
      }}
      className={`absolute inset-0 m-auto rounded-full border ${tone}`}
    >
      <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-apple/50" />
    </motion.div>
  )
}

type PhaseProps = {
  progress: MotionValue<number>
  index: number
  total: number
  label: string
  text: string
}

function Phase({ progress, index, total, label, text }: PhaseProps) {
  const step = 1 / total
  const start = index * step
  const end = start + step
  const fadeIn = index === 0 ? 1 : 0
  const fadeOut = index === total - 1 ? 0.9 : 0

  const opacity = useTransform(
    progress,
    [start, start + step * 0.18, end - step * 0.18, end],
    [fadeIn, 1, 1, fadeOut],
  )
  const y = useTransform(progress, [start, end], [36, -36])

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
    >
      <p className="text-[10px] uppercase tracking-[0.34em] text-apple">
        {label}
      </p>
      <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.2rem,6vw,4.4rem)] leading-[1.02] tracking-[-0.01em] text-cream">
        {text}
      </h2>
    </motion.div>
  )
}
