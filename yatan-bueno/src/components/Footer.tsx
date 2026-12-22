import { ArrowUpRight } from 'lucide-react'
import { HANDLE, INSTAGRAM_URL, NAV } from '../data/content'

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="grid gap-10 py-14 md:grid-cols-[1.4fr_.6fr_.6fr]">
          <div>
            <p className="display text-4xl md:text-5xl">
              Yatan <span className="text-signal">Bueno</span>
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-bone-dim">
              O trem do Jiu-Jitsu · Goiânia, GO
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-bone-dim">
              Pesadíssimo, faixa preta, campeão ACB. Seguimos.
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-dim">Navegar</p>
            <ul className="mt-4 space-y-2">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-bone transition-colors hover:text-signal"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-dim">Na linha</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-bone transition-colors hover:text-signal"
            >
              {HANDLE}
              <ArrowUpRight size={14} />
            </a>
            <p className="mt-3 text-sm leading-relaxed text-bone-dim">
              Goiânia, GO
              <br />
              Brasil
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-line py-5 font-mono text-[9px] uppercase tracking-[0.14em] text-bone-dim sm:flex-row">
          <p>© 2026 Yatan Bueno</p>
          <p>Feito pra quem não desce do trem.</p>
        </div>
      </div>
    </footer>
  )
}
