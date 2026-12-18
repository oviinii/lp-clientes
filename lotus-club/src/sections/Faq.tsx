import { Plus } from 'lucide-react'
import { FAQ } from '../data/content'

export function Faq() {
  return (
    <section id="faq" className="relative border-t border-line py-28 sm:py-36">
      <div className="mx-auto grid w-full max-w-7xl gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
        <div>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-chalk-bright" />
            Dúvidas
          </p>
          <h2 className="mt-6 font-display text-4xl uppercase leading-[1.02] text-cream sm:text-5xl">
            Antes do
            <span className="text-chalk-bright"> primeiro treino.</span>
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream-dim">
            O que mais perguntam no WhatsApp. Se a sua dúvida não estiver aqui,
            chama a gente.
          </p>
        </div>

        <div>
          {FAQ.map((item) => (
            <details key={item.q} className="group border-b border-line py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-base uppercase tracking-wide text-cream transition hover:text-chalk-bright [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  size={16}
                  className="shrink-0 text-chalk-bright transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream-dim">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
