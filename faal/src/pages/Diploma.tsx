import { useState, type FormEvent } from 'react'
import { BadgeCheck, IdCard, MessageCircle, Search, ShieldCheck } from 'lucide-react'
import { WHATSAPP_DISPLAY, whatsappLink } from '../data/content'

const inputClass =
  'mt-1 w-full rounded-xl border border-ink/20 bg-white px-4 py-3 focus:border-coral'

type Result =
  | { kind: 'idle' }
  | { kind: 'not-found'; registro: string }
  | { kind: 'error'; message: string }

function maskCpf(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  return digits
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
}

export default function Diploma() {
  const [cpf, setCpf] = useState('')
  const [resultado, setResultado] = useState<Result>({ kind: 'idle' })

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const registro = String(data.get('registro') ?? '').trim()
    const digits = cpf.replace(/\D/g, '')
    if (digits.length !== 11) {
      setResultado({
        kind: 'error',
        message: 'Informe um CPF válido com 11 dígitos para consultar.',
      })
      return
    }
    if (!registro) {
      setResultado({
        kind: 'error',
        message: 'Informe o número de registro do diploma.',
      })
      return
    }
    // TODO: ligar ao endpoint real de validação de diplomas da secretaria.
    // Enquanto não há backend, a consulta retorna "não localizado" para dados
    // não cadastrados localmente — nenhum diploma é inventado no front.
    setResultado({ kind: 'not-found', registro })
  }

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2">
      <div className="animate-fade-up">
        <span className="inline-flex items-center gap-2 rounded-full bg-sun/50 px-4 py-2 text-xs font-semibold">
          <BadgeCheck className="h-4 w-4" />
          Validação de diplomas
        </span>
        <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] md:text-6xl">
          Consulta de Diploma
        </h1>
        <p className="mt-5 max-w-lg text-lg text-ink/70">
          Confira a autenticidade de um diploma emitido pela Faal informando os dados do
          egresso.
        </p>
        <div className="mt-8 space-y-4 text-sm">
          <p className="flex gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-coral" />
            Consulta pública e segura.
          </p>
          <p className="flex gap-3">
            <IdCard className="mt-0.5 h-5 w-5 shrink-0 text-coral" />
            Informe o CPF e o número de registro.
          </p>
          <p className="flex gap-3">
            <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-coral" />
            <span>
              Dúvidas? Fale com a secretaria:{' '}
              <a
                href={whatsappLink('Olá! Preciso de ajuda com a consulta de diploma da Faal.')}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-coral hover:text-ink"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </span>
          </p>
        </div>
      </div>

      <div className="animate-fade-up-late rounded-[2rem] bg-white p-8 shadow-xl md:p-10">
        <form id="form-diploma" onSubmit={onSubmit} className="space-y-5" noValidate>
          <h2 className="font-display text-2xl font-bold">Buscar diploma</h2>
          <label className="block text-sm font-medium">
            CPF
            <input
              name="cpf"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="000.000.000-00"
              value={cpf}
              onChange={(e) => setCpf(maskCpf(e.target.value))}
              className={inputClass}
            />
          </label>
          <label className="block text-sm font-medium">
            Número de registro
            <input
              name="registro"
              type="text"
              autoComplete="off"
              placeholder="Ex.: 123456"
              className={inputClass}
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-coral py-4 font-semibold text-white transition hover:bg-ink"
          >
            <Search className="mr-2 inline h-5 w-5" />
            Consultar
          </button>
        </form>

        {resultado.kind === 'idle' && (
          <div className="mt-6 rounded-2xl border-2 border-dashed border-ink/20 p-5 text-center text-sm text-ink/60">
            O resultado da consulta aparecerá aqui.
          </div>
        )}
        {resultado.kind === 'error' && (
          <div
            role="alert"
            className="mt-6 rounded-2xl border-2 border-coral/40 bg-coral/10 p-5 text-center text-sm font-medium text-ink"
          >
            {resultado.message}
          </div>
        )}
        {resultado.kind === 'not-found' && (
          <div
            role="status"
            className="mt-6 rounded-2xl border-2 border-sun bg-sun/30 p-5 text-center text-sm text-ink"
          >
            <p className="font-semibold">Nenhum diploma localizado</p>
            <p className="mt-1 text-ink/70">
              Não encontramos um registro <strong>{resultado.registro}</strong> para o CPF
              informado. Confira os dados ou confirme com a secretaria pelo WhatsApp{' '}
              {WHATSAPP_DISPLAY}.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
