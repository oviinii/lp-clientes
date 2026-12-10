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
import Cpa from './pages/Cpa'
import Privacy from './pages/Privacy'
import { GradDetail, PostDetail, ExtensionDetail } from './pages/CourseDetail'
import { EXTENSION_COURSES, GRAD_COURSES, POST_COURSES } from './data/courses'

export default function App() {
  const route = useHashRoute()

  let content: React.ReactNode
  switch (route.section) {
    case 'a-faculdade':
      content = <About />
      break
    case 'graduacao': {
      const course = route.slug ? GRAD_COURSES.find((c) => c.slug === route.slug) : undefined
      content = course ? <GradDetail course={course} /> : <Graduation />
      break
    }
    case 'pos-graduacao': {
      const course = route.slug ? POST_COURSES.find((c) => c.slug === route.slug) : undefined
      content = course ? <PostDetail course={course} /> : <PostGrad />
      break
    }
    case 'extensao': {
      const course = route.slug
        ? EXTENSION_COURSES.find((c) => c.slug === route.slug)
        : undefined
      content = course ? <ExtensionDetail course={course} /> : <Extension />
      break
    }
    case 'vestibular':
      content = <Vestibular />
      break
    case 'contato':
      content = <Contact />
      break
    case 'consulta-de-diploma':
      content = <Diploma />
      break
    case 'cpa':
      content = <Cpa />
      break
    case 'politica-de-privacidade':
      content = <Privacy />
      break
    default:
      content = <Home />
  }

  return <Layout section={route.section}>{content}</Layout>
}
