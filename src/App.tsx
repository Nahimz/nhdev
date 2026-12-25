import { Cursor } from '@/components/effects/Cursor'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { useLanguage } from '@/i18n/LanguageProvider'
import { About } from '@/sections/About'
import { Contact } from '@/sections/Contact'
import { Education } from '@/sections/Education'
import { Experience } from '@/sections/Experience'
import { Hero } from '@/sections/hero/Hero'
import { Projects } from '@/sections/projects/Projects'
import { Skills } from '@/sections/Skills'

export default function App() {
  const { t } = useLanguage()
  return (
    <>
      <a href="#proyectos" className="skip-link">{t.a11y.skip}</a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      <Cursor />
    </>
  )
}
