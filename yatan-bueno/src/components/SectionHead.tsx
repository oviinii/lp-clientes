import type { ReactNode } from 'react'

type SectionHeadProps = {
  index: string
  kicker: string
  title: ReactNode
  lead?: ReactNode
  tone?: 'dark' | 'light'
  className?: string
}

export function SectionHead({
  index,
  kicker,
  title,
  lead,
  tone = 'dark',
  className = '',
}: SectionHeadProps) {
  const light = tone === 'light'

  return (
    <div className={className}>
      <div className="flex items-center gap-4">
        <span className={`font-mono text-[11px] ${light ? 'text-ink/60' : 'text-signal'}`}>
          {index}
        </span>
        <span className={`h-px flex-1 ${light ? 'bg-ink/15' : 'bg-line'}`} />
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.24em] ${
            light ? 'text-ink/60' : 'text-bone-dim'
          }`}
        >
          {kicker}
        </span>
      </div>
      <h2 className="display mt-6 text-4xl leading-[0.95] sm:text-5xl md:text-6xl lg:text-7xl">
        {title}
      </h2>
      {lead ? (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed md:text-lg ${
            light ? 'text-ink/70' : 'text-bone-dim'
          }`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  )
}
