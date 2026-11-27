import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Timeline from './components/sections/Timeline'
import Certifications from './components/sections/Certifications'
import Experience from './components/sections/Experience'
import Contact from './components/sections/Contact'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import SpaceCanvas from './components/SpaceCanvas'

function App() {
  const [loading, setLoading] = useState(true)
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'light') {
      setIsDark(false)
      document.documentElement.classList.remove('dark')
    } else {
      setIsDark(true)
      document.documentElement.classList.add('dark')
    }
    const timer = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev
      if (next) {
        document.documentElement.classList.add('dark')
        localStorage.setItem('theme', 'dark')
      } else {
        document.documentElement.classList.remove('dark')
        localStorage.setItem('theme', 'light')
      }
      return next
    })
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      {!loading && (
        <>
          <SpaceCanvas isDark={isDark} />
          <CustomCursor />
          <ScrollProgress />

          <div className="min-h-screen relative overflow-x-hidden">
            {/* Light mode morning sky gradient */}
            {!isDark && (
              <div
                className="fixed inset-0 pointer-events-none z-0"
                style={{
                  background:
                    'linear-gradient(180deg, #dbeafe 0%, #eff6ff 45%, #f8fafc 100%)',
                }}
              />
            )}

            <Navbar isDark={isDark} toggleTheme={toggleTheme} />

            <main className="relative z-10">
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Timeline />
              <Certifications />
              <Experience />
              <Contact />
            </main>

            <Footer />
          </div>
        </>
      )}
    </>
  )
}

export default App
