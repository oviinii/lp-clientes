import { ArrowRight, MessageCircle } from 'lucide-react'
import { href } from '../lib/router'
import { BANNER_PRINCIPAL, whatsappLink } from '../data/content'
import { POST_COURSES } from '../data/courses'

const STEPS = [
  { n: '1', title: 'Escolha a área', description: 'Veja as turmas disponíveis.' },
  { n: '2', title: 'Envie seus documentos', description: 'Pelo WhatsApp ou presencialmente.' },
  { n: '3', title: 'Comece a estudar', description: 'Matrícula confirmada, é só começar.' },
]

export default function PostGrad() {
  return (
    <>
      <section className="relative overflow-hidden">
        <img
          src={BANNER_PRINCIPAL}
          alt="Alunos da Faal"
          className="h-64 w-full object-cover object-[center_35%] sm:h-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-8 text-white">
          <p className="text-sm font-semibold uppercase tracking-widest text-sun">
            Pós-Graduação
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold text-white md:text-6xl">
            Dê o próximo passo na sua carreira.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14">
        <p className="max-w-2xl text-lg text-navy/70">
          Especializações para quem já está no mercado e quer ir além, com o mesmo olhar
          prático da graduação.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {POST_COURSES.map((course) => (
            <a
              key={course.slug}
              href={href(`pos-graduacao/${course.slug}`)}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-navy/10 transition hover:shadow-xl"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={course.image}
                  alt={course.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-[center_16%] transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-navy">{course.name}</h3>
                {course.subtitle && <p className="mt-1 text-sm text-royal">{course.subtitle}</p>}
                <p className="mt-4 font-semibold text-royal group-hover:text-navy">
                  Saiba mais <ArrowRight className="inline h-4 w-4" />
                </p>
              </div>
            </a>
          ))}
        </div>
        <a
          href={whatsappLink('Olá! Quero informações sobre a pós-graduação da Faal.')}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-block rounded-full bg-zap px-7 py-4 font-semibold text-white transition hover:bg-navy"
        >
          <MessageCircle className="mr-2 inline h-5 w-5" />
          Falar com a secretaria
        </a>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <h2 className="font-display text-4xl font-bold text-navy">Como se matricular</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.n} className="rounded-3xl border-2 border-navy p-8">
              <span className="font-display text-5xl text-royal">{step.n}</span>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-navy/70">{step.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
