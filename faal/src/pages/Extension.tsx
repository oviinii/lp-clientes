import { ArrowRight, Clock, MessageCircle } from 'lucide-react'
import { href } from '../lib/router'
import { whatsappLink } from '../data/content'
import { EXTENSION_COURSES } from '../data/courses'
import { Eyebrow } from '../components/Layout'

export default function Extension() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-16">
        <div className="animate-fade-up">
          <Eyebrow>Cursos de Extensão</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold leading-[1.05] text-navy md:text-7xl">
            Aprenda algo novo em poucos encontros.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-navy/70">
            Cursos rápidos e práticos, abertos à comunidade de Limeira e região.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXTENSION_COURSES.map((course) => (
            <a
              key={course.slug}
              href={href(`extensao/${course.slug}`)}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-navy/10 transition hover:shadow-xl"
            >
              <div className="aspect-[9/16] max-h-[520px] w-full overflow-hidden">
                <img
                  src={course.image}
                  alt={`Flyer — ${course.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-navy">{course.name}</h3>
                <p className="mt-1 text-sm text-navy/65">
                  {course.teacher}
                  {course.duration ? ` · ${course.duration}` : ''}
                </p>
                <p className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-navy/60">
                    <Clock className="mr-1 inline h-4 w-4" />
                    Curta duração
                  </span>
                  <span className="font-semibold text-royal group-hover:text-navy">
                    Saiba mais <ArrowRight className="inline h-4 w-4" />
                  </span>
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[2.5rem] bg-navy p-10 text-white md:p-14">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Não achou o que procura?</h2>
            <p className="mt-2 text-white/75">Fale com a gente e conheça as próximas turmas.</p>
          </div>
          <a
            href={whatsappLink('Olá! Quero conhecer os próximos cursos de extensão da Faal.')}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-zap px-8 py-4 font-semibold text-white transition hover:bg-sky"
          >
            <MessageCircle className="mr-2 inline h-5 w-5" />
            Chamar no WhatsApp
          </a>
        </div>
      </section>
    </>
  )
}
