import { useEffect, useRef, useState } from 'react'
import { personalInfo } from '../../data/personalInfo'
import { ScrambleText } from '../PixelSprite'

function PixelPortrait() {
  const frameRef = useRef(null)
  const canvasRef = useRef(null)
  const [pxSize, setPxSize] = useState(14)
  const [clock, setClock] = useState('--:--:--')
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  useEffect(() => {
    const update = () => {
      try {
        setClock(
          new Date().toLocaleTimeString('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour12: false,
          })
        )
      } catch {
        setClock('IST')
      }
    }
    update()
    const t = setInterval(update, 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const offscreen = document.createElement('canvas')
    const octx = offscreen.getContext('2d')
    const img = new Image()
    img.src = personalInfo.profileImage

    const renderMosaic = (block) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)

      if (!img.complete || !img.naturalWidth) return

      const cols = Math.max(8, Math.ceil(canvas.width / block))
      const rows = Math.max(10, Math.ceil(canvas.height / block))
      offscreen.width = cols
      offscreen.height = rows

      // Cover crop
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height)
      const sw = canvas.width / scale
      const sh = canvas.height / scale
      const sx = (img.width - sw) / 2
      const sy = (img.height - sh) * 0.25

      octx.imageSmoothingEnabled = true
      octx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows)

      ctx.imageSmoothingEnabled = false
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(offscreen, 0, 0, cols, rows, 0, 0, canvas.width, canvas.height)
    }

    img.onload = () => renderMosaic(pxSize)
    if (img.complete) renderMosaic(pxSize)

    const onResize = () => renderMosaic(pxSize)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [pxSize])

  const handleMouseMove = (e) => {
    const el = frameRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -py * 10, ry: px * 10 })
    // Reveal crisp detail when hovering portrait
    setPxSize(3)
  }

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 })
    setPxSize(14)
  }

  return (
    <div className="hero-visual">
      <div
        ref={frameRef}
        className="portrait"
        id="portraitFrame"
        style={{
          transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Top OS Window Bar */}
        <div className="win-bar">
          <span className="win-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="flex-1 text-center">devanshu_thakur.jpg</span>
          <span className="win-px">PX {pxSize === 3 ? 'HD' : String(pxSize).padStart(2, '0')}</span>
        </div>

        {/* Portrait Canvas Stage */}
        <div className="portrait-stage">
          <canvas
            ref={canvasRef}
            id="portraitCanvas"
            className="w-full h-full block"
            aria-label={`Portrait of ${personalInfo.name}`}
          />

          {/* Curved Corner SVG Text */}
          <div className="corner-arc" aria-hidden="true">
            <svg viewBox="0 0 150 150" className="w-full h-full overflow-visible">
              <defs>
                <path id="arcPath" d="M 6 112 A 106 106 0 0 0 112 6" />
              </defs>
              <path className="arc-guide" d="M 6 130 A 124 124 0 0 0 130 6" />
              <text>
                <textPath href="#arcPath" startOffset="50%" textAnchor="middle">
                  AI/ML · FULL-STACK · DEV
                </textPath>
              </text>
            </svg>
          </div>

          <span className="corner tl" />
          <span className="corner tr" />
          <span className="corner bl" />
          <span className="corner br" />
        </div>

        {/* Bottom Window Bar */}
        <div className="win-foot">
          <span>{personalInfo.coords}</span>
          <span>
            {personalInfo.timezoneLabel} {clock}
          </span>
        </div>

        {/* Neon Sticker Badge */}
        <div className="sticker-tag">
          HOVER TO FOCUS
          <br />
          B.TECH CSE 23–27
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const scrollTo = (e, id) => {
    e.preventDefault()
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero" data-theme="light">
      <div className="wrap hero-grid">
        {/* Left: Editorial Neo-Brutalist Copy */}
        <div className="hero-copy">
          <p className="hero-hi">
            <span className="tag-ink">HELLO // PORTFOLIO v2.6</span>
            <span className="caret" aria-hidden="true" />
          </p>

          <h1 className="hero-name" aria-label={personalInfo.name}>
            <span className="name-big" id="nameBig" aria-hidden="true">
              {[...personalInfo.firstName].map((ch, idx) => (
                <span key={idx}>{ch}</span>
              ))}
            </span>
            <span className="name-tape">
              <ScrambleText text={`${personalInfo.restName} · AI/ML & Full-Stack`} duration={1000} />
            </span>
          </h1>

          <p className="hero-statement">
            I build <mark>intelligent systems</mark> people can actually use, from the{' '}
            <span className="u-px">first screen</span> to the server behind it.
          </p>

          <div className="hero-cta">
            <a
              href="#work"
              onClick={(e) => scrollTo(e, '#work')}
              className="btn-brutal btn-ink"
            >
              <span>Explore Work</span>
              <span>→</span>
            </a>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brutal btn-line"
            >
              <span>Resume ↗</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollTo(e, '#contact')}
              className="btn-brutal btn-line"
            >
              <span>Let's Connect</span>
            </a>
          </div>

          <p className="hero-meta">
            <span className="pin" aria-hidden="true" />
            <span>
              {personalInfo.education.institution} · {personalInfo.education.location}
            </span>
          </p>

          <p className="hero-avail">
            <i className="blink" aria-hidden="true" />
            <span>{personalInfo.availability}</span>
          </p>
        </div>

        {/* Right: Pixel Mosaic Portrait Frame */}
        <PixelPortrait />
      </div>

      {/* Bottom Hero Foot */}
      <div className="wrap hero-foot">
        <span className="scroll-cue">
          <i aria-hidden="true" />
          <span>Scroll to explore</span>
        </span>
        <span className="hero-index">
          Portfolio · 2026 · {personalInfo.version}
        </span>
      </div>
    </section>
  )
}
