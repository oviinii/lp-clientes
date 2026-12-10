import { BadgeCheck, Clock, ExternalLink, FileText, MapPin, Phone, ShieldCheck } from 'lucide-react'
import {
  ADDRESS,
  DIPLOMA_DIGITAL_URL,
  DIPLOMA_FISICO_URL,
  PHONE_DISPLAY,
} from '../data/content'
import { Eyebrow } from '../components/Layout'

export default function Diploma() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="animate-fade-up max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-sun/50 px-4 py-2 text-xs font-bold text-navy">
            <BadgeCheck className="h-4 w-4" />
            Validação de diplomas
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] text-navy md:text-6xl">
            Consulta de Diploma
          </h1>
          <p className="mt-5 text-lg text-navy/70">
            Confira a autenticidade de um diploma emitido pela Faal nos sistemas oficiais de
            consulta pública, conforme o ano de emissão.
          </p>
        </div>

        <div className="mt-8 flex gap-4 rounded-3xl border-2 border-sun bg-sun/20 p-6 text-navy">
          <ShieldCheck className="h-8 w-8 shrink-0 text-royal" />
          <p className="leading-relaxed">
            <strong>Atenção:</strong> Para retirar o diploma físico registrado comparecer
            pessoalmente na Secretaria, portando cédula de identidade ou outro documento com
            foto. A retirada de diplomas por terceiros só é autorizada mediante procuração.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <a
            href={DIPLOMA_DIGITAL_URL}
            target="_blank"
            rel="noreferrer"
            className="group rounded-[2rem] bg-navy p-10 text-white transition hover:bg-royal"
          >
            <FileText className="h-10 w-10 text-sun" />
            <h2 className="mt-5 font-display text-2xl font-bold md:text-3xl">
              Diplomas Digitais emitidos a partir de 2024
            </h2>
            <p className="mt-3 text-white/80">
              Acesse o sistema de consulta pública de diplomas digitais.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 font-bold text-sun">
              Consultar diploma digital <ExternalLink className="h-4 w-4" />
            </span>
          </a>
          <a
            href={DIPLOMA_FISICO_URL}
            target="_blank"
            rel="noreferrer"
            className="group rounded-[2rem] bg-royal p-10 text-white transition hover:bg-navy"
          >
            <BadgeCheck className="h-10 w-10 text-sun" />
            <h2 className="mt-5 font-display text-2xl font-bold md:text-3xl">
              Diplomas Físicos emitidos até 2023
            </h2>
            <p className="mt-3 text-white/80">
              Acesse o sistema de consulta pública de diplomas físicos por CPF.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 font-bold text-sun">
              Consultar diploma físico <ExternalLink className="h-4 w-4" />
            </span>
          </a>
        </div>

        <div className="mt-10 grid gap-6 rounded-3xl bg-mist p-8 text-navy/80 md:grid-cols-3">
          <p className="flex gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-royal" />
            <span>{ADDRESS}, Limeira, SP</span>
          </p>
          <p className="flex gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-royal" />
            <span>Horário: de segunda à sexta-feira, das 14h às 20h</span>
          </p>
          <p className="flex gap-3">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-royal" />
            <a href="tel:+551934443240" className="font-semibold text-royal hover:text-navy">
              {PHONE_DISPLAY}
            </a>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <Eyebrow>Secretaria</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy">
          Precisa de ajuda com a consulta?
        </h2>
        <p className="mt-4 max-w-2xl text-navy/70">
          Em caso de dúvidas sobre a autenticidade ou a retirada do seu diploma, fale com a
          secretaria pelo telefone {PHONE_DISPLAY}.
        </p>
      </section>
    </>
  )
}
