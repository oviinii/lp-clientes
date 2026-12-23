import { MapPin, Phone } from 'lucide-react'
import type { SiteContent } from '../data/content'
import { Reveal } from '../components/Reveal'
import { WhatsAppIcon } from '../components/icons'

export function Visit({ content }: { content: SiteContent }) {
  const v = content.visit
  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-3xl leading-tight text-ink md:text-[2.7rem]">{v.heading}</h2>
          <div className="gold-rule mt-6 h-px w-28" />
          <p className="mt-8 flex items-start gap-3 text-base leading-relaxed text-ink/75 md:text-lg">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />
            {v.address}
          </p>
          <a
            href={content.footer.phoneHref}
            className="mt-4 flex items-center gap-3 text-sm text-ink/60 transition-colors hover:text-gold"
          >
            <Phone className="h-4 w-4 text-gold" />
            {content.footer.phone}
          </a>
          <a href={content.footer.whatsappHref} target="_blank" rel="noopener" className="btn btn-gold mt-9">
            <WhatsAppIcon className="h-4 w-4" />
            {v.cta}
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden border border-gold/30 shadow-card">
            <iframe
              title={v.address}
              src={v.map}
              className="h-[340px] w-full md:h-[400px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
