import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { href } from '../lib/router'
import { BANNER_PRINCIPAL } from '../data/content'
import { GRAD_COURSES, type GradCourse } from '../data/courses'
import { CtaBanner } from '../components/Layout'

type Filter = 'Todos' | GradCourse['area']
const FILTERS: Filter[] = ['Todos', 'Gestão & Negócios', 'Design & Artes']

function CourseCard({ course }: { course: GradCourse }) {
  return (
    <a
      href={href(`cursos/${course.slug}`)}
      className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-navy/10 transition hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={course.image}
          alt={course.name}
          loading="lazy"
          className="h-full w-full object-cover object-[center_16%] transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-royal px-3 py-1 text-xs font-semibold text-white">
          {course.area}
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-display text-2xl font-bold text-navy">{course.name}</h3>
        <p className="mt-2 text-sm text-navy/65">
          {course.period} · {course.duration} · {course.type}
        </p>
        <p className="mt-4 font-semibold text-royal group-hover:text-navy">
          Saiba mais <ArrowRight className="inline h-4 w-4" />
        </p>
      </div>
    </a>
  )
}

export default function Graduation() {
  const [filter, setFilter] = useState<Filter>('Todos')
  const areas: GradCourse['area'][] = ['Gestão & Negócios', 'Design & Artes']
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
            Cursos de Graduação
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold text-white md:text-6xl">
            Oito cursos. Uma forma de aprender.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12">
        <p className="max-w-2xl text-lg text-navy/70">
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
                filter === f ? 'bg-navy text-white' : 'bg-mist hover:bg-sun/60'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {areas
        .filter((area) => filter === 'Todos' || filter === area)
        .map((area) => (
          <section key={area} className="mx-auto max-w-7xl px-5 pb-14">
            <h2 className="flex items-center gap-3 font-display text-3xl font-bold text-navy">
              <span className="h-3 w-3 rounded-full bg-sun ring-2 ring-navy/20" />
              {area}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {GRAD_COURSES.filter((c) => c.area === area).map((course) => (
                <CourseCard key={course.slug} course={course} />
              ))}
            </div>
          </section>
        ))}

      <div className="pt-6">
        <CtaBanner
          title="Encontrou o seu curso?"
          actionLabel="Fazer vestibular"
          actionHref={href('vestibular')}
        />
      </div>
    </>
  )
}
