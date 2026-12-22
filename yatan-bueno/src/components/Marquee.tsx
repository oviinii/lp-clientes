import { MARQUEE } from '../data/content'

export function Marquee() {
  return (
    <div aria-hidden className="overflow-hidden border-y border-ink bg-signal py-3 text-ink">
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center">
            {MARQUEE.map((item) => (
              <span key={`${copy}-${item}`} className="flex items-center">
                <span className="display px-6 text-lg leading-none md:text-xl">{item}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-ink" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
