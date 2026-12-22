import { HANDLE } from '../data/content'

const FIELDS = [
  ['Origem', 'Goiânia, GO'],
  ['Destino', 'O mundo'],
  ['Classe', 'Pesadíssimo'],
  ['Assento', 'Na frente'],
  ['Embarque', '1997'],
  ['Validade', 'Seguimos'],
] as const

export function Ticket() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 border border-line bg-coal" />
      <div className="relative -rotate-1 border border-bone/40 bg-bone text-ink shadow-[12px_12px_0_0_rgba(0,0,0,0.35)]">
        <div className="flex items-center justify-between border-b border-ink/20 px-5 py-3 font-mono text-[9px] uppercase tracking-[0.18em]">
          <span>Passagem só de ida</span>
          <span>Nº 001</span>
        </div>

        <div className="px-5 pb-5 pt-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink/55">Passageiro</p>
              <p className="display mt-1 text-3xl leading-none">Yatan Bueno</p>
              <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/60">
                Yatrem · {HANDLE}
              </p>
            </div>
            <div className="shrink-0 rotate-[-7deg] border-2 border-blood px-2 py-1 text-center font-mono text-[8px] font-bold uppercase leading-tight tracking-[0.14em] text-blood">
              Na
              <br />
              linha
            </div>
          </div>

          <div className="relative my-5">
            <div className="border-t border-dashed border-ink/30" />
            <span aria-hidden className="absolute -left-7 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-ink" />
            <span aria-hidden className="absolute -right-7 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-ink" />
          </div>

          <dl className="grid grid-cols-2 gap-x-4 gap-y-4 font-mono text-[9px] uppercase tracking-[0.12em]">
            {FIELDS.map(([label, value]) => (
              <div key={label}>
                <dt className="text-ink/50">{label}</dt>
                <dd className="mt-1 font-bold">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex items-end gap-4">
            <div aria-hidden className="barcode h-9 flex-1 text-ink" />
            <p className="font-mono text-[8px] uppercase leading-tight tracking-[0.12em]">
              Toda honra
              <br />
              e glória
              <br />
              a Deus
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-ink/20 bg-ink/[0.04] px-5 py-2.5 font-mono text-[8px] uppercase tracking-[0.16em] text-ink/60">
          <span>Válida em qualquer tatame</span>
          <span>Trem 001</span>
        </div>
      </div>
    </div>
  )
}
