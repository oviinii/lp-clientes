import type { SiteContent } from '../data/content'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'
import { CrownIcon, WhatsAppIcon } from '../components/icons'

export function About({ content }: { content: SiteContent }) {
  const a = content.about
  return (
    <section id="sobre" className="bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-8 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal className="relative">
          <div className="arch relative mx-auto aspect-[4/5] max-w-md overflow-hidden border border-gold/30 bg-ivory lg:mx-0">
            <img
              src={a.image}
              alt="Artesão trabalhando na fabricação de um sino"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-deep/25 to-transparent" />
          </div>
          <div aria-hidden className="absolute -right-4 -top-4 hidden h-32 w-32 border border-gold/40 lg:block" />
          <div className="absolute -bottom-6 right-0 hidden h-28 w-28 flex-col items-center justify-center rounded-full border border-gold/50 bg-paper text-center shadow-card lg:flex">
            <CrownIcon className="h-6 w-6 text-gold" />
            <p className="mt-1 text-[8px] uppercase leading-relaxed tracking-[0.18em] text-gold-deep">
              Piracicaba
              <br />
              São Paulo
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <SectionHead eyebrow={a.eyebrow} title={a.heading} />
          <div className="mt-8 space-y-5 text-sm leading-relaxed text-ink/65 md:text-base">
            {a.paragraphs.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:leading-[0.9] first-letter:text-gold'
                    : ''
                }
              >
                {p}
              </p>
            ))}
          </div>
          <a
            href={content.footer.whatsappHref}
            target="_blank"
            rel="noopener"
            className="btn btn-dark mt-10"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {a.cta}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
