import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './sections/Hero.jsx'
import Statistics from './sections/Statistics.jsx'
import Projects from './sections/Projects.jsx'
import About from './sections/About.jsx'
import CTA from './sections/CTA.jsx'
import { useProjects } from './hooks/useProjects.js'
import { useScrollReveal } from './hooks/useScrollReveal.js'

export default function App() {
  const { projects, loading, error, retry } = useProjects()
  useScrollReveal()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Statistics projects={projects} />
        <Projects projects={projects} loading={loading} error={error} onRetry={retry} />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
