import { Clock, MessageCircle } from 'lucide-react'
import { EXTENSION_COURSES, whatsappLink } from '../data/content'
import { Eyebrow } from '../components/Layout'

export default function Extension() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-16">
        <div className="animate-fade-up">
          <Eyebrow>Cursos de Extensão</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold leading-[1.05] md:text-7xl">
            Aprenda algo novo em poucos encontros.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink/70">
            Cursos rápidos e práticos, abertos à comunidade de Limeira e região.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EXTENSION_COURSES.map((course) => (
            <article key={course.title} className="flex flex-col rounded-3xl bg-white p-7">
              <span
                className={`self-start rounded-full px-3 py-1 text-xs font-semibold ${
                  course.tone === 'coral'
                    ? 'bg-coral/15 text-coral'
                    : 'bg-sun/60 text-ink'
                }`}
              >
                {course.tag}
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold">{course.title}</h3>
              <p className="mt-2 flex-1 text-sm text-ink/70">{course.description}</p>
              <div className="mt-6 flex items-center justify-between text-sm">
                <span>
                  <Clock className="mr-1 inline h-4 w-4" />
                  Curta duração
                </span>
                <a
                  href={whatsappLink(
                    `Olá! Quero me inscrever no curso de extensão "${course.title}" da Faal.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-coral hover:text-ink"
                >
                  Inscrever-se
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="pt-10">
        <section className="mx-auto max-w-7xl px-5 pb-24">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-[2.5rem] bg-ink p-10 text-white md:p-14">
            <div>
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                Não achou o que procura?
              </h2>
              <p className="mt-2 text-white/70">
                Fale com a gente e conheça as próximas turmas.
              </p>
            </div>
            <a
              href={whatsappLink('Olá! Quero conhecer os próximos cursos de extensão da Faal.')}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-coral px-8 py-4 font-semibold text-white"
            >
              <MessageCircle className="mr-2 inline h-5 w-5" />
              Chamar no WhatsApp
            </a>
          </div>
        </section>
      </div>
    </>
  )
}
