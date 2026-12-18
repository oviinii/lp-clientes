import { MessageCircle } from 'lucide-react'
import { useLenis } from './lib/useLenis'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Marquee } from './components/Marquee'
import { Hero } from './sections/Hero'
import { BeltJourney } from './sections/BeltJourney'
import { Manifesto } from './sections/Manifesto'
import { Modalities } from './sections/Modalities'
import { Professors } from './sections/Professors'
import { Reviews } from './sections/Reviews'
import { Faq } from './sections/Faq'
import { Local } from './sections/Local'
import { ContactCTA } from './sections/ContactCTA'
import { WA } from './data/content'

function App() {
  useLenis()

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <BeltJourney />
        <Manifesto />
        <Modalities />
        <Professors />
        <Reviews />
        <Faq />
        <Local />
        <ContactCTA />
      </main>
      <Footer />
      <a
        href={WA.experimental}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Agendar aula experimental no WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-chalk text-ink shadow-lg shadow-chalk/30 transition hover:bg-chalk-bright hover:text-ink"
      >
        <MessageCircle size={20} />
      </a>
    </>
  )
}

export default App
