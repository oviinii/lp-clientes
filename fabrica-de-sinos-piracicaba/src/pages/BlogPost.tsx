import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react'
import { posts } from '../data/posts'
import { Reveal } from '../components/Reveal'
import { BellIcon } from '../components/icons'

export function BlogPost({
  slug,
  onBack,
  onPost,
}: {
  slug: string
  onBack: () => void
  onPost: (slug: string) => void
}) {
  const post = posts.find((p) => p.slug === slug)
  const [commentSent, setCommentSent] = useState(false)

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <p className="eyebrow text-gold">Blog</p>
        <h1 className="mt-4 font-display text-4xl text-ink">Artigo não encontrado</h1>
        <p className="mt-4 text-sm text-ink/60">A página que você procura pode ter sido movida.</p>
        <button onClick={onBack} className="btn btn-dark mt-10">
          <ArrowLeft className="h-4 w-4" />
          Voltar ao blog
        </button>
      </div>
    )
  }

  const words = post.sections.reduce(
    (n, s) => n + s.paragraphs.reduce((m, p) => m + p.split(/\s+/).length, 0),
    0,
  )
  const minutes = Math.max(2, Math.round(words / 200))
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3)

  const commentField =
    'w-full border-b border-ink/20 bg-transparent py-3 text-sm text-ink placeholder:text-ink/35 transition-colors focus:border-gold'
  const commentLabel = 'text-[10px] font-medium uppercase tracking-[0.24em] text-ink/50'

  const submitComment = (e: FormEvent) => {
    e.preventDefault()
    setCommentSent(true)
    ;(e.target as HTMLFormElement).reset()
  }

  return (
    <div>
      <header className="relative overflow-hidden bg-ink-deep py-16 text-white md:py-20">
        <img
          src="/images/logotipo_sinos_piracicaba.png"
          alt=""
          aria-hidden
          className="absolute -right-10 top-1/2 h-64 w-64 -translate-y-1/2 opacity-[0.07] md:h-80 md:w-80"
        />
        <div className="relative mx-auto max-w-4xl px-5 md:px-8">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/50 transition-colors hover:text-champagne"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Blog
          </button>
          <h1 className="mt-6 font-display text-3xl leading-tight md:text-5xl">{post.title}</h1>
          <div className="mt-7 flex flex-wrap items-center gap-5 text-[11px] uppercase tracking-[0.2em] text-white/45">
            <span className="text-champagne">Fábrica de Sinos Piracicaba</span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-3.5 w-3.5" />
              {minutes} min de leitura
            </span>
          </div>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
        {post.sections.map((section, si) => (
          <Reveal key={section.heading} delay={si * 0.04}>
            <section className={si < post.sections.length - 1 ? '' : 'mb-14'}>
              <h2 className="font-display text-2xl leading-snug text-ink md:text-[1.9rem]">
                {section.heading}
              </h2>
              <div className="gold-rule mt-5 h-px w-20" />
              <div className="mt-6 space-y-6">
                {section.paragraphs.map((p, pi) => (
                  <p
                    key={pi}
                    className={`text-[15px] leading-[1.85] text-ink/75 ${
                      si === 0 && pi === 0
                        ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-gold'
                        : ''
                    }`}
                  >
                    {p}
                  </p>
                ))}
              </div>
            </section>
            {si < post.sections.length - 1 && (
              <div className="my-12 flex items-center gap-5" aria-hidden>
                <span className="h-px flex-1 bg-line" />
                <BellIcon className="h-5 w-5 text-gold" />
                <span className="h-px flex-1 bg-line" />
              </div>
            )}
          </Reveal>
        ))}

        <section className="border border-line bg-ivory/60 p-7 md:p-10">
          <h2 className="font-display text-2xl text-ink">Deixe um comentário</h2>
          <p className="mt-3 text-xs leading-relaxed text-ink/55">
            O seu endereço de e-mail não será publicado. Campos obrigatórios são marcados com *
          </p>
          <form onSubmit={submitComment} className="mt-7 grid gap-6 md:grid-cols-2">
            <div className="md:col-span-2">
              <label htmlFor="cm-message" className={commentLabel}>
                Comentário *
              </label>
              <textarea id="cm-message" required rows={4} className={`${commentField} resize-none`} />
            </div>
            <div>
              <label htmlFor="cm-name" className={commentLabel}>
                Nome *
              </label>
              <input id="cm-name" required className={commentField} />
            </div>
            <div>
              <label htmlFor="cm-email" className={commentLabel}>
                E-mail *
              </label>
              <input id="cm-email" type="email" required className={commentField} />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="cm-site" className={commentLabel}>
                Site
              </label>
              <input id="cm-site" type="url" className={commentField} />
            </div>
            <label className="flex items-start gap-3 text-xs text-ink/60 md:col-span-2">
              <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#af832b]" />
              Salvar meus dados neste navegador para a próxima vez que eu comentar.
            </label>
            <div className="flex flex-wrap items-center gap-5 md:col-span-2">
              <button type="submit" className="btn btn-gold">
                Publicar comentário
              </button>
              {commentSent && (
                <span className="text-xs text-gold-deep">
                  Comentário recebido. Obrigado pela participação!
                </span>
              )}
            </div>
          </form>
        </section>

        <section className="mt-16">
          <h2 className="eyebrow text-gold">Continue lendo</h2>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {related.map((p) => (
              <button
                key={p.slug}
                onClick={() => onPost(p.slug)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span className="font-display text-lg leading-snug text-ink transition-colors group-hover:text-gold-deep">
                  {p.title}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-1" />
              </button>
            ))}
          </div>
        </section>
      </article>
    </div>
  )
}
