import { ArrowUpRight, Play } from 'lucide-react'
import { ACTION_CARDS, INSTAGRAM_URL } from '../data/content'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'

const THEME = {
  signal: {
    wrap: 'bg-signal text-ink',
    meta: 'text-ink/60',
    play: 'border-ink/30 text-ink group-hover:bg-ink group-hover:text-signal',
  },
  bone: {
    wrap: 'bg-bone text-ink',
    meta: 'text-ink/60',
    play: 'border-ink/30 text-ink group-hover:bg-ink group-hover:text-bone',
  },
  ink: {
    wrap: 'border border-line bg-steel text-bone',
    meta: 'text-bone-dim',
    play: 'border-bone/30 text-bone group-hover:bg-bone group-hover:text-ink',
  },
} as const

export function Action() {
  return (
    <section id="acao" className="scroll-mt-20 border-t border-line bg-ink py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <Reveal>
          <SectionHead
            index="03"
            kicker="O trem em ação"
            title={
              <>
                A <span className="text-signal">quebra-nozes.</span>
              </>
            }
            lead="Scissor choke é a assinatura. Pressão de pesadíssimo, pernas fechando o corpo do adversário. Quando encaixa, é difícil sair. Os clipes ficam no @yatrembjj."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {ACTION_CARDS.map((card, i) => {
            const theme = THEME[card.theme]
            return (
              <Reveal key={card.n} delay={i * 0.06}>
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="group block">
                  <div
                    className={`relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-5 ${theme.wrap}`}
                  >
                    <div
                      aria-hidden
                      className="hatch absolute inset-0 opacity-[0.12]"
                    />
                    <div
                      className={`relative flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.18em] ${theme.meta}`}
                    >
                      <span>{card.n}</span>
                      <span className="inline-flex items-center gap-1">
                        Assistir <ArrowUpRight size={12} />
                      </span>
                    </div>

                    <p className="display relative text-5xl leading-[0.85] sm:text-6xl">
                      {card.word}
                    </p>

                    <div className="relative flex items-end justify-between">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${theme.play}`}
                      >
                        <Play size={16} fill="currentColor" />
                      </span>
                      <span className={`font-mono text-[9px] uppercase tracking-[0.16em] ${theme.meta}`}>
                        @yatrembjj
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="display text-xl uppercase">{card.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-bone-dim">{card.text}</p>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="mt-1 shrink-0 text-bone-dim transition-colors group-hover:text-signal"
                    />
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
