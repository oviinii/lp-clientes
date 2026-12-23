import { useCallback, useEffect } from 'react'
import { useLenis } from './lib/useLenis'
import { useHashRoute } from './lib/useHashRoute'
import { site } from './data/content'
import { posts } from './data/posts'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { WhatsFloat } from './components/WhatsFloat'
import { CookieBar } from './components/CookieBar'
import { BackToTop } from './components/BackToTop'
import { Home } from './pages/Home'
import { Blog } from './pages/Blog'
import { BlogPost } from './pages/BlogPost'

function App() {
  useLenis()
  const { route, navigate } = useHashRoute()

  const routeKey =
    route.name === 'home' ? `home-${route.lang}` : route.name === 'post' ? `post-${route.slug}` : 'blog'

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [routeKey])

  useEffect(() => {
    const h = window.location.hash
    if (h && !h.startsWith('#/')) {
      const id = h.slice(1)
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    }
  }, [])

  useEffect(() => {
    if (route.name === 'home' && route.lang === 'es') {
      document.title = 'Fábrica de Campanas Piracicaba'
      document.documentElement.lang = 'es'
    } else if (route.name === 'home') {
      document.title = 'Fábrica de Sinos e Objetos Litúrgicos Piracicaba'
      document.documentElement.lang = 'pt-BR'
    } else if (route.name === 'blog') {
      document.title = 'Blog · Fábrica de Sinos Piracicaba'
      document.documentElement.lang = 'pt-BR'
    } else {
      const post = posts.find((p) => p.slug === route.slug)
      document.title = post ? `${post.title} · Fábrica de Sinos Piracicaba` : 'Fábrica de Sinos Piracicaba'
      document.documentElement.lang = 'pt-BR'
    }
  }, [route])

  const lang = route.name === 'home' ? route.lang : 'pt'
  const content = site[lang]
  const isHome = route.name === 'home'

  const goAnchor = useCallback(
    (id: string) => {
      if (isHome) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      } else {
        navigate('#/')
        window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120)
      }
    },
    [isHome, navigate],
  )

  const goHome = () => {
    navigate(lang === 'es' ? '#/es' : '#/')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <div className="grain" aria-hidden />
      <Navbar content={content} isHome={isHome} onHome={goHome} onAnchor={goAnchor} />
      <main>
        <div key={routeKey} className="animate-page">
          {route.name === 'home' && <Home content={content} />}
          {route.name === 'blog' && <Blog onPost={(slug) => navigate(`#/blog/${slug}`)} />}
          {route.name === 'post' && (
            <BlogPost
              slug={route.slug}
              onBack={() => navigate('#/blog')}
              onPost={(slug) => navigate(`#/blog/${slug}`)}
            />
          )}
        </div>
      </main>
      <Footer content={content} onHome={goHome} onAnchor={goAnchor} onBlog={() => navigate('#/blog')} />
      <WhatsFloat lang={lang} />
      <BackToTop />
      <CookieBar />
    </>
  )
}

export default App
