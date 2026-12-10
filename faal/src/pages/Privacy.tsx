import { PRIVACIDADE_INTRO, PRIVACIDADE_SECTIONS } from '../data/institutional'
import { Eyebrow } from '../components/Layout'

export default function Privacy() {
  return (
    <>
      <section className="bg-navy py-16 text-white">
        <div className="mx-auto max-w-5xl px-5">
          <Eyebrow>FAAL</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">
            Política de Privacidade
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <div className="space-y-5 leading-relaxed text-navy/80">
          {PRIVACIDADE_INTRO.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {PRIVACIDADE_SECTIONS.map((section) => (
          <div key={section.title} className="mt-12">
            <h2 className="font-display text-2xl font-bold text-royal">{section.title}</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-navy/80">
              {section.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  )
}
