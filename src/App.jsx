import Navbar      from './components/Navbar.jsx'
import Hero        from './components/Hero.jsx'
import About       from './components/About.jsx'
import Education   from './components/Education.jsx'
import Skills      from './components/Skills.jsx'
import Projects    from './components/Projects.jsx'
import Achievements from './components/Achievements.jsx'
import Contact     from './components/Contact.jsx'
import Footer      from './components/Footer.jsx'
import BackToTop   from './components/BackToTop.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
