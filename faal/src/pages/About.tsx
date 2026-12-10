import { useState, type FormEvent } from 'react'
import { Eye, Landmark, Medal, Quote, Send, Target } from 'lucide-react'
import { FACHADA_URL, VIDEO_INSTITUCIONAL_ID, whatsappLink } from '../data/content'
import {
  CORPO_DIRIGENTE,
  HISTORIA,
  MISSAO,
  OBJETIVOS,
  OUVIDORA_NOME,
  OUVIDORIA_TEXT,
  REGULAMENTO_OUVIDORIA_URL,
  VALORES,
  VISAO,
} from '../data/institutional'
import { Eyebrow } from '../components/Layout'
import { YoutubeVideo } from '../components/Course'

const inputClass =
  'mt-1 w-full rounded-xl border border-navy/20 bg-white px-4 py-3 focus:border-sky'

function OuvidoriaForm() {
  const [sent, setSent] = useState(false)
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const message =
      `Olá! Enviei uma mensagem para a Ouvidoria da Faal pelo site.\n\n` +
      `Nome: ${String(data.get('nome') ?? '')}\n` +
      `E-mail: ${String(data.get('email') ?? '')}\n` +
      `Telefone: ${String(data.get('telefone') ?? '')}\n` +
      `Mensagem: ${String(data.get('mensagem') ?? '')}`
    setSent(true)
    window.open(whatsappLink(message), '_blank')
  }
  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-[2rem] bg-white p-8 shadow-xl">
      <h3 className="font-display text-2xl font-bold text-navy">Fale com a Ouvidoria</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Nome
          <input name="nome" required type="text" className={inputClass} />
        </label>
        <label className="block text-sm font-medium">
          E-mail
          <input name="email" required type="email" className={inputClass} />
        </label>
      </div>
      <label className="block text-sm font-medium">
        Telefone
        <input name="telefone" required type="tel" className={inputClass} />
      </label>
      <label className="block text-sm font-medium">
        Mensagem
        <textarea name="mensagem" required rows={4} className={inputClass} />
      </label>
      <button
        type="submit"
        className="rounded-full bg-sky px-8 py-4 font-semibold text-white transition hover:bg-royal"
      >
        Enviar <Send className="ml-2 inline h-4 w-4" />
      </button>
      {sent && (
        <p role="status" className="rounded-xl bg-sun/30 p-4 text-sm font-medium text-navy">
          Abrimos o WhatsApp com a sua mensagem pronta — é só enviar por lá.
        </p>
      )}
    </form>
  )
}

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden">
        <img
          src={FACHADA_URL}
          alt="Fachada da Faal em Limeira"
          className="h-72 w-full object-cover object-[center_40%] sm:h-96"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-8 text-white">
          <Eyebrow>A Faculdade</Eyebrow>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold text-white md:text-6xl">
            Uma faculdade feita por quem <span className="text-sun">ensina</span>.
          </h1>
        </div>
      </section>

      <section id="historia" className="mx-auto max-w-5xl px-5 py-16">
        <h2 className="font-display text-3xl font-bold text-navy md:text-4xl">
          Um pouco de história
        </h2>
        <div className="mt-6 space-y-5 leading-relaxed text-navy/80">
          {HISTORIA.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <p className="mt-6 flex items-center gap-3 rounded-2xl bg-mist p-5 font-medium text-navy">
          <Landmark className="h-6 w-6 shrink-0 text-royal" />
          Portaria MEC 1.688, de 01/08/2001 — credenciamento da Instituição e autorização do
          curso de Administração.
        </p>
      </section>

      <YoutubeVideo id={VIDEO_INSTITUCIONAL_ID} title="Vídeo institucional — Faal" />

      <section className="bg-mist py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8">
            <Target className="h-8 w-8 text-royal" />
            <h2 className="mt-4 font-display text-2xl font-bold text-navy">Missão</h2>
            {MISSAO.map((p, i) => (
              <p key={i} className="mt-3 leading-relaxed text-navy/80">{p}</p>
            ))}
          </div>
          <div className="rounded-3xl bg-white p-8">
            <Eye className="h-8 w-8 text-royal" />
            <h2 className="mt-4 font-display text-2xl font-bold text-navy">Visão</h2>
            {VISAO.map((p, i) => (
              <p key={i} className="mt-3 leading-relaxed text-navy/80">{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <Quote className="mx-auto h-8 w-8 text-sun" />
          <p className="mt-6 font-display text-3xl leading-tight md:text-4xl">
            Elegeu-se a metodologia <span className="text-sun">“aprender fazendo”</span>: ao
            lado do cabedal teórico, o aluno põe em prática, faz uso da teoria.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="font-display text-4xl font-bold text-navy">Valores</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {VALORES.map((valor) => {
            const [lead, ...rest] = valor.split('–')
            return (
              <div key={lead} className="rounded-3xl bg-mist p-8">
                <Medal className="h-7 w-7 text-royal" />
                <h3 className="mt-4 font-display text-xl font-bold text-navy">{lead.trim()}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/75">
                  {rest.join('–').trim()}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="font-display text-4xl font-bold text-navy">Objetivos</h2>
          <ol className="mt-8 space-y-4">
            {OBJETIVOS.map((objetivo) => (
              <li key={objetivo} className="flex gap-4 rounded-2xl bg-white p-5 text-navy/85">
                <span className="font-display text-lg font-bold text-royal">
                  {objetivo.split('.')[0]}.
                </span>
                <span>{objetivo.slice(objetivo.indexOf('.') + 1).trim()}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="dirigente" className="mx-auto max-w-7xl px-5 py-20">
        <Eyebrow>Institucional</Eyebrow>
        <h2 className="mt-3 font-display text-4xl font-bold text-navy">Corpo Dirigente</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORPO_DIRIGENTE.map((member) => (
            <div key={member.name} className="rounded-3xl bg-navy p-8 text-white">
              <p className="font-display text-xl font-bold">{member.name}</p>
              <p className="mt-2 text-sm text-sun">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="ouvidoria" className="bg-mist py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 lg:grid-cols-2">
          <div>
            <Eyebrow>Ouvidoria FAAL</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy md:text-4xl">
              Ouvidoria
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-navy/80">
              {OUVIDORIA_TEXT.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p className="mt-6 font-display text-xl font-bold text-royal">{OUVIDORA_NOME}</p>
            <a
              href={REGULAMENTO_OUVIDORIA_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-full bg-royal px-7 py-4 font-semibold text-white transition hover:bg-navy"
            >
              Regulamento da Ouvidoria
            </a>
          </div>
          <OuvidoriaForm />
        </div>
      </section>
    </>
  )
}
