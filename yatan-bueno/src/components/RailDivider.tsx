export function RailDivider({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return <div aria-hidden className={`rail w-full ${tone === 'light' ? 'rail-ink' : ''}`} />
}
