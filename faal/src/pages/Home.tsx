import { ArrowRight, GraduationCap, Lightbulb, MapPin, Palette } from 'lucide-react'
import { href } from '../lib/router'
import { COURSES, METHOD, STATS } from '../data/content'
import { CtaBanner, Eyebrow } from '../components/Layout'

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-sun/50 px-4 py-2 text-xs font-semibold text-ink">
            <MapPin className="h-3.5 w-3.5" />
            Limeira · SP
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] md:text-7xl">
            Aprender <em className="not-italic text-coral">fazendo</em> muda tudo.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink/70">
            Graduação presencial em Gestão, Negócios, Design e Artes — com teoria na sala e
            prática desde o primeiro semestre.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={href('vestibular')}
              className="rounded-full bg-coral px-7 py-4 font-semibold text-white transition hover:bg-ink"
            >
              Quero fazer o vestibular
              <ArrowRight className="ml-2 inline h-4 w-4" />
            </a>
            <a
              href={href('graduacao')}
              className="rounded-full border-2 border-ink px-7 py-4 font-semibold transition hover:bg-ink hover:text-white"
            >
              Conhecer os cursos
            </a>
          </div>
        </div>
        <div className="animate-fade-up-late relative h-[420px] md:h-[500px]">
          <div className="absolute inset-0 rotate-2 rounded-[3rem] bg-gradient-to-br from-ink via-ink-2 to-coral" />
          <div className="absolute inset-0 flex -rotate-2 flex-col justify-between overflow-hidden rounded-[3rem] bg-ink/95 p-8 text-white">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-coral/80" />
            <div className="absolute bottom-10 right-24 h-28 w-28 rounded-full bg-sun" />
            <Palette className="relative h-10 w-10" />
            <div className="relative">
              <p className="font-display text-4xl leading-tight">
                Administração
                <br />+ Artes
              </p>
              <p className="mt-3 max-w-xs text-sm text-white/70">
                Uma faculdade pensada por professores vindos de IES públicas e privadas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-12 text-center md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-5xl text-sun">{stat.value}</p>
              <p className="mt-1 text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Eyebrow>Nossa metodologia</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
            Teoria e prática, lado a lado.
          </h2>
          <p className="mt-5 text-ink/70">
            Concluímos que a aprendizagem é facilitada, para diferentes perfis de alunos,
            quando a teoria é levada à prática durante as aulas.
          </p>
          <a href={href('a-faculdade')} className="mt-6 inline-block font-semibold text-coral">
            Conheça a Faal <ArrowRight className="ml-1 inline h-4 w-4" />
          </a>
        </div>
        <div className="grid gap-5 sm:grid-cols-3 lg:col-span-3">
          {METHOD.map((item, i) => {
            const Icon = item.icon
            const styles = ['bg-coral/15 text-coral', 'bg-sun/50 text-ink', 'bg-ink text-white']
            return (
              <div
                key={item.title}
                className={`rounded-3xl bg-white p-6 shadow-sm ${i === 1 ? 'sm:-translate-y-4' : ''}`}
              >
                <div className={`grid h-12 w-12 place-items-center rounded-2xl ${styles[i]}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-ink/70">{item.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Graduação presencial</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
                Escolha o seu caminho.
              </h2>
            </div>
            <a href={href('graduacao')} className="border-b-2 border-coral font-semibold">
              Ver todos os cursos
            </a>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COURSES.map((course) => {
              const Icon = course.icon
              return (
                <a
                  key={course.name}
                  href={href('graduacao')}
                  className="group rounded-3xl bg-cream p-6 transition hover:bg-ink hover:text-white"
                >
                  <Icon className="h-8 w-8 text-coral" />
                  <h3 className="mt-10 font-display text-xl font-bold">{course.name}</h3>
                  <p className="mt-1 text-sm opacity-70">{course.area}</p>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-24 md:grid-cols-2">
        <a href={href('pos-graduacao')} className="block rounded-3xl bg-sun p-10">
          <GraduationCap className="h-9 w-9" />
          <h3 className="mt-8 font-display text-3xl font-bold">Pós-Graduação</h3>
          <p className="mt-3 text-ink/70">Especialize-se e avance na carreira.</p>
        </a>
        <a href={href('extensao')} className="block rounded-3xl bg-ink p-10 text-white">
          <Lightbulb className="h-9 w-9 text-sun" />
          <h3 className="mt-8 font-display text-3xl font-bold">Cursos de Extensão</h3>
          <p className="mt-3 text-white/70">Capacitações rápidas para aprender algo novo.</p>
        </a>
      </section>

      <CtaBanner
        title="Vestibular FAAL 2027"
        description="Inscrições abertas. Garanta sua vaga na graduação presencial."
        actionLabel="Inscreva-se agora"
        actionHref={href('vestibular')}
      />
    </>
  )
}
