import type { SiteContent } from '../data/content'
import { Hero } from '../sections/Hero'
import { Services } from '../sections/Services'
import { Workshop } from '../sections/Workshop'
import { Projects } from '../sections/Projects'
import { About } from '../sections/About'
import { Visit } from '../sections/Visit'
import { Contact } from '../sections/Contact'

export function Home({ content }: { content: SiteContent }) {
  return (
    <>
      <Hero content={content} />
      <Services content={content} />
      <Workshop content={content} />
      <Projects content={content} />
      <About content={content} />
      <Visit content={content} />
      <Contact content={content} />
    </>
  )
}
