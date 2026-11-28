import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Projects from './components/sections/Projects'
import Timeline from './components/sections/Timeline'
import Skills from './components/sections/Skills'
import Certifications from './components/sections/Certifications'
import Experience from './components/sections/Experience'
import Resume from './components/sections/Resume'
import Contact from './components/sections/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'

function App() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f6] relative selection:bg-white/20">
      <ScrollProgress />

      {/* Subtle ambient grid + top radial light (rishimistry.in style) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-white/[0.03] rounded-full blur-3xl" />
      </div>

      <Navbar />

      <main className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Projects />
        <Timeline />
        <Skills />
        <Certifications />
        <Experience />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
