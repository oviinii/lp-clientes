import { useState, type FormEvent } from 'react'
import { CircleCheck, Plus, Quote } from 'lucide-react'
import { BANNER_VESTIBULAR_URL, DEPOIMENTOS, FAQ, VESTIBULAR_STEPS, whatsappLink } from '../data/content'
import { GRAD_COURSES } from '../data/courses'

const inputClass =
  'mt-1 w-full rounded-xl border border-navy/20 bg-white px-4 py-3 focus:border-sky'

export default function Vestibular() {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const message =
      `Olá! Quero me inscrever no Vestibular FAAL 2027.\n\n` +
      `Nome: ${String(data.get('nome') ?? '')}\n` +
      `E-mail: ${String(data.get('email') ?? '')}\n` +
      `Telefone: ${String(data.get('telefone') ?? '')}\n` +
      `Curso de interesse: ${String(data.get('curso') ?? '')}`
    setSent(true)
    window.open(whatsappLink(message), '_blank')
  }

  return (
    <>
      <section>
        <img
          src={BANNER_VESTIBULAR_URL}
          alt="Vestibular FAAL 2027 — Graduação presencial. Aqui você pratica, aqui você aprende."
          className="aspect-[16/9] w-full object-cover object-[center_30%] sm:aspect-[21/8]"
        />
      </section>

      <section className="mx-auto grid max-w-7xl items-start gap-12 px-5 py-16 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-sun px-4 py-2 text-xs font-bold text-navy">
            <span className="h-2 w-2 rounded-full bg-navy" />
            Inscrições abertas
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.03] text-navy md:text-6xl">
            Vestibular FAAL 2027
          </h1>
          <p className="mt-4 inline-block rounded-xl bg-royal px-4 py-3 text-sm font-bold text-white">
            Cursos de graduação com bolsas de até 100% para todo o curso *Consulte condições
          </p>
          <p className="mt-5 max-w-lg text-lg text-navy/70">
            Graduação presencial focada na prática e verdadeiramente voltada para o mercado
            de trabalho. O seu lugar é aqui.
          </p>
          <ul className="mt-8 space-y-3 font-medium">
            <li>
              <CircleCheck className="mr-3 inline h-5 w-5 text-royal" />8 cursos em Gestão,
              Negócios, Design e Artes
            </li>
            <li>
              <CircleCheck className="mr-3 inline h-5 w-5 text-royal" />
              Metodologia “aprender fazendo”
            </li>
            <li>
              <CircleCheck className="mr-3 inline h-5 w-5 text-royal" />
              Atendimento de matrículas pelo WhatsApp
            </li>
          </ul>
        </div>

        <form
          id="inscricao"
          onSubmit={onSubmit}
          className="animate-fade-up-late space-y-4 rounded-[2rem] border border-navy/10 bg-white p-8 shadow-xl"
        >
          <h2 className="font-display text-3xl font-bold text-navy">Faça sua inscrição</h2>
          <label className="block text-sm font-medium">
            Nome completo
            <input name="nome" required type="text" placeholder="Seu nome" className={inputClass} />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              E-mail
              <input name="email" required type="email" placeholder="voce@email.com" className={inputClass} />
            </label>
            <label className="block text-sm font-medium">
              Telefone
              <input name="telefone" required type="tel" placeholder="(19) 90000-0000" className={inputClass} />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Curso de interesse
            <select name="curso" className={inputClass}>
              {GRAD_COURSES.map((c) => (
                <option key={c.slug}>{c.name}</option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-sky py-4 font-semibold text-white transition hover:bg-royal"
          >
            Quero me inscrever
          </button>
          {sent && (
            <p role="status" className="rounded-xl bg-sun/30 p-4 text-center text-sm font-medium text-navy">
              Abrimos o WhatsApp com a sua inscrição pronta — é só enviar por lá. Se a janela
              não abriu, fale com a gente pelo (19) 97422-8124.
            </p>
          )}
        </form>
      </section>

      <section className="bg-navy py-20 text-white">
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

      <section className="bg-mist py-20">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="font-display text-3xl font-bold text-navy md:text-4xl">
            Veja o que nossos alunos estão falando
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {DEPOIMENTOS.map((d) => (
              <figure key={d.name} className="rounded-3xl bg-white p-8">
                <Quote className="h-8 w-8 text-sun" />
                <blockquote className="mt-4 leading-relaxed text-navy/85">{d.text}</blockquote>
                <figcaption className="mt-4 font-display text-lg font-bold text-royal">
                  {d.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20">
        <h2 className="font-display text-4xl font-bold text-navy">Dúvidas frequentes</h2>
        <div className="mt-8 space-y-3">
          {FAQ.map((item, i) => (
            <details key={item.question} open={i === 0} className="group rounded-2xl bg-mist p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                {item.question}
                <Plus className="h-5 w-5 text-royal transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-sm text-navy/70">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
