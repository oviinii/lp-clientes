import { ArrowRight } from 'lucide-react'
import { posts } from '../data/posts'
import { Reveal } from '../components/Reveal'

const minutes = (post: (typeof posts)[number]) =>
  Math.max(
    2,
    Math.round(
      post.sections.reduce(
        (n, s) => n + s.paragraphs.reduce((m, p) => m + p.split(/\s+/).length, 0),
        0,
      ) / 200,
    ),
  )

export function Blog({ onPost }: { onPost: (slug: string) => void }) {
  return (
    <div>
      <header className="relative overflow-hidden bg-ink-deep py-20 text-white md:py-24">
        <img
          src="/images/logotipo_sinos_piracicaba.png"
          alt=""
          aria-hidden
          className="absolute -right-10 top-1/2 h-64 w-64 -translate-y-1/2 opacity-[0.07] md:h-80 md:w-80"
        />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <p className="eyebrow text-champagne">Publicações</p>
          <h1 className="mt-4 font-display text-4xl leading-tight md:text-6xl">Blog</h1>
          <div className="gold-rule mt-6 h-px w-28" />
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/60">
            Histórias, tradições e o processo de fabricação de sinos pela Fábrica de Sinos
            Piracicaba.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 0.06}>
              <article className="group flex h-full flex-col border border-line bg-paper p-7 shadow-card transition-colors hover:border-gold/60">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-gold">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-ink/40">
                    {minutes(post)} min
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl leading-snug text-ink">{post.title}</h2>
                <p className="mt-4 line-clamp-5 flex-1 text-sm leading-relaxed text-ink/60">{post.excerpt}</p>
                <button
                  onClick={() => onPost(post.slug)}
                  className="mt-6 inline-flex items-center gap-2 self-start text-[11px] font-medium uppercase tracking-[0.22em] text-gold transition-colors hover:text-gold-deep"
                >
                  Ler artigo
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
