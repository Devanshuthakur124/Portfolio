import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      for (const link of navLinks) {
        const el = document.getElementById(link.href.slice(1))
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActive(link.href.slice(1))
            break
          }
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href) => {
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 pointer-events-none px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <nav
            aria-label="Main Navigation"
            className="pointer-events-auto w-full flex items-center justify-between px-3 sm:px-4 rounded-2xl transition-all duration-500 py-2.5 bg-[#0e0e12]/75 backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            {/* Left: Avatar + Brand + mono version tag */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                scrollTo('#home')
              }}
              className="flex items-center gap-3 group"
            >
              <img
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                className="w-8 h-8 rounded-full object-cover border border-white/15"
              />
              <div className="flex items-center gap-2.5">
                <span className="font-bold text-sm text-zinc-100 tracking-tight group-hover:text-white transition-colors">
                  {personalInfo.name}
                </span>
                <span className="hidden sm:inline-block font-mono-tech text-[11px] text-zinc-500 border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 rounded-md">
                  dev.sys // v2.6
                </span>
              </div>
            </a>

            {/* Center: Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = active === link.href.slice(1)
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      isActive
                        ? 'text-zinc-100 bg-white/[0.08]'
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]'
                    }`}
                  >
                    {link.label}
                  </button>
                )
              })}
            </div>

            {/* Right: Let's Talk + Mobile toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollTo('#contact')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-zinc-100 text-zinc-950 hover:bg-white transition-all"
              >
                Let's Talk
                <ArrowUpRight size={13} />
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-20 left-4 right-4 z-40 md:hidden bento-card rounded-2xl p-4"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-left px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
