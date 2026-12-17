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
import { AppleMark } from '../components/AppleMark'
import { Glasses3D } from '../components/Glasses3D'
import { links } from '../data/content'

const FACTS = [
  ['3', 'unidades no Vale'],
  ['1.000+', 'avaliações no Google'],
  ['Delivery', 'até você'],
  ['Convênios', 'para empresas'],
]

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
  const glassesRotate = useTransform(scrollYProgress, [0, 1], [-14, 26])
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 60])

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
        <div className="absolute -left-40 top-1/3 h-[60vmin] w-[60vmin] rounded-full bg-apple/10 blur-[120px]" />
        <div className="absolute -right-32 top-0 h-[50vmin] w-[50vmin] rounded-full bg-apple-deep/30 blur-[140px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-forest" />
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
              <span className="h-px w-8 bg-apple" />
              Óticas Maçã Verde · Vale do Paraíba
            </motion.p>

            <div className="preserve-3d relative mt-6" style={{ transform: 'translateZ(50px)' }}>
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="font-display text-[clamp(2.9rem,8vw,5.4rem)] leading-[0.95] tracking-[-0.02em] text-cream"
              >
                Enxergar bem é
                <span className="block italic text-apple">outra dimensão.</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-7 max-w-xl text-sm leading-relaxed text-cream-dim sm:text-base"
            >
              Óculos de grau, lentes de contato e multifocais personalizadas.
              Há mais de 25 anos cuidando da sua visão em Lorena,
              Guaratinguetá e Cachoeira Paulista.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href={links.whatsappLorena}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-3 rounded-full bg-apple px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest transition hover:bg-cream"
              >
                <MessageCircle size={15} />
                Agendar atendimento
              </a>
              <a
                href="#experiencia"
                className="group inline-flex items-center gap-3 rounded-full border border-line px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-cream-dim transition hover:border-apple/50 hover:text-apple"
              >
                Mergulhar na experiência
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
                  <p className="font-display text-xl text-cream">{value}</p>
                  <p className="mt-1 text-[10px] uppercase leading-relaxed tracking-[0.18em] text-cream-dim">
                    {label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <div className="preserve-3d relative flex min-h-[320px] items-center justify-center [perspective:1000px] sm:min-h-[420px]">
            <motion.div
              className="preserve-3d absolute h-[105%] w-[105%] rounded-full border border-apple/10"
              style={reduced ? undefined : { rotate: ringRotate, z: -90 }}
              aria-hidden="true"
            >
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-apple/60" />
            </motion.div>
            <div
              className="absolute h-[70%] w-[70%] rounded-full border border-cream/5"
              style={{ transform: 'translateZ(-160px)' }}
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.35 }}
              className="preserve-3d relative w-full"
              style={reduced ? undefined : { rotateX: tiltX, rotateY: tiltY }}
            >
              <motion.div
                className="preserve-3d w-full"
                style={reduced ? undefined : { rotateY: glassesRotate }}
              >
                <Glasses3D className="mx-auto max-w-[280px] sm:max-w-[470px]" />
              </motion.div>

              <span
                className="absolute -top-9 left-0 hidden whitespace-nowrap rounded-full border border-apple/30 bg-forest/70 px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-apple backdrop-blur sm:inline"
                style={{ transform: 'translateZ(90px)' }}
              >
                multifocal
              </span>
              <span
                className="absolute -top-5 right-2 hidden whitespace-nowrap rounded-full border border-cream/15 bg-forest/70 px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-cream-dim backdrop-blur sm:inline"
                style={{ transform: 'translateZ(130px)' }}
              >
                lentes de contato
              </span>
              <span
                className="absolute -bottom-8 left-8 hidden whitespace-nowrap rounded-full border border-apple/25 bg-forest/70 px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-apple/80 backdrop-blur sm:inline"
                style={{ transform: 'translateZ(60px)' }}
              >
                UV400
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="absolute right-4 top-0 sm:right-8"
              style={{ transform: 'translateZ(60px)' }}
            >
              <div className="animate-float">
                <AppleMark className="h-14 w-14 drop-shadow-[0_18px_40px_rgba(167,224,91,0.35)] sm:h-20 sm:w-20" />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] uppercase tracking-[0.32em] text-cream-dim/70 sm:flex">
        <span>role para mergulhar</span>
        <motion.span
          animate={reduced ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="h-8 w-px bg-gradient-to-b from-apple/70 to-transparent"
        />
      </div>
    </section>
  )
}
