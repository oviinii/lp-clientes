import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Hammer,
  Lightbulb,
  MapPin,
} from 'lucide-react'
import { href } from '../lib/router'
import {
  BANNER_PRINCIPAL,
  SLIDER2_BG,
  SLIDER2_PESSOAS,
  STATS,
} from '../data/content'
import { EXTENSION_COURSES, GRAD_COURSES, POST_COURSES } from '../data/courses'
import { CtaBanner, Eyebrow } from '../components/Layout'

function HeroSlider() {
  const [slide, setSlide] = useState(0)
  useEffect(() => {
    const t = window.setInterval(() => setSlide((s) => (s + 1) % 2), 6000)
    return () => window.clearInterval(t)
  }, [])
  return (
    <section className="relative overflow-hidden bg-navy" aria-label="Destaques da Faal">
      <div className="relative aspect-[3/4] w-full sm:aspect-[16/10] lg:aspect-[21/8]">
        {/* Slide 1 — banner principal com texto em HTML sobreposto (como no site antigo) */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${slide === 0 ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          aria-hidden={slide !== 0}
        >
          <img
            src={BANNER_PRINCIPAL}
            alt="Alunos da Faal — banner principal"
            className="h-full w-full object-cover object-[10%_center] sm:object-center"
          />
          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-navy/85 via-navy/45 to-transparent sm:hidden" />
          <div className="absolute inset-x-0 bottom-10 px-5 text-center sm:inset-x-auto sm:bottom-auto sm:right-[5%] sm:top-1/2 sm:w-[52%] sm:-translate-y-1/2 sm:px-0 lg:w-[46%]">
            <p className="text-[1.65rem] font-black uppercase leading-[0.98] tracking-tight text-sun [text-shadow:0_3px_14px_rgba(0,0,0,0.45)] sm:text-[clamp(2.5rem,7vw,6.75rem)]">
              Vestibular
            </p>
            <p className="text-[1.65rem] font-black uppercase leading-[0.98] tracking-tight [text-shadow:0_3px_14px_rgba(0,0,0,0.45)] sm:text-[clamp(2.5rem,7vw,6.75rem)]">
              <span className="text-white">Faal</span> <span className="text-sun">2027</span>
            </p>
            <a
              href={href('vestibular')}
              className="mt-2 inline-block bg-sun px-5 py-1.5 text-sm font-black uppercase text-navy shadow-lg transition hover:bg-white sm:mt-4 sm:px-10 sm:py-2.5 sm:text-2xl lg:text-3xl"
            >
              Inscreva-se!
            </a>
            <div className="mx-auto mt-2 w-fit text-left sm:mt-6">
              <div className="relative inline-block rounded-2xl bg-white px-4 py-1.5 shadow-lg sm:px-7 sm:py-3">
                <span className="absolute -left-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-md bg-sun text-base font-black text-navy sm:-left-4 sm:h-9 sm:w-9 sm:text-2xl">
                  +
                </span>
                <span className="block text-base font-extrabold leading-[1.05] text-navy sm:text-3xl lg:text-4xl">
                  Graduação
                  <br />
                  Presencial
                </span>
              </div>
              <p className="mt-1.5 text-[13px] leading-snug text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.6)] sm:mt-3 sm:text-xl lg:text-2xl">
                Aqui você <strong className="font-extrabold">pratica</strong>,
                <br />
                aqui você <strong className="font-extrabold">aprende</strong>.
              </p>
            </div>
          </div>
        </div>
        {/* Slide 2 — BG + pessoas, texto em HTML a partir da metade da largura */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${slide === 1 ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          aria-hidden={slide !== 1}
        >
          <img
            src={SLIDER2_BG}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            src={SLIDER2_PESSOAS}
            alt="Alunos da Faal"
            className="absolute bottom-0 left-1/2 h-[58%] w-auto -translate-x-1/2 object-contain object-bottom sm:left-[26%] sm:h-[52%] sm:translate-x-0 lg:left-[27%] lg:h-[54%]"
          />
          <div className="absolute inset-x-0 top-6 px-5 text-center sm:inset-x-auto sm:left-[52%] sm:top-[15%] sm:px-0 sm:text-left">
            <p className="text-[clamp(2rem,5.5vw,4rem)] font-black uppercase leading-[1.02] tracking-tight text-white [text-shadow:0_3px_14px_rgba(0,0,0,0.5)]">
              Vestibular
            </p>
            <p className="text-[clamp(2rem,5.5vw,4rem)] font-black uppercase leading-[1.02] tracking-tight text-sun [text-shadow:0_3px_14px_rgba(0,0,0,0.5)]">
              2027
            </p>
            <a
              href={href('vestibular')}
              className="mt-4 inline-block rounded bg-sun px-6 py-3 text-base font-black uppercase text-navy shadow-lg transition hover:bg-white sm:mt-8 sm:px-8 sm:text-lg lg:text-xl"
            >
              Inscreva-se aqui
            </a>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Slide anterior"
        onClick={() => setSlide((s) => (s + 1) % 2)}
        className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-navy/50 text-white transition hover:bg-royal"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label="Próximo slide"
        onClick={() => setSlide((s) => (s === 0 ? 1 : 0))}
        className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-navy/50 text-white transition hover:bg-royal"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {[0, 1].map((i) => (
          <button
            key={i}
            type="button"
            aria-label={`Ir para o slide ${i + 1}`}
            aria-current={slide === i}
            onClick={() => setSlide(i)}
            className={`h-3 w-3 rounded-full transition ${slide === i ? 'bg-sun' : 'bg-white/60 hover:bg-white'}`}
          />
        ))}
      </div>
    </section>
  )
}

const METHOD_CARDS = [
  {
    title: 'Aprenda',
    description: 'Base teórica sólida com professores experientes.',
    icon: BookOpen,
    tone: 'bg-royal/10 text-royal',
  },
  {
    title: 'Faça',
    description: 'Projetos, oficinas e casos reais em aula.',
    icon: Hammer,
    tone: 'bg-sun/40 text-navy',
  },
  {
    title: 'Atue',
    description: 'Preparo real para o mercado de trabalho.',
    icon: Briefcase,
    tone: 'bg-navy text-white',
  },
]

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-10 text-center md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-4xl text-sun md:text-5xl">{stat.value}</p>
              <p className="mt-1 text-sm text-white/75">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-5">
        <div>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-sun/40 px-4 py-2 text-xs font-semibold text-navy lg:col-span-2">
            <MapPin className="h-3.5 w-3.5" /> Limeira · SP
          </span>
          <Eyebrow>Nossa metodologia</Eyebrow>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-navy md:text-5xl">
            Aprender <em className="not-italic text-royal">fazendo</em> muda tudo.
          </h1>
        </div>
        <div className="grid gap-5 sm:grid-cols-3 lg:col-span-3">
          {METHOD_CARDS.map((item, i) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className={`rounded-3xl bg-mist p-6 ${i === 1 ? 'sm:-translate-y-3' : ''}`}
              >
                <div className={`grid h-12 w-12 place-items-center rounded-2xl ${item.tone}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-navy/70">{item.description}</p>
              </div>
            )
          })}
        </div>
        <p className="-mt-6 max-w-3xl text-lg text-navy/70 lg:col-span-5">
          Graduação presencial em Gestão, Negócios, Design e Artes — com teoria na sala e
          prática desde o primeiro semestre.{' '}
          <a href={href('vestibular')} className="font-semibold text-royal hover:text-navy">
            Quero fazer o vestibular <ArrowRight className="inline h-4 w-4" />
          </a>
        </p>
      </section>

      <section className="bg-mist py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Graduação presencial</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-bold text-navy md:text-5xl">
                Escolha o seu caminho.
              </h2>
            </div>
            <a href={href('graduacao')} className="border-b-2 border-sun font-semibold text-navy">
              Ver todos os cursos
            </a>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GRAD_COURSES.map((course) => (
              <a
                key={course.slug}
                href={href(`cursos/${course.slug}`)}
                className="group overflow-hidden rounded-3xl bg-white shadow-sm transition hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-[center_18%] transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-royal px-3 py-1 text-xs font-semibold text-white">
                    {course.area}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold text-navy">{course.name}</h3>
                  <p className="mt-1 text-sm text-navy/65">
                    {course.duration} · {course.type}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <Eyebrow>Pós-Graduação</Eyebrow>
        <h2 className="mt-3 font-display text-4xl font-bold text-navy">
          Especialize-se e avance na carreira.
        </h2>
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
                  className="h-full w-full object-cover object-[center_18%] transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-navy">{course.name}</h3>
                <p className="mt-1 text-sm text-royal">
                  Saiba mais <ArrowRight className="inline h-4 w-4" />
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <a
            href={href('extensao')}
            className="flex items-center justify-between rounded-3xl bg-sun p-8 text-navy"
          >
            <div>
              <GraduationCap className="h-9 w-9" />
              <h3 className="mt-4 font-display text-2xl font-bold">Cursos de Extensão</h3>
              <p className="mt-2 text-navy/70">
                Capacitações rápidas para aprender algo novo — conheça os {EXTENSION_COURSES.length} cursos.
              </p>
            </div>
            <ArrowRight className="h-8 w-8 shrink-0" />
          </a>
          <a
            href={href('a-faculdade')}
            className="flex items-center justify-between rounded-3xl bg-navy p-8 text-white"
          >
            <div>
              <Lightbulb className="h-9 w-9 text-sun" />
              <h3 className="mt-4 font-display text-2xl font-bold">Conheça a Faal</h3>
              <p className="mt-2 text-white/75">
                Uma faculdade feita por quem ensina, em Limeira desde 2001.
              </p>
            </div>
            <ArrowRight className="h-8 w-8 shrink-0" />
          </a>
        </div>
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
