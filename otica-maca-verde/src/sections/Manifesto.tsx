import { useRef } from 'react'
import type { MotionValue } from 'motion/react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { AppleMark } from '../components/AppleMark'
import { stats } from '../data/content'

export function Manifesto() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const stackRotate = useTransform(scrollYProgress, [0, 1], [-32, 14])
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.9, 1.2])

  return (
    <section
      ref={ref}
      id="sobre"
      className="relative overflow-hidden py-28 sm:py-36"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-20 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
        <div>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-apple" />
            Sobre a Maçã Verde
          </p>
          <h2 className="mt-6 max-w-xl font-display text-4xl leading-[1.04] tracking-[-0.01em] text-cream sm:text-5xl lg:text-[3.6rem]">
            Ótica de bairro,
            <span className="block italic text-apple">olhar de especialista.</span>
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-sm leading-relaxed text-cream-dim sm:text-base">
            <p>
              Há mais de 25 anos a Maçã Verde atende o Vale do Paraíba com uma
              ideia simples: entender quem está do outro lado do balcão antes
              de indicar qualquer lente. Hoje somos três unidades — Lorena,
              Guaratinguetá e Cachoeira Paulista — com delivery, convênios com
              empresas e o mesmo cuidado de sempre.
            </p>
            <p>
              Somos especialistas em lentes de contato e multifocais
              personalizadas. Se o seu caso é mais complexo, é aqui que a
              conversa vale a pena.
            </p>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl text-cream sm:text-4xl">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-[10px] uppercase leading-relaxed tracking-[0.18em] text-cream-dim">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <LensStack rotateY={stackRotate} glowScale={glowScale} static={!!reduced} />
      </div>
    </section>
  )
}

const LAYERS = Array.from({ length: 9 }, (_, index) => ({
  size: 100 - index * 7.5,
  z: -180 + index * 36,
  tone:
    index % 2 === 0
      ? 'border-apple/30 bg-apple/[0.05]'
      : 'border-cream/10 bg-cream/[0.02]',
}))

function LensStack({
  rotateY,
  glowScale,
  static: isStatic,
}: {
  rotateY: MotionValue<number>
  glowScale: MotionValue<number>
  static: boolean
}) {
  return (
    <div
      className="relative mx-auto flex w-full max-w-md items-center justify-center [perspective:1000px]"
      aria-hidden="true"
    >
      <motion.div
        style={isStatic ? undefined : { scale: glowScale }}
        className="absolute h-[70%] w-[70%] rounded-full bg-apple/15 blur-[90px]"
      />
      <motion.div
        style={
          isStatic
            ? { transform: 'rotateX(16deg) rotateZ(-12deg)' }
            : { rotateX: 16, rotateY, rotateZ: -12 }
        }
        className="preserve-3d relative aspect-square w-full"
      >
        {LAYERS.map((layer) => (
          <div
            key={layer.z}
            className={`absolute inset-0 m-auto rounded-full border ${layer.tone}`}
            style={{
              width: `${layer.size}%`,
              height: `${layer.size}%`,
              transform: `translateZ(${layer.z}px)`,
            }}
          />
        ))}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ transform: 'translateZ(170px)' }}
        >
          <div className="animate-float">
            <AppleMark className="h-16 w-16 drop-shadow-[0_24px_50px_rgba(167,224,91,0.4)] sm:h-20 sm:w-20" />
          </div>
        </div>
        <p
          className="absolute inset-x-0 bottom-0 text-center text-[9px] uppercase tracking-[0.4em] text-apple/60"
          style={{ transform: 'translateZ(200px)' }}
        >
          camadas de clareza
        </p>
      </motion.div>
    </div>
  )
}
