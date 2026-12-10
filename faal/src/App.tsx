import { useHashRoute } from './lib/router'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Graduation from './pages/Graduation'
import PostGrad from './pages/PostGrad'
import Extension from './pages/Extension'
import Vestibular from './pages/Vestibular'
import Contact from './pages/Contact'
import Diploma from './pages/Diploma'

export default function App() {
  const route = useHashRoute()

  return (
    <Layout route={route}>
      {route === 'inicio' && <Home />}
      {route === 'a-faculdade' && <About />}
      {route === 'graduacao' && <Graduation />}
      {route === 'pos-graduacao' && <PostGrad />}
      {route === 'extensao' && <Extension />}
      {route === 'vestibular' && <Vestibular />}
      {route === 'contato' && <Contact />}
      {route === 'consulta-de-diploma' && <Diploma />}
    </Layout>
  )
}
