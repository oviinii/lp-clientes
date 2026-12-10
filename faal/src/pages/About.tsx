import { Landmark, Quote } from 'lucide-react'
import { href } from '../lib/router'
import { VALUES } from '../data/content'
import { CtaBanner, Eyebrow } from '../components/Layout'

export default function About() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-16">
        <div className="animate-fade-up">
          <Eyebrow>A Faculdade</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold leading-[1.05] md:text-7xl">
            Uma faculdade feita por quem <em className="not-italic text-coral">ensina</em>.
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 lg:grid-cols-2">
        <div className="relative h-80 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-ink to-coral lg:h-auto">
          <div className="absolute -bottom-10 -left-10 h-56 w-56 rounded-full bg-sun" />
          <Landmark className="absolute right-8 top-8 h-16 w-16 text-white/80" />
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ink/80">
          <p>
            A Faal – Faculdade de Administração e Artes de Limeira foi idealizada por
            professores universitários oriundos de IES públicas e privadas, com a motivação
            de criar uma instituição com base pedagógica capaz de permitir formação de
            qualidade em todos os cursos implantados.
          </p>
          <p>
            Avaliaram-se inúmeras metodologias, considerando a quantidade e a diversidade
            de cursos. Concluiu-se que a aprendizagem seria facilitada, para os diferentes
            perfis de alunos, se durante as aulas a teoria fosse levada à prática.
          </p>
        </div>
      </section>

      <section className="bg-ink py-24 text-white">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <Quote className="mx-auto h-8 w-8 text-sun" />
          <p className="mt-6 font-display text-3xl leading-tight md:text-5xl">
            Elegeu-se a metodologia <span className="text-sun">“aprender fazendo”</span>: ao
            lado do cabedal teórico, o aluno põe em prática, faz uso da teoria.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <h2 className="font-display text-4xl font-bold">O que nos guia</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {VALUES.map((value) => {
            const Icon = value.icon
            return (
              <div key={value.title} className="rounded-3xl bg-white p-8">
                <Icon className="h-8 w-8 text-coral" />
                <h3 className="mt-6 font-display text-2xl font-bold">{value.title}</h3>
                <p className="mt-2 text-ink/70">{value.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      <CtaBanner
        title="Venha conhecer a Faal de perto."
        actionLabel="Fale conosco"
        actionHref={href('contato')}
        tone="sun"
      />
    </>
  )
}
