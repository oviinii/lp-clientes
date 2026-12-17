import { useLenis } from './lib/useLenis'
import { Navbar } from './components/Navbar'
import { Marquee } from './components/Marquee'
import { Footer } from './components/Footer'
import { Hero } from './sections/Hero'
import { Manifesto } from './sections/Manifesto'
import { LensJourney } from './sections/LensJourney'
import { FocusStage } from './sections/FocusStage'
import { Services } from './sections/Services'
import { Units } from './sections/Units'
import { Testimonials } from './sections/Testimonials'
import { ContactCTA } from './sections/ContactCTA'

function App() {
  useLenis()

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Manifesto />
        <LensJourney />
        <FocusStage />
        <Services />
        <Units />
        <Testimonials />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}

export default App
