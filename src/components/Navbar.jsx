import { useState, useEffect } from 'react'
import { personalInfo } from '../data/personalInfo'

const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('')
  const [progress, setProgress] = useState(0)
  const [clock, setClock] = useState('--:--')

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date()
        setClock(
          now.toLocaleTimeString('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          })
        )
      } catch {
        setClock('IST')
      }
    }
    updateClock()
    const t = setInterval(updateClock, 15000)

    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? Math.min(1, y / total) : 0)

      let found = ''
      for (const link of navLinks) {
        const el = document.getElementById(link.href.slice(1))
        if (el) {
          const r = el.getBoundingClientRect()
          if (r.top <= 220 && r.bottom >= 140) {
            found = link.href.slice(1)
            break
          }
        }
      }
      setActive(found)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      clearInterval(t)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const scrollTo = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const litSegments = Math.round(progress * 12)

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`} id="nav">
        <a
          href="#hero"
          className="logo"
          onClick={(e) => scrollTo(e, '#hero')}
        >
          <span className="logo-mark" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="logo-text">&lt;Devanshu/T&gt;</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => scrollTo(e, link.href)}
              className={active === link.href.slice(1) ? 'is-active' : ''}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-meta">
          <div className="clock" title="India Standard Time">
            <i className="blink" aria-hidden="true" />
            <span>IST</span>
            <span>{clock}</span>
          </div>

          <div className="progress-meter" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, idx) => (
              <i key={idx} className={idx < litSegments ? 'on' : ''} />
            ))}
          </div>

          <a
            href="#contact"
            onClick={(e) => scrollTo(e, '#contact')}
            className="nav-btn nav-btn-solid"
          >
            Enquiry
          </a>
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-btn"
          >
            Resume ↗
          </a>
        </div>

        <button
          className="nav-burger"
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <i />
          <i />
        </button>
      </header>

      {/* Mobile Drawer */}
      <div className={`mnav ${mobileOpen ? 'is-open' : ''}`} id="mnav">
        <div className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => scrollTo(e, link.href)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
          >
            Resume ↗
          </a>
        </div>
        <div className="mt-8 pt-6 border-t border-[#3bff5b]/30 flex flex-wrap gap-3 font-mono text-xs uppercase">
          <a
            href={`mailto:${personalInfo.social.email}`}
            className="!text-sm !font-mono border-2 border-[#3bff5b] px-4 py-2 text-[#3bff5b]"
            onClick={() => setMobileOpen(false)}
          >
            Email Me
          </a>
          <a
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="!text-sm !font-mono border-2 border-[#f6f3e4]/40 px-4 py-2 text-[#f6f3e4]"
            onClick={() => setMobileOpen(false)}
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </>
  )
}
