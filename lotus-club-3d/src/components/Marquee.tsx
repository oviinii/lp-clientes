const ITEMS = [
  'Disciplina',
  'Respeito',
  'Evolução',
  'Família',
  'Lotus Club',
  'Guaratinguetá',
]

export function Marquee() {
  return (
    <div className="marquee relative overflow-hidden border-y border-chalk/30 bg-chalk py-3.5 text-ink">
      <div className="animate-marquee flex w-max items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
            {ITEMS.map((item) => (
              <span
                key={item}
                className="flex items-center gap-8 pr-8 font-display text-sm font-medium uppercase tracking-[0.22em]"
              >
                {item}
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink/55" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
