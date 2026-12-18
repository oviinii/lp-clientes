import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { LotusMark } from '../components/LotusMark'
import { INSTAGRAM_URL, WA } from '../data/content'

const RINGS = [
  { size: 90, z: -120, color: 'border-cream/15' },
  { size: 72, z: -60, color: 'border-cream/25' },
  { size: 54, z: 0, color: 'border-cream/35' },
  { size: 38, z: 60, color: 'border-cream/50' },
]

export function ContactCTA() {
  return (
    <section id="contato" className="relative px-6 pb-28 pt-8 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-chalk/25 bg-gradient-to-br from-forest via-ink-2 to-ink px-6 py-16 sm:px-12 lg:px-16">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -right-20 -top-24 h-[46vmin] w-[46vmin] rounded-full border border-chalk/20" />
          <div className="absolute -right-10 -top-14 h-[36vmin] w-[36vmin] rounded-full border border-cream/10" />
          <div className="absolute -bottom-32 left-1/3 h-[40vmin] w-[40vmin] rounded-full bg-chalk/15 blur-[100px]" />
        </div>

        <div className="relative grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-chalk-bright" />
              Primeiro passo
            </p>
            <h2 className="mt-6 max-w-xl font-display text-4xl uppercase leading-[1.0] text-cream sm:text-5xl lg:text-[3.8rem]">
              A primeira aula
              <span className="block text-chalk-bright">é por nossa conta.</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-cream-dim sm:text-base">
              Vem conhecer o tatame, treinar com a equipe e sentir o ambiente.
              Sem compromisso, sem kimono próprio, sem pressão.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={WA.experimental}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 rounded-full bg-chalk px-6 py-3.5 font-display text-[10px] uppercase tracking-[0.18em] text-ink transition hover:bg-chalk-bright hover:text-ink"
              >
                <MessageCircle size={13} />
                Agendar aula experimental
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href={WA.geral}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-chalk/40 px-6 py-3.5 font-display text-[10px] uppercase tracking-[0.18em] text-chalk-bright transition hover:bg-chalk hover:text-ink"
              >
                Tirar dúvidas
              </a>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-5 inline-block text-[10px] uppercase tracking-[0.18em] text-cream-dim underline-offset-4 transition hover:text-chalk-bright hover:underline"
            >
              @lotusclubjiujitsuguaratingueta
            </a>
          </div>

          <div className="preserve-3d relative hidden h-[340px] items-center justify-center [perspective:1000px] lg:flex">
            <div
              className="preserve-3d relative flex h-full w-full items-center justify-center"
              style={{ transform: 'rotateX(58deg) rotateZ(-24deg)' }}
            >
              {RINGS.map((ring) => (
                <div
                  key={ring.size}
                  className={`absolute inset-0 m-auto rounded-full border ${ring.color}`}
                  style={{
                    width: `${ring.size}%`,
                    height: `${ring.size}%`,
                    transform: `translateZ(${ring.z}px)`,
                  }}
                />
              ))}
            </div>
            <div
              className="absolute"
              style={{ transform: 'translateZ(120px)' }}
            >
              <div className="animate-float">
                <LotusMark className="h-28 w-28 text-chalk-bright drop-shadow-[0_18px_40px_rgba(247,244,236,0.5)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
