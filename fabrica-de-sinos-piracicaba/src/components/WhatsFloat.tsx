import { site } from '../data/content'
import { WhatsAppIcon } from './icons'

export function WhatsFloat({ lang }: { lang: 'pt' | 'es' }) {
  return (
    <a
      href={site[lang].footer.whatsappHref}
      target="_blank"
      rel="noopener"
      aria-label={lang === 'pt' ? 'Fale conosco pelo WhatsApp' : 'Hable con nosotros por WhatsApp'}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-white shadow-[0_16px_35px_-12px_rgba(22,22,22,.6)] transition-transform hover:scale-105 hover:bg-gold-dark md:bottom-7 md:right-7"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}
