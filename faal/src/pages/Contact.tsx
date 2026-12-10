import { useState, type FormEvent } from 'react'
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import {
  ADDRESS_FULL,
  EMAIL,
  MAPS_EMBED_URL,
  PHONE_DISPLAY,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from '../data/content'
import { Eyebrow } from '../components/Layout'

const inputClass =
  'mt-1 w-full rounded-xl border border-navy/20 bg-white px-4 py-3 focus:border-sky'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const message =
      `Olá! Enviei uma mensagem pelo site da Faal.\n\n` +
      `Nome: ${String(data.get('nome') ?? '')}\n` +
      `E-mail: ${String(data.get('email') ?? '')}\n` +
      `Telefone: ${String(data.get('telefone') ?? '')}\n` +
      `Mensagem: ${String(data.get('mensagem') ?? '')}`
    setSent(true)
    window.open(whatsappLink(message), '_blank')
  }

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-16">
        <div className="animate-fade-up">
          <Eyebrow>Fale Conosco</Eyebrow>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[1.05] text-navy md:text-7xl">
            Vamos conversar?
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-16 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-2">
          <a
            href={whatsappLink('Olá! Quero informações sobre a Faal.')}
            target="_blank"
            rel="noreferrer"
            className="block rounded-3xl bg-zap p-7 text-white"
          >
            <MessageCircle className="h-9 w-9" />
            <p className="mt-4 text-sm text-white/85">Matrículas — WhatsApp</p>
            <p className="font-display text-3xl font-bold">{WHATSAPP_DISPLAY}</p>
          </a>
          <div className="rounded-3xl bg-mist p-7">
            <Phone className="h-7 w-7 text-royal" />
            <p className="mt-4 text-sm text-navy/60">Secretaria</p>
            <p className="font-semibold text-navy">
              <a href="tel:+551934443240" className="hover:text-royal">{PHONE_DISPLAY}</a>
            </p>
          </div>
          <div className="rounded-3xl bg-mist p-7">
            <Mail className="h-7 w-7 text-royal" />
            <p className="mt-4 text-sm text-navy/60">E-mail</p>
            <p className="font-semibold text-navy">
              <a href={`mailto:${EMAIL}`} className="break-all hover:text-royal">{EMAIL}</a>
            </p>
          </div>
          <div className="rounded-3xl bg-mist p-7">
            <MapPin className="h-7 w-7 text-royal" />
            <p className="mt-4 text-sm text-navy/60">Endereço</p>
            <p className="font-semibold text-navy">{ADDRESS_FULL}</p>
          </div>
          <div className="rounded-3xl bg-mist p-7">
            <Clock className="h-7 w-7 text-royal" />
            <p className="mt-4 text-sm text-navy/60">Atendimento</p>
            <p className="font-semibold text-navy">Segunda a sexta, horário comercial</p>
          </div>
        </div>

        <form
          id="form-contato"
          onSubmit={onSubmit}
          className="space-y-5 rounded-[2rem] border border-navy/10 bg-white p-8 shadow-sm md:p-10 lg:col-span-3"
        >
          <h2 className="font-display text-3xl font-bold text-navy">Envie uma mensagem</h2>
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
            <textarea name="mensagem" required rows={5} className={inputClass} />
          </label>
          <button
            type="submit"
            className="rounded-full bg-sky px-8 py-4 font-semibold text-white transition hover:bg-royal"
          >
            Enviar mensagem <Send className="ml-2 inline h-4 w-4" />
          </button>
          {sent && (
            <p role="status" className="rounded-xl bg-sun/30 p-4 text-sm font-medium text-navy">
              Abrimos o WhatsApp com a sua mensagem pronta — é só enviar por lá.
            </p>
          )}
        </form>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <div className="overflow-hidden rounded-[2rem]">
          <iframe
            title="Mapa — Faal, Limeira"
            src={MAPS_EMBED_URL}
            className="h-96 w-full border-0"
            loading="lazy"
          />
        </div>
      </section>
    </>
  )
}
