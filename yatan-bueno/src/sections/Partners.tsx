import { ArrowUpRight } from 'lucide-react'
import { HANDLE, INSTAGRAM_URL, KEISEI_URL } from '../data/content'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'

const HISTORY = ['Mercadão Suplementos', 'AllCell de Goiás'] as const

export function Partners() {
  return (
    <section id="parceiros" className="scroll-mt-20 border-t border-line bg-ink py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <Reveal>
          <SectionHead
            index="05"
            kicker="Na mesma linha"
            title={
              <>
                Quem anda <span className="text-signal">com o trem.</span>
              </>
            }
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 grid gap-px border border-line bg-line lg:grid-cols-[1.25fr_.75fr]">
            <div className="bg-ink p-6 md:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal">
                Parceiro atual
              </p>
              <p className="display mt-4 text-6xl leading-none md:text-8xl">Keisei</p>
              <a
                href={KEISEI_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-bone-dim transition-colors hover:text-bone"
              >
                @keiseico
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="bg-ink p-6 md:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone-dim">
                Na história
              </p>
              <ul className="mt-4">
                {HISTORY.map((name) => (
                  <li key={name} className="border-b border-line py-3 font-mono text-xs uppercase tracking-[0.12em] text-bone last:border-0">
                    {name}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-bone-dim">
                Marcas que passaram pela estrada antes. O trem não saiu de Goiânia sozinho.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-col justify-between gap-3 border border-line px-5 py-4 sm:flex-row sm:items-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-bone-dim">
              Quer patrocinar ou fechar um seminário?
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-signal transition-colors hover:text-bone"
            >
              Chama no direct · {HANDLE}
              <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
