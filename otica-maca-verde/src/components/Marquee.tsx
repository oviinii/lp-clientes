const ITEMS = [
  'Enxergar melhor',
  'Viver melhor',
  'Óticas Maçã Verde',
  'Lentes de contato',
  'Multifocais personalizadas',
  'Delivery no Vale',
]

export function Marquee() {
  return (
    <div className="marquee relative overflow-hidden border-y border-forest/30 bg-apple py-3.5 text-forest">
      <div className="animate-marquee flex w-max items-center">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="flex items-center"
            aria-hidden={dup === 1}
          >
            {ITEMS.map((item) => (
              <span
                key={item}
                className="flex items-center gap-8 pr-8 text-[11px] font-semibold uppercase tracking-[0.3em]"
              >
                {item}
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-forest/50" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
