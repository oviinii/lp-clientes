import { ArrowRight, MessageCircle } from 'lucide-react'
import { WA, WHATSAPP_DISPLAY } from '../data/content'
import { Reveal } from '../components/Reveal'

export function FinalCTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-8 py-16 text-center text-cream md:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_65%_at_50%_0%,rgba(47,158,115,0.4),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-2xl">
            <p className="eyebrow text-gold">Sua primeira aula é por nossa conta</p>
            <h2 className="display-title mt-5 text-3xl sm:text-5xl md:text-6xl">
              O Jiu-Jitsu te encontra <span className="text-gold">do jeito que você está.</span>
            </h2>
            <p className="mt-5 font-sans text-base text-cream/75 sm:text-lg">
              E te transforma no processo. Venha conhecer um lugar sério, limpo e sem ego — com
              gente que te recebe como família.
            </p>
            <a
              href={WA.experimental}
              target="_blank"
              rel="noreferrer"
              className="group mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-jade px-6 py-3.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_16px_50px_-18px_rgba(47,158,115,0.9)] transition hover:bg-jade-deep sm:px-9 sm:py-4 sm:text-xs sm:tracking-[0.18em]"
            >
              <span className="sm:hidden">Agendar aula grátis</span>
              <span className="hidden sm:inline">Agendar aula experimental gratuita</span>
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </a>
            <p className="mt-5 inline-flex items-center gap-2 font-sans text-sm text-cream/60">
              <MessageCircle size={15} className="text-gold" /> Ou chame direto:{' '}
              <strong className="text-cream">{WHATSAPP_DISPLAY}</strong>
            </p>
            <p className="mt-3 font-sans text-[11px] uppercase tracking-[0.2em] text-cream/40">
              Kimono para os primeiros treinos · Gympass / Wellhub aceitos
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
