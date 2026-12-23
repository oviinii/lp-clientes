import type { Service, SiteContent } from '../data/content'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'
import { WhatsAppIcon } from '../components/icons'

function ServiceCard({
  service,
  index,
  cta,
  href,
}: {
  service: Service
  index: number
  cta: string
  href: string
}) {
  const number = String(index + 1).padStart(2, '0')

  if (service.featured) {
    return (
      <article className="group grid overflow-hidden border border-gold/30 bg-ink-deep text-white shadow-card md:grid-cols-[1.05fr_.95fr]">
        <div className="flex flex-col justify-center gap-5 p-8 md:p-12">
          <span className="eyebrow text-champagne">{number}</span>
          <h3 className="font-display text-2xl leading-tight md:text-3xl">{service.title}</h3>
          <div className="gold-rule h-px w-16" />
          <p className="text-sm leading-relaxed text-white/65">{service.description}</p>
          {service.table && (
            <img
              src={service.table}
              alt="Tabela de tamanhos de sinos"
              className="mt-1 w-44 border border-gold/30 bg-white"
            />
          )}
          <a href={href} target="_blank" rel="noopener" className="btn btn-outline-light mt-2 self-start">
            <WhatsAppIcon className="h-4 w-4" />
            {cta}
          </a>
        </div>
        <div className="relative min-h-[280px] overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-deep/45 to-transparent" />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-4 border border-champagne/30"
          />
        </div>
      </article>
    )
  }

  return (
    <article className="group grid overflow-hidden border border-line bg-paper shadow-card md:grid-cols-2">
      <div
        className={`relative min-h-[260px] overflow-hidden ${
          index % 2 === 1 ? 'md:col-start-2 md:row-start-1' : ''
        }`}
      >
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute left-5 top-5 z-10 font-display text-4xl text-white drop-shadow-[0_2px_12px_rgba(0,0,0,.55)]">
          {number}
        </span>
        <span aria-hidden className="pointer-events-none absolute inset-4 border border-white/25" />
      </div>
      <div
        className={`flex flex-col justify-center gap-5 p-8 md:p-12 ${
          index % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''
        }`}
      >
        <h3 className="font-display text-2xl leading-tight text-ink transition-colors duration-300 group-hover:text-gold-deep md:text-3xl">
          {service.title}
        </h3>
        <div className="gold-rule h-px w-16" />
        <p className="text-sm leading-relaxed text-ink/65">{service.description}</p>
        {service.table && (
          <img
            src={service.table}
            alt="Tabela de tamanhos de sinos"
            loading="lazy"
            className="w-44 border border-line bg-white"
          />
        )}
        <a href={href} target="_blank" rel="noopener" className="btn btn-outline mt-2 self-start">
          <WhatsAppIcon className="h-4 w-4" />
          {cta}
        </a>
      </div>

      {service.gallery && (
        <div className="overflow-hidden border-t border-line bg-ivory/70 py-6 md:col-span-2 md:row-start-2">
          <div className="flex w-max animate-marquee gap-4 pl-4">
            {[...service.gallery, ...service.gallery].map((src, i) => (
              <img
                key={`${src}-${i}`}
                src={src}
                alt=""
                aria-hidden
                loading="lazy"
                className="h-28 w-36 border border-gold/20 object-cover md:h-32 md:w-44"
              />
            ))}
          </div>
        </div>
      )}
    </article>
  )
}

export function Services({ content }: { content: SiteContent }) {
  const s = content.services
  return (
    <section id="servicos" className="bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHead eyebrow={s.eyebrow} title={s.heading} />
        </Reveal>
        <div className="mt-14 space-y-8">
          {s.items.map((item, i) => (
            <Reveal key={item.id} delay={0.05}>
              <ServiceCard service={item} index={i} cta={s.cta} href={content.footer.whatsappHref} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
