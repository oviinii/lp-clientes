import { GraduationCap, MessageCircle, Plus } from 'lucide-react'
import { POST_AREAS, whatsappLink } from '../data/content'
import { Eyebrow } from '../components/Layout'

const STEPS = [
  { n: '1', title: 'Escolha a área', description: 'Veja as turmas disponíveis.' },
  { n: '2', title: 'Envie seus documentos', description: 'Pelo WhatsApp ou presencialmente.' },
  { n: '3', title: 'Comece a estudar', description: 'Matrícula confirmada, é só começar.' },
]

export default function PostGrad() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-16 lg:grid-cols-5">
        <div className="animate-fade-up lg:col-span-3">
          <Eyebrow>Pós-Graduação</Eyebrow>
          <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] md:text-7xl">
            Dê o próximo passo na sua carreira.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink/70">
            Especializações para quem já está no mercado e quer ir além, com o mesmo olhar
            prático da graduação.
          </p>
          <a
            href={whatsappLink('Olá! Quero informações sobre a pós-graduação da Faal.')}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block rounded-full bg-coral px-7 py-4 font-semibold text-white transition hover:bg-ink"
          >
            Falar com a secretaria
            <MessageCircle className="ml-2 inline h-5 w-5" />
          </a>
        </div>
        <div className="grid h-72 place-items-center rounded-[2.5rem] bg-gradient-to-br from-sun to-coral lg:col-span-2">
          <GraduationCap className="h-24 w-24 text-ink" />
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="font-display text-4xl font-bold">Áreas de especialização</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {POST_AREAS.map((area) => {
              const Icon = area.icon
              return (
                <div key={area.title} className="rounded-3xl bg-cream p-8">
                  <Icon className="h-8 w-8 text-coral" />
                  <h3 className="mt-6 font-display text-2xl font-bold">{area.title}</h3>
                  <p className="mt-2 text-sm text-ink/70">{area.description}</p>
                </div>
              )
            })}
            <div className="rounded-3xl bg-ink p-8 text-white">
              <Plus className="h-8 w-8 text-sun" />
              <h3 className="mt-6 font-display text-2xl font-bold">E muito mais</h3>
              <p className="mt-2 text-sm text-white/70">
                Consulte a secretaria sobre as turmas abertas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <h2 className="font-display text-4xl font-bold">Como se matricular</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.n} className="rounded-3xl border-2 border-ink p-8">
              <span className="font-display text-5xl text-coral">{step.n}</span>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-ink/70">{step.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
