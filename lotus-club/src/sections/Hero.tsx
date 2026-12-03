import { motion } from 'motion/react'
import { ArrowRight, MapPin, Star } from 'lucide-react'
import { IMAGES, STATS, WA } from '../data/content'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img src={IMAGES.hero} alt="" className="h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/90 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_10%,rgba(47,158,115,0.28),transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="eyebrow text-[9px] tracking-[0.18em] text-gold sm:text-xs sm:tracking-[0.3em]">
            ✦ Filial Lotus Club · Tradição desde 1989
          </p>
          <h1 className="display-title mt-5 text-[2.1rem] text-cream sm:text-5xl md:text-7xl">
            Jiu-Jitsu que <span className="text-gold">transforma.</span>
            <span className="mx-auto mt-4 block max-w-2xl font-sans text-base font-normal normal-case leading-relaxed tracking-normal text-cream/85 sm:text-lg md:text-2xl">
              Ambiente acolhedor para toda a família.
            </span>
          </h1>
          <p className="mt-5 font-sans text-xs leading-relaxed text-cream/70 sm:text-base md:text-lg">
            Infantil a partir de 2/4 anos <span className="text-gold">•</span> Turma Feminina{' '}
            <span className="text-gold">•</span> Adultos <span className="text-gold">•</span> Muay Thai
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-sans text-[11px] text-cream/70 sm:gap-x-6 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Star size={14} className="fill-gold text-gold" />
              <strong className="text-cream">5,0</strong> · 70+ avaliações no Google
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star size={14} className="fill-gold text-gold" />
              <strong className="text-cream">5,0</strong> · Wellhub
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="text-jade" />
              Beira Rio I · Guaratinguetá
            </span>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={WA.experimental}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-jade px-5 py-3.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_16px_50px_-18px_rgba(47,158,115,0.9)] transition hover:bg-jade-deep sm:w-auto sm:px-7 sm:py-4 sm:text-xs sm:tracking-[0.18em]"
            >
              <span className="sm:hidden">Agendar aula grátis</span>
              <span className="hidden sm:inline">Agende sua aula experimental gratuita</span>
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </a>
            <a
              href="#modalidades"
              className="w-full rounded-full border border-cream/25 px-5 py-3.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-cream transition hover:border-gold hover:text-gold sm:w-auto sm:px-8 sm:py-4 sm:text-xs sm:tracking-[0.18em]"
            >
              Conheça a academia
            </a>
          </div>
          <p className="mt-5 font-sans text-[9px] uppercase leading-relaxed tracking-[0.14em] text-cream/50 sm:text-[11px] sm:tracking-[0.2em]">
            Kimono cedido nos primeiros treinos · Sem julgamento, sem ego
          </p>
        </motion.div>

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-line-light bg-cream/5 px-3 py-4 text-center backdrop-blur-sm sm:px-4 sm:py-5"
            >
              <p className="font-display text-2xl text-gold sm:text-3xl">{s.value}</p>
              <p className="mt-1 font-sans text-[9px] uppercase leading-snug tracking-[0.1em] text-cream/60 sm:text-[11px] sm:tracking-[0.16em]">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
