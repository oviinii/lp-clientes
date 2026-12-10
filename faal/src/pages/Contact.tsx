import { useState, type FormEvent } from 'react'
import { Clock, MapPin, MessageCircle, Send } from 'lucide-react'
import { WHATSAPP_DISPLAY, whatsappLink } from '../data/content'
import { Eyebrow } from '../components/Layout'

const inputClass =
  'mt-1 w-full rounded-xl border border-ink/20 bg-white px-4 py-3 focus:border-coral'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const message =
      `Olá! Enviei uma mensagem pelo site da Faal.\n\n` +
      `Nome: ${String(data.get('nome') ?? '')}\n` +
      `E-mail: ${String(data.get('email') ?? '')}\n` +
      `Assunto: ${String(data.get('assunto') ?? '')}\n` +
      `Mensagem: ${String(data.get('mensagem') ?? '')}`
    setSent(true)
    window.open(whatsappLink(message), '_blank')
  }

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-16">
        <div className="animate-fade-up">
          <Eyebrow>Contato</Eyebrow>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[1.05] md:text-7xl">
            Vamos conversar?
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-24 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-2">
          <a
            href={whatsappLink('Olá! Quero informações sobre a Faal.')}
            target="_blank"
            rel="noreferrer"
            className="block rounded-3xl bg-coral p-7 text-white"
          >
            <MessageCircle className="h-9 w-9" />
            <p className="mt-4 text-sm text-white/80">Matrículas</p>
            <p className="font-display text-3xl font-bold">{WHATSAPP_DISPLAY}</p>
          </a>
          <div className="rounded-3xl bg-white p-7">
            <MapPin className="h-7 w-7 text-coral" />
            <p className="mt-4 text-sm text-ink/60">Endereço</p>
            <p className="font-semibold">Limeira · São Paulo</p>
          </div>
          <div className="rounded-3xl bg-white p-7">
            <Clock className="h-7 w-7 text-coral" />
            <p className="mt-4 text-sm text-ink/60">Atendimento</p>
            <p className="font-semibold">Segunda a sexta, horário comercial</p>
          </div>
          <div className="grid h-40 place-items-center rounded-3xl bg-gradient-to-br from-ink to-ink-2 text-white">
            <span className="flex items-center gap-3">
              <MapPin className="h-8 w-8 text-sun" />
              Faal · Limeira
            </span>
          </div>
        </div>

        <form
          id="form-contato"
          onSubmit={onSubmit}
          className="space-y-5 rounded-[2rem] bg-white p-8 shadow-sm md:p-10 lg:col-span-3"
        >
          <h2 className="font-display text-3xl font-bold">Envie uma mensagem</h2>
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
            Assunto
            <select name="assunto" className={inputClass}>
              <option>Graduação</option>
              <option>Pós-Graduação</option>
              <option>Extensão</option>
              <option>Secretaria / Diploma</option>
            </select>
          </label>
          <label className="block text-sm font-medium">
            Mensagem
            <textarea name="mensagem" required rows={5} className={inputClass} />
          </label>
          <button
            type="submit"
            className="rounded-full bg-ink px-8 py-4 font-semibold text-white transition hover:bg-coral"
          >
            Enviar mensagem
            <Send className="ml-2 inline h-4 w-4" />
          </button>
          {sent && (
            <p role="status" className="rounded-xl bg-sun/40 p-4 text-sm font-medium">
              Abrimos o WhatsApp com a sua mensagem pronta — é só enviar por lá.
            </p>
          )}
        </form>
      </section>
    </>
  )
}
