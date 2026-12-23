import type { SiteContent } from '../data/content'
import { Reveal } from '../components/Reveal'
import { CrownIcon, WhatsAppIcon } from '../components/icons'

export function Hero({ content }: { content: SiteContent }) {
  const h = content.hero
  return (
    <section>
      <div className="relative h-[34vh] min-h-[230px] overflow-hidden bg-ink-deep md:h-[46vh]">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={h.inset}
          className="h-full w-full object-cover opacity-90"
        >
          <source src="/videos/sinos-banner.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/85 via-ink-deep/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-5 pb-7 md:px-8 md:pb-9">
            <p className="eyebrow text-champagne">{h.eyebrow}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.05fr_.95fr]">
        <Reveal>
          <div className="mb-7 flex items-center gap-4">
            <span className="h-px w-12 bg-gold/60" />
            <CrownIcon className="h-5 w-5 text-gold" />
          </div>
          <h1 className="font-display text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.14] text-ink">
            {h.title}
          </h1>
          <div className="gold-rule my-8 h-px w-28" />
          <p className="max-w-xl text-sm leading-relaxed text-ink/65 md:text-base">{h.text}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href={content.footer.whatsappHref} target="_blank" rel="noopener" className="btn btn-gold">
              <WhatsAppIcon className="h-4 w-4" />
              {h.cta}
            </a>
            <a href="#servicos" className="btn btn-outline">
              {h.secondary}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative mx-auto max-w-md">
            <div className="arch relative aspect-[4/5] overflow-hidden border border-gold/30 bg-ivory">
              <img
                src={h.image}
                alt="Sino de bronze dourado com cruz em relevo"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-deep/15 to-transparent" />
            </div>
            <div className="absolute -bottom-8 -left-6 hidden w-44 overflow-hidden border-[6px] border-paper shadow-card md:block">
              <img
                src={h.inset}
                alt="Fundição artesanal de um sino"
                className="aspect-square w-full object-cover"
              />
            </div>
            <div
              aria-hidden
              className="absolute -right-3 -top-3 h-24 w-24 border border-gold/40 md:-right-5 md:-top-5 md:h-32 md:w-32"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
