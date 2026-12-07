import { useState, useEffect } from 'react'
import Lenis from 'lenis'
import BootScreen from './components/BootScreen'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import MarqueeBands from './components/MarqueeBands'
import About from './components/sections/About'
import Projects from './components/sections/Projects'
import Skills from './components/sections/Skills'
import Experience from './components/sections/Experience'
import Timeline from './components/sections/Timeline'
import Contact from './components/sections/Contact'
import Footer from './components/Footer'
import PortfolioChat from './components/PortfolioChat'

function App() {
  const [booted, setBooted] = useState(false)

  // Smooth scrolling via Lenis + dynamic Butter / Dark-Ink theme switching on scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    })

    let rafId
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    const themeSections = document.querySelectorAll('[data-theme]')
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const mode = entry.target.getAttribute('data-theme')
            if (mode === 'dark') document.body.classList.add('is-dark')
            else document.body.classList.remove('is-dark')
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )

    themeSections.forEach((sec) => obs.observe(sec))

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      obs.disconnect()
      document.body.classList.remove('is-dark')
    }
  }, [])

  return (
    <>
      {!booted && <BootScreen onComplete={() => setBooted(true)} />}

      <div className="bg-grid" aria-hidden="true" />
      <Navbar />

      <main id="top">
        <Hero />
        <MarqueeBands />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Timeline />
        <Contact />
      </main>

      <Footer />
      <PortfolioChat />
    </>
  )
}

export default App
