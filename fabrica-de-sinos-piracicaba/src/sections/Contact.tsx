import { useState, type ChangeEvent, type FormEvent } from 'react'
import { MapPin, Phone } from 'lucide-react'
import type { SiteContent } from '../data/content'
import { waLink } from '../data/content'
import { Reveal } from '../components/Reveal'
import { WhatsAppIcon } from '../components/icons'

function ContactForm({ content }: { content: SiteContent }) {
  const c = content.contact
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const intro =
      content.lang === 'pt'
        ? 'Olá, vim do Google e gostaria de mais informações.'
        : 'Hola, vengo de Google y quisiera más información.'
    const msg = [
      intro,
      form.name && `${c.fields.name}: ${form.name}`,
      form.phone && `${c.fields.phone}: ${form.phone}`,
      form.email && `${c.fields.email}: ${form.email}`,
      form.message && `${c.fields.message}: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n')
    window.open(waLink(msg), '_blank', 'noopener')
    setSent(true)
  }

  const field =
    'w-full border-b border-ink/20 bg-transparent py-3 text-sm text-ink placeholder:text-ink/35 transition-colors focus:border-gold'
  const label = 'text-[10px] font-medium uppercase tracking-[0.24em] text-ink/50'

  return (
    <form onSubmit={onSubmit} className="bg-paper p-8 text-ink shadow-soft md:p-10">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="md:col-span-2">
          <label htmlFor="cf-name" className={label}>
            {c.fields.name}
          </label>
          <input id="cf-name" value={form.name} onChange={update('name')} placeholder={c.fields.name} className={field} />
        </div>
        <div>
          <label htmlFor="cf-phone" className={label}>
            {c.fields.phone}
          </label>
          <input
            id="cf-phone"
            type="tel"
            required
            value={form.phone}
            onChange={update('phone')}
            placeholder={c.fields.phone}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>
            {c.fields.email}
          </label>
          <input
            id="cf-email"
            type="email"
            required
            value={form.email}
            onChange={update('email')}
            placeholder={c.fields.email}
            className={field}
          />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="cf-message" className={label}>
            {c.fields.message}
          </label>
          <textarea
            id="cf-message"
            rows={4}
            value={form.message}
            onChange={update('message')}
            placeholder={c.fields.message}
            className={`${field} resize-none`}
          />
        </div>
      </div>
      <button type="submit" className="btn btn-gold mt-8 w-full !bg-gold-light hover:!bg-gold">
        {c.fields.submit}
      </button>
      {sent && <p className="mt-4 text-center text-xs text-gold-deep">{c.success}</p>}
    </form>
  )
}

export function Contact({ content }: { content: SiteContent }) {
  const c = content.contact
  return (
    <section id="contato" className="bg-gold-dark py-20 text-white md:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
        <Reveal>
          <h2 className="font-display text-4xl leading-tight md:text-5xl">{c.heading}</h2>
          <div className="mt-6 h-px w-28 bg-champagne/60" />
          <p className="mt-8 max-w-md text-sm leading-relaxed text-white/70">{c.intro}</p>
          <ul className="mt-10 space-y-4 text-sm text-white/80">
            <li>
              <a href={content.footer.phoneHref} className="flex items-center gap-3 transition-colors hover:text-champagne">
                <Phone className="h-4 w-4 text-champagne" />
                {content.footer.phone}
              </a>
            </li>
            <li>
              <a
                href={content.footer.whatsappHref}
                target="_blank"
                rel="noopener"
                className="flex items-center gap-3 transition-colors hover:text-champagne"
              >
                <WhatsAppIcon className="h-4 w-4 text-champagne" />
                {content.footer.whatsapp}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
              {content.visit.address}
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm content={content} />
        </Reveal>
      </div>
    </section>
  )
}
