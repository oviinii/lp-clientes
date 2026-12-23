export function SectionHead({
  eyebrow,
  title,
  align = 'left',
  light = false,
}: {
  eyebrow: string
  title: string
  align?: 'left' | 'center'
  light?: boolean
}) {
  return (
    <header className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className={`eyebrow ${light ? 'text-champagne' : 'text-gold'}`}>{eyebrow}</p>
      <h2
        className={`mt-4 font-display text-3xl leading-[1.15] md:text-[2.7rem] ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      <div className={`gold-rule mt-6 h-px w-28 ${align === 'center' ? 'mx-auto' : ''}`} />
    </header>
  )
}
