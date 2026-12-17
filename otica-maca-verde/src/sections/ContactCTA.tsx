import { ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react'
import { Glasses3D } from '../components/Glasses3D'
import { links, units } from '../data/content'

export function ContactCTA() {
  return (
    <section id="contato" className="relative px-6 pb-28 pt-8 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-apple/20 bg-gradient-to-br from-moss via-forest-2 to-forest px-6 py-16 sm:px-12 lg:px-16 [perspective:1100px]">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <div className="absolute -right-20 -top-24 h-[46vmin] w-[46vmin] rounded-full border border-apple/15" />
          <div className="absolute -right-10 -top-14 h-[36vmin] w-[36vmin] rounded-full border border-cream/10" />
          <div className="absolute -bottom-32 left-1/3 h-[40vmin] w-[40vmin] rounded-full bg-apple/10 blur-[100px]" />
        </div>

        <div className="relative grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-apple" />
              Contato
            </p>
            <h2 className="mt-6 max-w-xl font-display text-4xl leading-[1.02] tracking-[-0.01em] text-cream sm:text-5xl lg:text-[3.6rem]">
              Bora cuidar
              <span className="italic text-apple"> desse olhar?</span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-cream-dim sm:text-base">
              Chama no WhatsApp da unidade mais perto, entra no Clube VIP ou
              passa numa das lojas. Delivery em todo o Vale e convênios com
              empresas.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {units.map((unit) => (
                <a
                  key={unit.id}
                  href={unit.whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 rounded-full bg-apple px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-forest transition hover:bg-cream"
                >
                  <MessageCircle size={13} />
                  {unit.name}
                  <ArrowUpRight
                    size={13}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a
                href={links.clubeVip}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-apple/40 px-5 py-3 text-[10px] uppercase tracking-[0.18em] text-apple transition hover:bg-apple hover:text-forest"
              >
                <Sparkles size={13} />
                Entrar no Clube VIP
              </a>
              <a
                href={links.whatsappParcerias}
                target="_blank"
                rel="noreferrer noopener"
                className="text-[10px] uppercase tracking-[0.18em] text-cream-dim underline-offset-4 transition hover:text-apple hover:underline"
              >
                Convênios para empresas
              </a>
            </div>
          </div>

          <div className="preserve-3d relative hidden w-full justify-center [perspective:1000px] lg:flex">
            <div
              className="preserve-3d relative w-full"
              style={{ transform: 'rotateY(-14deg) rotateX(6deg)' }}
            >
              <Glasses3D className="max-w-[380px]" />
              <div className="absolute -right-6 -top-10 h-16 w-16 rounded-full border border-apple/20 bg-apple/5 backdrop-blur" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
