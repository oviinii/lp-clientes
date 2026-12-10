import { useState, type FormEvent, type ReactNode } from 'react'
import { CalendarDays, Clock, FileText, Play } from 'lucide-react'
import type { Semester, TextSection } from '../data/courses'
import { whatsappLink } from '../data/content'
import { Eyebrow } from './Layout'

export const inputClass =
  'mt-1 w-full rounded-xl border border-navy/20 bg-white px-4 py-3 focus:border-sky'

export function YoutubeVideo({ id, title }: { id: string; title: string }) {
  return (
    <section className="mx-auto max-w-5xl px-5 py-14">
      <div className="overflow-hidden rounded-[2rem] shadow-lg">
        <div className="relative aspect-video w-full">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube.com/embed/${id}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

export function TextSections({
  sections,
  alternate = true,
}: {
  sections: TextSection[]
  alternate?: boolean
}) {
  return (
    <>
      {sections.map((section, i) => (
        <section
          key={section.title}
          className={alternate && i % 2 === 1 ? 'bg-mist' : 'bg-white'}
        >
          <div className="mx-auto max-w-5xl px-5 py-14">
            <h2 className="font-display text-3xl font-bold text-navy">{section.title}</h2>
            {section.title.toLowerCase().startsWith('objetivos') ? (
              <ul className="mt-5 space-y-3 leading-relaxed text-navy/80">
                {section.paragraphs.map((p, j) => (
                  <li key={j} className="flex gap-3">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-sun ring-1 ring-navy/30" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-5 space-y-4 leading-relaxed text-navy/80">
                {section.paragraphs.map((p, j) => (
                  <p key={j} className="whitespace-pre-line">
                    {p}
                  </p>
                ))}
              </div>
            )}
          </div>
        </section>
      ))}
    </>
  )
}

export function GradeCurricular({
  title,
  grade,
}: {
  title: string
  grade: Semester[]
}) {
  return (
    <section id="grade" className="bg-mist py-20">
      <div className="mx-auto max-w-7xl px-5">
        <Eyebrow>Estrutura do curso</Eyebrow>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold text-navy md:text-4xl">
          {title}
        </h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {grade.map((semester) => (
            <article
              key={semester.title}
              className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-sm"
            >
              <h3 className="bg-royal px-6 py-4 font-display text-lg font-bold text-white">
                {semester.title}
              </h3>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-mist text-left text-royal">
                    <th className="px-6 py-3 font-semibold">Disciplina</th>
                    <th className="w-20 px-4 py-3 text-center font-semibold">CH</th>
                  </tr>
                </thead>
                <tbody>
                  {semester.rows.map((row) => (
                    <tr key={row.name} className="border-t border-navy/5">
                      <td className="px-6 py-3 text-navy/85">{row.name}</td>
                      <td className="px-4 py-3 text-center text-navy/70">{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {semester.total && (
                <p className="bg-sun/30 px-6 py-3 text-sm font-semibold text-navy">
                  {semester.total}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-4 border-b border-white/15 py-3 text-sm last:border-0">
      <span className="font-semibold text-sun">{label}</span>
      <span className="text-right text-white/90">{children}</span>
    </div>
  )
}

export function PlayBadge() {
  return (
    <span className="grid h-12 w-12 place-items-center rounded-full bg-zap text-white">
      <Play className="h-5 w-5 fill-current" />
    </span>
  )
}

export function InterestForm({
  id = 'interesse',
  title = 'Tenho interesse',
  courseName,
  options,
  buttonLabel = 'Quero me inscrever',
}: {
  id?: string
  title?: string
  courseName: string
  options?: string[]
  buttonLabel?: string
}) {
  const [sent, setSent] = useState(false)
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const message =
      `Olá! Tenho interesse no curso ${courseName} da Faal.\n\n` +
      `Nome: ${String(data.get('nome') ?? '')}\n` +
      `E-mail: ${String(data.get('email') ?? '')}\n` +
      `Telefone: ${String(data.get('telefone') ?? '')}\n` +
      `Curso: ${String(data.get('curso') ?? courseName)}`
    setSent(true)
    window.open(whatsappLink(message), '_blank')
  }
  return (
    <form
      id={id}
      onSubmit={onSubmit}
      className="space-y-4 rounded-[2rem] border border-navy/10 bg-white p-8 shadow-xl"
    >
      <h2 className="flex items-center gap-3 font-display text-2xl font-bold text-navy">
        <FileText className="h-6 w-6 text-royal" />
        {title}
      </h2>
      <label className="block text-sm font-medium">
        Nome
        <input name="nome" required type="text" placeholder="Nome" className={inputClass} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          E-mail
          <input name="email" required type="email" placeholder="E-mail" className={inputClass} />
        </label>
        <label className="block text-sm font-medium">
          Telefone
          <input name="telefone" required type="tel" placeholder="Telefone" className={inputClass} />
        </label>
      </div>
      {options && (
        <label className="block text-sm font-medium">
          Curso
          <select name="curso" defaultValue={courseName} className={inputClass}>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      )}
      <button
        type="submit"
        className="w-full rounded-full bg-sky py-4 font-semibold text-white transition hover:bg-royal"
      >
        {buttonLabel}
      </button>
      {sent && (
        <p role="status" className="rounded-xl bg-sun/30 p-4 text-center text-sm font-medium text-navy">
          Abrimos o WhatsApp com o seu interesse pronto — é só enviar por lá.
        </p>
      )}
      <p className="flex items-center gap-2 text-xs text-navy/60">
        <Clock className="h-4 w-4" /> Atendimento de matrículas pelo WhatsApp
        <CalendarDays className="ml-2 h-4 w-4" /> Limeira · SP
      </p>
    </form>
  )
}
