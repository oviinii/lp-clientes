import { ArrowUpRight } from 'lucide-react'
import { HANDLE, INSTAGRAM_URL } from '../data/content'
import { RailDivider } from '../components/RailDivider'
import { Reveal } from '../components/Reveal'

export function FinalCTA() {
  return (
    <section id="contato" className="scroll-mt-20 relative overflow-hidden bg-signal py-20 text-ink md:py-28">
      <div aria-hidden className="hatch absolute inset-0 opacity-[0.07]" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/60">
            Goiânia, GO · 1997 → o mundo
          </p>
          <h2 className="display mt-4 text-[clamp(3.5rem,12vw,10rem)] leading-[0.82]">
            Sobe no trem.
          </h2>

          <div className="mt-8 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-md text-sm leading-relaxed text-ink/70 md:text-base">
              Treino, competição e bastidor ficam no Instagram. Segue a linha, comenta, chama no
              direct.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="press inline-flex items-center justify-center gap-3 bg-ink px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-bone transition hover:bg-ink/85"
              >
                Seguir {HANDLE}
                <ArrowUpRight size={16} />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="press inline-flex items-center justify-center gap-2 border border-ink/30 px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] text-ink transition hover:border-ink"
              >
                Direct pra parceria
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-14">
          <RailDivider tone="light" />
        </div>
      </div>
    </section>
  )
}
