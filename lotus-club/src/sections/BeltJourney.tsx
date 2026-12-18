import { useRef } from 'react'
import type { MotionValue } from 'motion/react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { LotusMark } from '../components/LotusMark'

const PHASES = [
  {
    label: '01 · Faixa Branca',
    text: 'Todo mundo começa igual: de branco, curioso e sem saber nada.',
    color: '#ece6d6',
  },
  {
    label: '02 · Faixa Azul',
    text: 'A base chega. O corpo aprende o que a cabeça ainda duvida.',
    color: '#7c9be0',
  },
  {
    label: '03 · Faixa Roxa',
    text: 'A técnica vira instinto. Você para de pensar e começa a jogar.',
    color: '#b98ee0',
  },
  {
    label: '04 · Faixa Marrom',
    text: 'O refinamento. Cada detalhe importa, e você já ensina sem perceber.',
    color: '#c08a55',
  },
  {
    label: '05 · Faixa Preta',
    text: 'Não é o fim. É voltar a ser branca todo dia, no tatame.',
    color: '#f5f4ef',
  },
]

const RING_TONES = [
  'border-belt-white/30 shadow-[0_0_120px_-40px_rgba(247,244,236,0.2)]',
  'border-belt-blue/50',
  'border-belt-purple/50',
  'border-belt-brown/60',
  'border-cream/50 shadow-[0_0_120px_-40px_rgba(247,244,236,0.25)]',
  'border-belt-white/20',
  'border-belt-blue/35',
  'border-belt-purple/35',
]

const BELTS = ['#ece6d6', '#3d5fa8', '#7a4f9e', '#7a5230', '#1a1a1a']

export function BeltJourney() {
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
        id="jornada"
        className="relative border-y border-line bg-ink-2 py-28"
      >
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="eyebrow">A jornada das faixas</p>
          <h2 className="mt-6 font-display text-4xl uppercase leading-tight text-cream sm:text-5xl">
            Branca, azul, roxa, marrom, preta. E de volta ao começo.
          </h2>
        </div>
      </section>
    )
  }

  return (
    <section ref={ref} id="jornada" className="relative h-[380vh] bg-ink">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden [perspective:900px]">
        {/* tatame em perspectiva */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-20%] bottom-[-8%] h-[52vh] origin-bottom [transform:rotateX(72deg)] bg-[linear-gradient(rgba(247,244,236,0.26)_1px,transparent_1px),linear-gradient(90deg,rgba(247,244,236,0.26)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_top,black_10%,transparent_85%)]"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(10,18,15,0.9)_78%)]"
          aria-hidden="true"
        />

        <div className="preserve-3d absolute inset-0">
          {RING_TONES.map((tone, index) => (
            <BeltRing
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
          className="pointer-events-none absolute inset-0 m-auto h-[52vmin] w-[52vmin] rounded-full bg-[radial-gradient(circle,rgba(247,244,236,0.55),transparent_65%)] blur-2xl"
        />

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <LotusMark className="absolute top-[15%] h-8 w-8 text-chalk-bright/80" />
          <div className="absolute h-[46vmin] w-[46vmin] rounded-full bg-ink/70 blur-2xl" />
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
          <p className="eyebrow">A jornada das faixas</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-cream-dim">
            Role para subir de faixa
          </p>
        </div>

        <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-2 sm:flex lg:right-10">
          <span className="mb-1 text-[9px] uppercase tracking-[0.32em] text-cream-dim">
            faixas
          </span>
          {BELTS.map((belt, index) => (
            <BeltStep
              key={belt}
              progress={scrollYProgress}
              index={index}
              total={BELTS.length}
              color={belt}
            />
          ))}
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

function BeltRing({ progress, index, tone }: RingProps) {
  const startZ = -260 - index * 280
  const z = useTransform(progress, [0, 1], [startZ, startZ + 2800])
  const opacity = useTransform(z, (value) => {
    if (value > 520) return Math.max(0, 1 - (value - 520) / 420)
    if (value < -2200) return Math.max(0, (value + 2500) / 300)
    return 1
  })
  const rotate = useTransform(
    progress,
    [0, 1],
    index % 2 === 0 ? [-20, 32] : [16, -28],
  )
  const size = 70 + index * 7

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
      <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream/50" />
    </motion.div>
  )
}

type PhaseProps = {
  progress: MotionValue<number>
  index: number
  total: number
  label: string
  text: string
  color: string
}

function Phase({ progress, index, total, label, text, color }: PhaseProps) {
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
      <p
        className="font-display text-[11px] uppercase tracking-[0.34em]"
        style={{ color }}
      >
        {label}
      </p>
      <h2 className="mt-5 max-w-3xl font-display text-[clamp(2rem,5.6vw,4.2rem)] uppercase leading-[1.02] text-cream">
        {text}
      </h2>
    </motion.div>
  )
}

type BeltStepProps = {
  progress: MotionValue<number>
  index: number
  total: number
  color: string
}

function BeltStep({ progress, index, total, color }: BeltStepProps) {
  const start = index / total
  const opacity = useTransform(
    progress,
    [Math.max(0, start - 0.05), start + 0.03],
    [0.22, 1],
  )
  const scaleX = useTransform(
    progress,
    [Math.max(0, start - 0.05), start + 0.03],
    [0.6, 1],
  )

  return (
    <motion.span
      aria-hidden="true"
      style={{ opacity, scaleX, backgroundColor: color }}
      className="h-1.5 w-10 origin-right rounded-full shadow-[inset_0_0_0_1px_rgba(247,244,236,0.18)]"
    />
  )
}
