import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { INSTAGRAM_URL, STATS } from '../data/content'
import { Ticket } from '../components/Ticket'
import { RailDivider } from '../components/RailDivider'
import { Marquee } from '../components/Marquee'

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden bg-ink pt-28 md:pt-32">
      <div aria-hidden className="hatch pointer-events-none absolute inset-0 text-bone opacity-[0.04]" />
      <div
        aria-hidden
        className="absolute left-4 top-1/2 hidden -translate-y-1/2 -rotate-90 font-mono text-[9px] uppercase tracking-[0.3em] text-bone-dim xl:block"
      >
        Goiânia → o mundo
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid items-center gap-14 pb-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-8 lg:pb-20">
          <div>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-bone-dim"
            >
              <span aria-hidden className="h-2 w-2 bg-signal" />
              Goiânia, GO
              <span className="text-line">/</span>
              Pesadíssimo
              <span className="text-line">/</span>
              Faixa preta
            </motion.p>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="display mt-5 text-[clamp(3.6rem,10.5vw,8.8rem)] leading-[0.86]"
            >
              O trem
              <br />
              <span className="text-signal">não para.</span>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-bone-dim md:text-lg"
            >
              Yatan Bueno. Pesadíssimo, faixa preta, filho de Goiânia. Capoeira aos 4,
              Jiu-Jitsu aos 8, tatame no mundo inteiro. O trem segue na linha.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="press group inline-flex items-center justify-center gap-3 bg-signal px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-ink transition hover:bg-signal-press"
              >
                Seguir o trem
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#historia"
                className="press inline-flex items-center justify-center gap-3 border border-line px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] text-bone transition hover:border-bone"
              >
                Ver a história
                <ArrowDown size={16} />
              </a>
            </motion.div>

            <motion.dl
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4"
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="bg-ink px-4 py-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-bone-dim">
                    {stat.label}
                  </dt>
                  <dd className="display mt-1 text-xl leading-none">{stat.value}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:pl-10"
          >
            <Ticket />
          </motion.div>
        </div>

        <RailDivider />
      </div>

      <Marquee />
    </section>
  )
}
