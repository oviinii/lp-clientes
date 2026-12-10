import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { href } from '../lib/router'
import { COURSES, whatsappLink, type CourseArea } from '../data/content'
import { CtaBanner, Eyebrow } from '../components/Layout'

type Filter = 'Todos' | CourseArea
const FILTERS: Filter[] = ['Todos', 'Gestão & Negócios', 'Design & Artes']

export default function Graduation() {
  const [filter, setFilter] = useState<Filter>('Todos')
  const areas: CourseArea[] = ['Gestão & Negócios', 'Design & Artes']

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-16">
        <div className="animate-fade-up">
          <Eyebrow>Cursos de Graduação</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold leading-[1.05] md:text-7xl">
            Oito cursos. Uma forma de aprender.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink/70">
            Todos presenciais, todos com a metodologia “aprender fazendo”.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full px-5 py-2 transition ${
                  filter === f ? 'bg-ink text-white' : 'bg-white hover:bg-sun/60'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {areas
        .filter((area) => filter === 'Todos' || filter === area)
        .map((area) => {
          const dark = area === 'Design & Artes'
          return (
            <section key={area} className="mx-auto max-w-7xl px-5 py-10">
              <h2 className="flex items-center gap-3 font-display text-3xl font-bold">
                <span className={`h-3 w-3 rounded-full ${dark ? 'bg-sun' : 'bg-coral'}`} />
                {area}
              </h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {COURSES.filter((c) => c.area === area).map((course) => {
                  const Icon = course.icon
                  return (
                    <article
                      key={course.name}
                      className={`flex gap-6 rounded-3xl p-8 ${
                        dark ? 'bg-ink text-white' : 'bg-white'
                      }`}
                    >
                      <div
                        className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl ${
                          dark ? 'bg-sun text-ink' : 'bg-coral/15 text-coral'
                        }`}
                      >
                        <Icon className="h-8 w-8" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-bold">{course.name}</h3>
                        <p
                          className={`mt-2 text-sm ${
                            dark ? 'text-white/70' : 'text-ink/70'
                          }`}
                        >
                          {course.description}
                        </p>
                        <a
                          href={whatsappLink(
                            `Olá! Quero saber mais sobre o curso de ${course.name} da Faal.`,
                          )}
                          target="_blank"
                          rel="noreferrer"
                          className={`mt-4 inline-block text-sm font-semibold ${
                            dark ? 'text-sun' : 'text-coral'
                          }`}
                        >
                          Saiba mais <ArrowRight className="ml-1 inline h-4 w-4" />
                        </a>
                      </div>
                    </article>
                  )
                })}
              </div>
            </section>
          )
        })}

      <div className="pt-10">
        <CtaBanner
          title="Encontrou o seu curso?"
          actionLabel="Fazer vestibular"
          actionHref={href('vestibular')}
        />
      </div>
    </>
  )
}
