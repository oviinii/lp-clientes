import { useLenis } from './lib/useLenis'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { WhatsFloat } from './components/WhatsFloat'
import { Hero } from './sections/Hero'
import { Modalidades } from './sections/Modalidades'
import { Beneficios } from './sections/Beneficios'
import { Diferenciais } from './sections/Diferenciais'
import { Professores } from './sections/Professores'
import { Resultados } from './sections/Resultados'
import { Depoimentos } from './sections/Depoimentos'
import { Galeria } from './sections/Galeria'
import { Local } from './sections/Local'
import { Faq } from './sections/Faq'
import { FinalCTA } from './sections/FinalCTA'

function App() {
  useLenis()

  return (
    <>
      <div className="grain" aria-hidden />
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <Modalidades />
        <Beneficios />
        <Diferenciais />
        <Professores />
        <Resultados />
        <Depoimentos />
        <Galeria />
        <Local />
        <Faq />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsFloat />
    </>
  )
}

export default App
