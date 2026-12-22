import { ArrowDown } from 'lucide-react'
import { FICHA, LINEAGE, STOPS } from '../data/content'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'

export function History() {
  return (
    <section id="historia" className="scroll-mt-20 bg-ink py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <Reveal>
          <SectionHead
            index="01"
            kicker="A linha"
            title={
              <>
                Começou na capoeira.
                <br />
                <span className="text-signal">Não parou mais.</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="max-w-2xl text-base leading-relaxed text-bone-dim md:text-lg">
                Yatan Martins Bueno nasceu em 5 de agosto de 1997, em Goiânia. Aos 4 anos já
                estava na capoeira, com o pai, mestre de capoeira. Aos 8, o pai entrou no
                Jiu-Jitsu e colocou o filho no tatame junto. De lá pra cá, foi troca de academia,
                judô até a roxa, temporadas em São Paulo e uma decisão que mudaria o jogo:
                procurar o Dream Art em 2021.
              </p>
            </Reveal>

            <ol className="mt-10">
              {STOPS.map((stop, i) => (
                <li key={stop.year} className="border-t border-line">
                  <Reveal delay={i * 0.03}>
                    <div className="grid grid-cols-[76px_1fr] gap-4 py-5 sm:grid-cols-[110px_1fr] sm:gap-6">
                      <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-signal">
                        {stop.year}
                      </span>
                      <div>
                        <p className="text-base font-medium text-bone">{stop.title}</p>
                        <p className="mt-1 max-w-lg text-sm leading-relaxed text-bone-dim">
                          {stop.text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:pt-1">
            <Reveal>
              <figure className="border-l-2 border-signal pl-5">
                <blockquote className="display text-3xl leading-none sm:text-4xl">
                  Nasci pra lutar.
                </blockquote>
                <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-bone-dim">
                  Yatan Bueno
                </figcaption>
              </figure>

              <div className="mt-8 border border-line">
                <p className="border-b border-line px-5 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-signal">
                  A ficha
                </p>
                <dl className="divide-y divide-line">
                  {FICHA.map(([label, value]) => (
                    <div key={label} className="grid grid-cols-[100px_1fr] gap-3 px-5 py-3">
                      <dt className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-bone-dim">
                        {label}
                      </dt>
                      <dd className="text-sm leading-snug text-bone">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="border-t border-line px-5 py-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-bone-dim">
                    Linhagem
                  </p>
                  <p className="mt-2 font-mono text-[10px] leading-relaxed text-bone">{LINEAGE}</p>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>

        <Reveal className="mt-14">
          <div className="relative border border-line bg-coal p-6 md:p-8">
            <div aria-hidden className="absolute inset-y-0 left-0 w-1 bg-blood" />
            <div className="flex flex-wrap items-start justify-between gap-8">
              <div className="max-w-3xl">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-blood">
                  2024 · O desvio
                </p>
                <h3 className="display mt-3 text-2xl md:text-4xl">O ombro cobrou. O trem seguiu.</h3>
                <p className="mt-4 text-sm leading-relaxed text-bone-dim md:text-base">
                  As luxações no ombro vinham desde a faixa roxa. Em 2024, a medicação usada no
                  tratamento apareceu no teste da USADA: 19-Norandrosterona, metabólito da
                  nandrolona. Foram três anos de suspensão, até julho de 2027, e o título mundial
                  daquele ano foi cassado. A explicação pública dele é uso sob orientação médica,
                  pra recuperar o ombro. Nesse período, ele segue competindo no ACBJJ, no BJJ
                  Stars e em circuitos que não exigem teste USADA.
                </p>
              </div>
              <div
                aria-hidden
                className="hidden rotate-[-6deg] border-2 border-signal px-4 py-3 text-center font-mono text-[10px] font-bold uppercase leading-tight tracking-[0.2em] text-signal sm:block"
              >
                Segue
                <br />
                na linha
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 flex justify-center">
          <a
            href="#titulos"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-dim transition-colors hover:text-signal"
          >
            Ver os títulos <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
