import { useLenis } from './lib/useLenis'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Hero } from './sections/Hero'
import { History } from './sections/History'
import { Titles } from './sections/Titles'
import { Action } from './sections/Action'
import { Values } from './sections/Values'
import { Partners } from './sections/Partners'
import { Faq } from './sections/Faq'
import { FinalCTA } from './sections/FinalCTA'

function App() {
  useLenis()

  return (
    <>
      <div className="grain" aria-hidden />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-signal focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-ink"
      >
        Pular pro conteúdo
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <History />
        <Titles />
        <Action />
        <Values />
        <Partners />
        <Faq />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

export default App
