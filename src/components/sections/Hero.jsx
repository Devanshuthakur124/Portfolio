import { useEffect, useRef, useState } from 'react'
import { personalInfo } from '../../data/personalInfo'
import { ScrambleText } from '../PixelSprite'

function PixelPortrait() {
  const frameRef = useRef(null)
  const canvasRef = useRef(null)
  const pointerRef = useRef(null)
  const [pxLabel, setPxLabel] = useState('PX 01')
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

    let animPx = 42
    let dirty = true
    let rafId

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(rect.width * dpr))
      canvas.height = Math.max(1, Math.round(rect.height * dpr))
      dirty = true
    }
    resize()
    window.addEventListener('resize', resize)

    const getCrop = () => {
      const iw = img.width
      const ih = img.height
      const cw = canvas.width
      const ch = canvas.height
      const scale = Math.max(cw / iw, ch / ih)
      const sw = cw / scale
      const sh = ch / scale
      return [(iw - sw) / 2, (ih - sh) * 0.28, sw, sh]
    }

    const drawMosaic = (block, rx, ry, rw, rh) => {
      const [sx, sy, sw, sh] = getCrop()
      const cw = canvas.width
      const ch = canvas.height
      const cols = Math.max(1, Math.ceil(cw / block))
      const rows = Math.max(1, Math.ceil(ch / block))
      offscreen.width = cols
      offscreen.height = rows
      octx.imageSmoothingEnabled = true
      octx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows)

      ctx.imageSmoothingEnabled = false
      if (rx === undefined) {
        ctx.drawImage(offscreen, 0, 0, cols, rows, 0, 0, cw, ch)
      } else {
        ctx.save()
        ctx.beginPath()
        ctx.rect(rx, ry, rw, rh)
        ctx.clip()
        ctx.drawImage(offscreen, 0, 0, cols, rows, 0, 0, cw, ch)
        ctx.restore()
      }
    }

    // Intro pixel-to-HD step reveal matching sabariks.web.app
    const start = performance.now()
    const render = () => {
      const elapsed = (performance.now() - start) / 1000
      if (elapsed < 1.3) {
        const nextPx = Math.max(1, Math.round(42 * (1 - elapsed / 1.3)))
        if (nextPx !== animPx) {
          animPx = nextPx
          dirty = true
        }
      } else if (animPx !== 1) {
        animPx = 1
        dirty = true
      }

      if (dirty && img.complete && img.naturalWidth) {
        dirty = false
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        const cw = canvas.width
        const ch = canvas.height
        ctx.clearRect(0, 0, cw, ch)

        if (animPx <= 1) {
          const [sx, sy, sw, sh] = getCrop()
          ctx.imageSmoothingEnabled = true
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch)
        } else {
          drawMosaic(animPx * dpr)
        }

        // Green pixel scanner lens on hover (matching screenshot)
        const ptr = pointerRef.current
        if (ptr) {
          const block = 14 * dpr
          const box = 140 * dpr
          const bx = Math.round((ptr.x * dpr - box / 2) / block) * block
          const by = Math.round((ptr.y * dpr - box / 2) / block) * block

          drawMosaic(block, bx, by, box, box)

          ctx.lineWidth = 3 * dpr
          ctx.strokeStyle = '#3BFF5B'
          ctx.strokeRect(bx, by, box, box)

          ctx.fillStyle = '#0B0B09'
          ctx.fillRect(bx, by + box, 92 * dpr, 20 * dpr)
          ctx.fillStyle = '#3BFF5B'
          ctx.font = `700 ${10 * dpr}px "Space Grotesk", sans-serif`
          ctx.fillText(`X${Math.round(ptr.x)} Y${Math.round(ptr.y)}`, bx + 6 * dpr, by + box + 14 * dpr)
        }

        setPxLabel(animPx <= 1 ? 'PX 01' : `PX ${String(animPx).padStart(2, '0')}`)
      }
      rafId = requestAnimationFrame(render)
    }

    img.onload = () => {
      dirty = true
    }
    rafId = requestAnimationFrame(render)

    const stage = canvas.parentElement
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
      dirty = true
    }
    const onDown = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
      dirty = true
    }
    const onLeave = () => {
      pointerRef.current = null
      dirty = true
    }
    stage?.addEventListener('pointermove', onMove)
    stage?.addEventListener('pointerdown', onDown)
    stage?.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      stage?.removeEventListener('pointermove', onMove)
      stage?.removeEventListener('pointerdown', onDown)
      stage?.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const handleFrameMove = (e) => {
    const el = frameRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -py * 8, ry: px * 8 })
  }

  const handleFrameLeave = () => {
    setTilt({ rx: 0, ry: 0 })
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
        onMouseMove={handleFrameMove}
        onMouseLeave={handleFrameLeave}
      >
        {/* Top OS Window Bar */}
        <div className="win-bar">
          <span className="win-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="flex-1 text-center">devanshu_thakur.jpg</span>
          <span className="win-px">{pxLabel}</span>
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
                  AI/ML ✦ FULL-STACK ✦ ENGINEER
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
          DEVELOP
          <br />
          DEPLOY
          <br />
          MAINTAIN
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

        {/* Right: Pixel Mosaic Portrait Frame (3D keyboard docks at bottom-left on desktop) */}
        <PixelPortrait />
      </div>

      {/* Mobile 3D Keyboard Slot (below portrait on <900px) */}
      <div className="wrap hero-kb" id="kbHeroSlot" aria-hidden="true" />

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
