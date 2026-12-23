import type { SiteContent } from '../data/content'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'
import { WhatsAppIcon } from '../components/icons'

export function Projects({ content }: { content: SiteContent }) {
  const p = content.projects
  return (
    <section id="projetos" className="relative overflow-hidden bg-ink-deep py-20 text-white md:py-28">
      <img
        src={p.background}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-[0.08]"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHead light eyebrow={p.eyebrow} title={p.heading} />
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {p.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <figure className="group">
                <div className="arch relative aspect-[4/5] overflow-hidden border border-gold/25 bg-ink">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-deep/75 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 font-display text-lg text-champagne">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <figcaption className="mt-5 font-display text-lg leading-snug text-white/85">
                  {item.title}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {p.cta && (
          <div className="mt-14 text-center">
            <a href={content.footer.whatsappHref} target="_blank" rel="noopener" className="btn btn-outline-light">
              <WhatsAppIcon className="h-4 w-4" />
              {p.cta}
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
