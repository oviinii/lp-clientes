import { VALUES } from '../data/content'
import { RailDivider } from '../components/RailDivider'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'

export function Values() {
  return (
    <section id="valores" className="scroll-mt-20 bg-bone py-20 text-ink md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <Reveal>
          <SectionHead
            tone="light"
            index="04"
            kicker="O que fica"
            title={
              <>
                Fé, família <span className="text-blood">e processo.</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid border-y border-ink/15 md:grid-cols-3 md:divide-x md:divide-ink/15">
          {VALUES.map((value, i) => (
            <Reveal key={value.n} delay={i * 0.05}>
              <div
                className={`h-full py-8 md:py-10 ${
                  i === 0 ? 'md:pr-8' : i === VALUES.length - 1 ? 'md:pl-8' : 'md:px-8'
                }`}
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-ink/50">{value.n}</span>
                <h3 className="display mt-5 text-3xl uppercase">{value.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/70">{value.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <p className="display text-[clamp(3rem,9vw,7rem)] leading-[0.8]">
              Seguimos<span className="text-blood">.</span>
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-ink/60">
              O placar fecha o dia. O processo continua amanhã, no mesmo tatame.
            </p>
          </div>
          <RailDivider tone="light" />
        </Reveal>
      </div>
    </section>
  )
}
