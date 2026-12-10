import { ArrowRight, Award, CheckCircle2, ChevronRight, FileText, User } from 'lucide-react'
import { href } from '../lib/router'
import {
  EXTENSION_COURSES,
  GRAD_COURSES,
  POST_COURSES,
  type ExtensionCourse,
  type GradCourse,
  type PostCourse,
} from '../data/courses'
import { Eyebrow } from '../components/Layout'
import {
  GradeCurricular,
  InfoRow,
  InterestForm,
  TextSections,
  YoutubeVideo,
} from '../components/Course'

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function Breadcrumb({ items }: { items: { label: string; path?: string }[] }) {
  return (
    <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-navy/60">
      {items.map((item, i) => (
        <span key={item.label} className="flex items-center gap-1">
          {i > 0 && <ChevronRight className="h-4 w-4" />}
          {item.path ? (
            <a href={href(item.path)} className="text-royal hover:text-navy">
              {item.label}
            </a>
          ) : (
            <span className="font-semibold text-navy">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}

export function GradDetail({ course }: { course: GradCourse }) {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pt-10">
        <Breadcrumb items={[{ label: 'Graduação', path: 'graduacao' }, { label: course.name }]} />
        <div className="mt-6 grid items-start gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Eyebrow>Graduação · {course.area}</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-bold text-navy md:text-6xl">
              {course.name}
            </h1>
            <div className="mt-6 overflow-hidden rounded-[2rem]">
              <img
                src={course.image}
                alt={course.name}
                className="aspect-[16/10] w-full object-cover object-[center_15%]"
              />
            </div>
          </div>
          <aside className="rounded-[2rem] bg-navy p-8 text-white lg:col-span-2">
            <InfoRow label="Período">{course.period}</InfoRow>
            <InfoRow label="Duração">{course.duration}</InfoRow>
            <InfoRow label="Tipo">{course.type}</InfoRow>
            <InfoRow label="Ato legal">{course.legalAct}</InfoRow>
            {course.notice && (
              <p className="mt-4 rounded-xl bg-sun/20 p-4 text-xs leading-relaxed text-sun">
                {course.notice}
              </p>
            )}
            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => scrollToId('interesse')}
                className="w-full rounded-full bg-sky py-4 font-semibold text-white transition hover:bg-royal"
              >
                Tenho interesse
              </button>
              <button
                type="button"
                onClick={() => scrollToId('grade')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-sun py-4 font-bold text-navy transition hover:bg-white"
              >
                <FileText className="h-5 w-5" />
                Grade Curricular
              </button>
            </div>
          </aside>
        </div>
      </section>

      <YoutubeVideo id={course.youtubeId} title={`Vídeo — Graduação em ${course.name}`} />

      <TextSections sections={course.sections} />

      <GradeCurricular title={course.gradeTitle} grade={course.grade} />

      <section className="mx-auto grid max-w-7xl items-start gap-10 px-5 py-20 lg:grid-cols-2">
        <div>
          <Eyebrow>Graduação presencial</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy md:text-4xl">
            Quer cursar {course.name} na Faal?
          </h2>
          <p className="mt-4 text-navy/70">
            Preencha o formulário e nossa equipe de matrículas retorna pelo WhatsApp com as
            próximas turmas e condições.
          </p>
        </div>
        <InterestForm
          courseName={course.name}
          options={GRAD_COURSES.map((c) => c.name)}
          buttonLabel="Tenho interesse"
        />
      </section>
    </>
  )
}

export function PostDetail({ course }: { course: PostCourse }) {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pt-10">
        <Breadcrumb
          items={[{ label: 'Pós-Graduação', path: 'pos-graduacao' }, { label: course.name }]}
        />
        <div className="mt-6 grid items-start gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Eyebrow>Pós-Graduação</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-bold text-navy md:text-6xl">
              {course.name}
            </h1>
            {course.subtitle && (
              <p className="mt-4 text-lg text-royal">{course.subtitle}</p>
            )}
            <div className="mt-6 overflow-hidden rounded-[2rem]">
              <img
                src={course.image}
                alt={course.name}
                className="aspect-[16/10] w-full object-cover object-[center_15%]"
              />
            </div>
          </div>
          <aside className="rounded-[2rem] bg-navy p-8 text-white lg:col-span-2">
            <InfoRow label="Nível">Pós-Graduação</InfoRow>
            {course.subtitle && <InfoRow label="Modalidade / título">{course.subtitle}</InfoRow>}
            <InfoRow label="Local">Limeira · SP</InfoRow>
            <button
              type="button"
              onClick={() => scrollToId('interesse')}
              className="mt-6 w-full rounded-full bg-sky py-4 font-semibold text-white transition hover:bg-royal"
            >
              Tenho interesse
            </button>
          </aside>
        </div>
      </section>

      <div className="pt-10">
        <TextSections sections={course.sections} />
      </div>

      <section className="mx-auto grid max-w-7xl items-start gap-10 px-5 py-20 lg:grid-cols-2">
        <div>
          <Eyebrow>Pós-Graduação</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy md:text-4xl">
            Quer fazer {course.name} na Faal?
          </h2>
          <p className="mt-4 text-navy/70">
            Preencha o formulário e a secretaria retorna com turmas abertas e condições.
          </p>
        </div>
        <InterestForm
          courseName={course.name}
          options={POST_COURSES.map((c) => c.name)}
          buttonLabel="Tenho interesse"
        />
      </section>
    </>
  )
}

export function ExtensionDetail({ course }: { course: ExtensionCourse }) {
  const certificateShort =
    course.certificate?.replace(/^Certificado ao final do curso,?\s*/i, '') ??
    'conforme os critérios de participação e conclusão'
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pt-10">
        <Breadcrumb items={[{ label: 'Extensão', path: 'extensao' }, { label: course.name }]} />
        <div className="mt-6 grid items-start gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-[2rem] shadow-lg">
              <img
                src={course.image}
                alt={`Flyer — ${course.name}`}
                className="aspect-[9/16] w-full object-cover object-top"
              />
            </div>
          </div>
          <div className="lg:col-span-3">
            <Eyebrow>Curso de Extensão</Eyebrow>
            <h1 className="mt-3 font-display text-4xl font-bold text-navy md:text-5xl">
              {course.name}
            </h1>
            {course.slogan && (
              <p className="mt-4 inline-block rounded-full bg-sun px-5 py-2 font-bold text-navy">
                {course.slogan}
              </p>
            )}
            <div className="mt-6 space-y-4 leading-relaxed text-navy/80">
              {course.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <aside className="mt-8 rounded-[2rem] bg-navy p-8 text-white">
              <InfoRow label="Professor(a)">{course.teacher}</InfoRow>
              {course.duration && <InfoRow label="Duração">{course.duration}</InfoRow>}
              <InfoRow label="Certificado">
                Certificado ao final do curso, {certificateShort}
              </InfoRow>
              {course.investment && <InfoRow label="Investimento">{course.investment}</InfoRow>}
              <InfoRow label="Local">Faal · Limeira · SP</InfoRow>
            </aside>

            <div className="mt-8 rounded-3xl bg-mist p-8">
              <h2 className="flex items-center gap-3 font-display text-2xl font-bold text-navy">
                <User className="h-6 w-6 text-royal" />
                {course.teacher}
              </h2>
              <p className="mt-3 text-navy/75">{course.teacherBio}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="mx-auto max-w-5xl px-5">
          <Eyebrow>Para quem é este curso?</Eyebrow>
          {course.audience.length > 3 ? (
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {course.audience.map((item) => (
                <li key={item} className="flex gap-3 text-navy/80">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-royal" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-5 space-y-4 leading-relaxed text-navy/80">
              {course.audience.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}
          <p className="mt-6 flex items-center gap-2 font-semibold text-navy">
            <Award className="h-5 w-5 text-royal" />
            Certificado ao final do curso, conforme os critérios de participação e conclusão.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <Eyebrow>Conteúdo programático</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy md:text-4xl">
          Encontros do curso
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {course.sessions.map((session) => (
            <article
              key={`${session.title}-${session.date}`}
              className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 bg-royal px-6 py-4 text-white">
                <h3 className="font-display text-lg font-bold">{session.title}</h3>
                {session.date && (
                  <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold text-navy">
                    {session.date}
                  </span>
                )}
              </div>
              {session.items.length > 0 && (
                <ul className="space-y-2 px-6 py-5 text-sm leading-relaxed text-navy/80">
                  {session.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sun ring-1 ring-navy/30" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
        <button
          type="button"
          onClick={() => scrollToId('interesse')}
          className="mt-10 rounded-full bg-zap px-8 py-4 font-semibold text-white transition hover:bg-navy"
        >
          Inscreva-se <ArrowRight className="ml-2 inline h-5 w-5" />
        </button>
      </section>

      <section className="mx-auto grid max-w-7xl items-start gap-10 px-5 pb-24 lg:grid-cols-2">
        <div>
          <Eyebrow>Inscrição</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy md:text-4xl">
            Quero me inscrever em {course.name}
          </h2>
          <p className="mt-4 text-navy/70">
            Preencha o formulário de interesse e nossa equipe retorna pelo WhatsApp com datas
            e condições da próxima turma.
          </p>
        </div>
        <InterestForm
          courseName={course.name}
          options={EXTENSION_COURSES.map((c) => c.name)}
          buttonLabel="Inscreva-se"
        />
      </section>
    </>
  )
}
