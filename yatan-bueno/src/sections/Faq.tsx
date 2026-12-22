import { Plus } from 'lucide-react'
import { FAQ } from '../data/content'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-line bg-coal py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-10">
        <Reveal>
          <SectionHead
            index="06"
            kicker="Antes de embarcar"
            title={
              <>
                Perguntas que <span className="text-signal">sempre chegam.</span>
              </>
            }
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="border-t border-line">
            {FAQ.map((item) => (
              <details key={item.q} className="group border-b border-line py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <span className="text-base font-medium text-bone md:text-lg">{item.q}</span>
                  <Plus
                    size={18}
                    className="shrink-0 text-bone-dim transition-transform group-open:rotate-45"
                  />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-bone-dim">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
