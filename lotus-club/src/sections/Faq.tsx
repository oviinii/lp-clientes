import { useState } from 'react'
import { Plus } from 'lucide-react'
import { FAQ, WA } from '../data/content'
import { Reveal } from '../components/Reveal'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="mx-auto max-w-4xl px-6 py-20 lg:px-10">
      <Reveal className="text-center">
        <p className="eyebrow text-jade">Dúvidas frequentes</p>
        <h2 className="display-title mt-3 text-4xl text-ink md:text-5xl">Perguntas & respostas</h2>
      </Reveal>
      <Reveal delay={0.1} className="mt-10">
        <div className="divide-y divide-line rounded-3xl border border-line bg-white px-6">
          {FAQ.map((f, i) => (
            <div key={f.q}>
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-display text-lg uppercase tracking-wide text-ink">{f.q}</span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${
                    open === i ? 'border-jade bg-jade text-white' : 'border-line text-jade-deep'
                  }`}
                >
                  <Plus size={16} className={open === i ? 'rotate-45' : ''} />
                </span>
              </button>
              {open === i && (
                <p className="pb-6 font-sans text-sm leading-relaxed text-ink-2">{f.a}</p>
              )}
            </div>
          ))}
        </div>
        <p className="mt-6 text-center font-sans text-sm text-ink-2">
          Não achou sua resposta?{' '}
          <a
            href={WA.duvidas}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-jade-deep underline underline-offset-4 hover:text-jade"
          >
            Fale com a equipe no WhatsApp
          </a>
        </p>
      </Reveal>
    </section>
  )
}
