import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowDown, MessageCircle } from 'lucide-react'
import type { MotionValue } from 'motion/react'
import { LotusMark } from '../components/LotusMark'
import { WA } from '../data/content'

const FACTS = [
  ['5,0', 'no Google'],
  ['1989', 'tradição Lotus'],
  ['6', 'modalidades'],
  ['Grátis', 'aula experimental'],
]

const ORBITS = [
  { color: 'rgba(247,244,236,0.22)', size: 96, z: -150, spin: -18 },
  { color: 'rgba(247,244,236,0.32)', size: 80, z: -75, spin: 12 },
  { color: 'rgba(247,244,236,0.42)', size: 64, z: 0, spin: -9 },
  { color: 'rgba(247,244,236,0.55)', size: 50, z: 70, spin: 22 },
  { color: 'rgba(247,244,236,0.75)', size: 37, z: 135, spin: -14 },
]

type Orbit = (typeof ORBITS)[number]

function OrbitRing({
  orbit,
  index,
  progress,
  reduced,
}: {
  orbit: Orbit
  index: number
  progress: MotionValue<number>
  reduced: boolean
}) {
  const rotateZ = useTransform(
    progress,
    (value) => orbit.spin + value * (index % 2 === 0 ? 0.6 : -0.6),
  )

  if (reduced) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 m-auto rounded-full border"
        style={{
          width: `${orbit.size}%`,
          height: `${orbit.size}%`,
          borderColor: orbit.color,
          transform: `translateZ(${orbit.z}px) rotateX(68deg) rotateZ(${orbit.spin}deg)`,
        }}
      />
    )
  }

  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-0 m-auto rounded-full border"
      style={{
        rotateZ,
        z: orbit.z,
        rotateX: 68,
        width: `${orbit.size}%`,
        height: `${orbit.size}%`,
        borderColor: orbit.color,
      }}
    />
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const stageRotate = useTransform(scrollYProgress, [0, 1], [0, 18])
  const stageZ = useTransform(scrollYProgress, [0, 1], [0, 360])
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const stageOpacity = useTransform(scrollYProgress, [0, 0.55, 1], [1, 1, 0])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const orbitSpin = useTransform(scrollYProgress, [0, 1], [0, 80])

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const tiltX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), {
    stiffness: 120,
    damping: 22,
  })
  const tiltY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), {
    stiffness: 120,
    damping: 22,
  })

  return (
    <section
      ref={ref}
      id="top"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        px.set((event.clientX - rect.left) / rect.width - 0.5)
        py.set((event.clientY - rect.top) / rect.height - 0.5)
      }}
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32 [perspective:1200px]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-40 top-1/3 h-[60vmin] w-[60vmin] rounded-full bg-chalk/15 blur-[120px]" />
        <div className="absolute -right-32 top-0 h-[50vmin] w-[50vmin] rounded-full bg-chalk/10 blur-[140px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <motion.div
        style={
          reduced
            ? undefined
            : {
                rotateX: stageRotate,
                z: stageZ,
                scale: stageScale,
                opacity: stageOpacity,
              }
        }
        className="preserve-3d relative mx-auto w-full max-w-7xl px-6 lg:px-10"
      >
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            style={reduced ? undefined : { y: copyY }}
            className="preserve-3d relative"
          >
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="eyebrow flex items-center gap-3"
            >
              <span className="h-px w-8 bg-chalk-bright" />
              Lotus Club Jiu Jitsu · Guaratinguetá
            </motion.p>

            <div
              className="preserve-3d relative mt-6"
              style={{ transform: 'translateZ(50px)' }}
            >
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="font-display text-[clamp(3rem,9.5vw,6.4rem)] font-semibold uppercase leading-[0.9] tracking-[-0.01em] text-cream"
              >
                O tatame é
                <span className="text-outline block">outra dimensão.</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-7 max-w-xl text-sm leading-relaxed text-cream-dim sm:text-base"
            >
              Jiu-Jitsu, Muay Thai e Yoga para todas as idades. Do primeiro
              treino à faixa preta, num ambiente acolhedor para toda a família.
              No Beira Rio I, Guaratinguetá.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href={WA.experimental}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-3 rounded-full bg-chalk px-7 py-4 font-display text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition hover:bg-chalk-bright hover:text-ink"
              >
                <MessageCircle size={15} />
                Agendar aula grátis
              </a>
              <a
                href="#jornada"
                className="group inline-flex items-center gap-3 rounded-full border border-line px-7 py-4 font-display text-[11px] uppercase tracking-[0.2em] text-cream-dim transition hover:border-chalk/50 hover:text-chalk-bright"
              >
                Atravessar as faixas
                <ArrowDown
                  size={14}
                  className="transition-transform group-hover:translate-y-0.5"
                />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.8 }}
              className="mt-14 grid max-w-xl grid-cols-2 gap-6 border-t border-line pt-7 sm:grid-cols-4"
            >
              {FACTS.map(([value, label]) => (
                <div key={label}>
                  <p className="font-display text-2xl font-medium uppercase text-cream">
                    {value}
                  </p>
                  <p className="mt-1 text-[10px] uppercase leading-relaxed tracking-[0.18em] text-cream-dim">
                    {label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <div className="preserve-3d relative flex min-h-[320px] items-center justify-center [perspective:1000px] sm:min-h-[420px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.35 }}
              className="preserve-3d relative flex h-[300px] w-[300px] items-center justify-center sm:h-[380px] sm:w-[380px]"
              style={reduced ? undefined : { rotateX: tiltX, rotateY: tiltY }}
            >
              {ORBITS.map((orbit, index) => (
                <OrbitRing
                  key={index}
                  orbit={orbit}
                  index={index}
                  progress={orbitSpin}
                  reduced={!!reduced}
                />
              ))}

              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -14 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1, delay: 0.7 }}
                className="relative"
                style={{ transform: 'translateZ(190px)' }}
              >
                <div className="animate-float">
                  <LotusMark className="h-24 w-24 text-chalk-bright drop-shadow-[0_18px_40px_rgba(247,244,236,0.45)] sm:h-32 sm:w-32" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] uppercase tracking-[0.32em] text-cream-dim/70 sm:flex">
        <span>role para entrar no tatame</span>
        <motion.span
          animate={reduced ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="h-8 w-px bg-gradient-to-b from-chalk-bright/70 to-transparent"
        />
      </div>
    </section>
  )
}
