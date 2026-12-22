import { ORGS, TITLE_GROUPS } from '../data/content'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'

function Medal({ result }: { result: string }) {
  const color = result.startsWith('Ouro')
    ? 'bg-signal'
    : result.startsWith('Prata')
      ? 'bg-bone-dim'
      : result.startsWith('Bronze')
        ? 'bg-copper'
        : 'bg-blood'

  return (
    <span className="inline-flex shrink-0 items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-bone-dim">
      <span aria-hidden className={`h-1.5 w-1.5 ${color}`} />
      {result}
    </span>
  )
}

export function Titles() {
  return (
    <section id="titulos" className="scroll-mt-20 border-t border-line bg-coal py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <Reveal>
          <SectionHead
            index="02"
            kicker="Quadro de títulos"
            title={
              <>
                O que já subiu <span className="text-signal">no trem.</span>
              </>
            }
            lead="Um resumo dos destaques. Tem muito mais na estrada."
          />
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="display max-w-sm text-3xl leading-[0.95] md:text-4xl">
              Goiânia no coração. O mundo na passagem.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone-dim">
              Das competições de base ao Pan, ao World Pro e ao ACB. Um pesadíssimo que passou
              por todas as faixas antes de chegar aqui.
            </p>

            <ul className="mt-8 border-t border-line">
              {ORGS.map((org, i) => (
                <li
                  key={org}
                  className="flex items-baseline justify-between border-b border-line py-3"
                >
                  <span className="display text-2xl">{org}</span>
                  <span className="font-mono text-[10px] text-bone-dim">0{i + 1}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="border-t border-line">
              {TITLE_GROUPS.map((group) => (
                <div
                  key={group.year}
                  className="grid gap-3 border-b border-line py-5 sm:grid-cols-[110px_1fr] sm:gap-6"
                >
                  <div>
                    <p className="display text-2xl text-signal">{group.year}</p>
                    {group.note ? (
                      <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-bone-dim">
                        {group.note}
                      </p>
                    ) : null}
                  </div>
                  <ul className="space-y-2">
                    {group.entries.map((entry, i) => (
                      <li
                        key={`${group.year}-${i}`}
                        className="flex items-baseline justify-between gap-4"
                      >
                        <span className="text-sm text-bone">{entry.event}</span>
                        <Medal result={entry.result} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="mt-6 max-w-xl font-mono text-[10px] leading-relaxed text-bone-dim">
              Destaques, não o cartel completo. O título mundial de 2024 foi cassado depois da
              suspensão e não aparece aqui.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
