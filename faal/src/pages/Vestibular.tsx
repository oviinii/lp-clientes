import { useState, type FormEvent } from 'react'
import { CircleCheck, Plus } from 'lucide-react'
import { COURSES, FAQ, VESTIBULAR_STEPS, whatsappLink } from '../data/content'

const inputClass =
  'mt-1 w-full rounded-xl border border-ink/20 bg-white px-4 py-3 focus:border-coral'

export default function Vestibular() {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const nome = String(data.get('nome') ?? '')
    const email = String(data.get('email') ?? '')
    const telefone = String(data.get('telefone') ?? '')
    const curso = String(data.get('curso') ?? '')
    const message =
      `Olá! Quero me inscrever no Vestibular FAAL 2027.\n\n` +
      `Nome: ${nome}\nE-mail: ${email}\nTelefone: ${telefone}\nCurso de interesse: ${curso}`
    setSent(true)
    window.open(whatsappLink(message), '_blank')
  }

  return (
    <>
      <section className="mx-auto grid max-w-7xl items-start gap-12 px-5 pb-20 pt-14 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-coral px-4 py-2 text-xs font-semibold text-white">
            <span className="h-2 w-2 rounded-full bg-white" />
            Inscrições abertas
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.03] md:text-7xl">
            Vestibular FAAL 2027
          </h1>
          <p className="mt-5 max-w-lg text-lg text-ink/70">
            Graduação presencial focada na prática e verdadeiramente voltada para o mercado
            de trabalho. O seu lugar é aqui.
          </p>
          <ul className="mt-8 space-y-3 font-medium">
            <li>
              <CircleCheck className="mr-3 inline h-5 w-5 text-coral" />
              8 cursos em Gestão, Negócios, Design e Artes
            </li>
            <li>
              <CircleCheck className="mr-3 inline h-5 w-5 text-coral" />
              Metodologia “aprender fazendo”
            </li>
            <li>
              <CircleCheck className="mr-3 inline h-5 w-5 text-coral" />
              Atendimento de matrículas pelo WhatsApp
            </li>
          </ul>
        </div>

        <form
          id="inscricao"
          onSubmit={onSubmit}
          className="animate-fade-up-late space-y-4 rounded-[2rem] bg-white p-8 shadow-xl"
        >
          <h2 className="font-display text-3xl font-bold">Faça sua inscrição</h2>
          <label className="block text-sm font-medium">
            Nome completo
            <input name="nome" required type="text" placeholder="Seu nome" className={inputClass} />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              E-mail
              <input
                name="email"
                required
                type="email"
                placeholder="voce@email.com"
                className={inputClass}
              />
            </label>
            <label className="block text-sm font-medium">
              Telefone
              <input
                name="telefone"
                required
                type="tel"
                placeholder="(19) 90000-0000"
                className={inputClass}
              />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Curso de interesse
            <select name="curso" className={inputClass}>
              {COURSES.map((c) => (
                <option key={c.name}>{c.name}</option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-coral py-4 font-semibold text-white transition hover:bg-ink"
          >
            Quero me inscrever
          </button>
          {sent && (
            <p role="status" className="rounded-xl bg-sun/40 p-4 text-center text-sm font-medium">
              Abrimos o WhatsApp com a sua inscrição pronta — é só enviar por lá. Se a janela
              não abriu, fale com a gente pelo (19) 97422-8124.
            </p>
          )}
        </form>
      </section>

      <section className="bg-ink py-24 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="font-display text-4xl font-bold">Como funciona</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {VESTIBULAR_STEPS.map((step) => (
              <div key={step.number}>
                <span className="font-display text-5xl text-sun">{step.number}</span>
                <h3 className="mt-3 font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-white/70">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24">
        <h2 className="font-display text-4xl font-bold">Dúvidas frequentes</h2>
        <div className="mt-8 space-y-3">
          {FAQ.map((item, i) => (
            <details key={item.question} open={i === 0} className="group rounded-2xl bg-white p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                {item.question}
                <Plus className="h-5 w-5 text-coral transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-sm text-ink/70">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
