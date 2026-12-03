import { MessageCircle } from 'lucide-react'
import { WA } from '../data/content'

export function WhatsFloat() {
  return (
    <a
      href={WA.experimental}
      target="_blank"
      rel="noreferrer"
      aria-label="Agendar aula experimental gratuita no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25d366] py-3 pl-4 pr-5 text-white shadow-[0_12px_40px_-12px_rgba(37,211,102,0.8)] transition hover:brightness-95"
    >
      <MessageCircle size={20} />
      <span className="hidden font-sans text-sm font-semibold sm:inline">Aula experimental grátis</span>
    </a>
  )
}
