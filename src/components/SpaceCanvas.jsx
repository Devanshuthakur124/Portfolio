import { useEffect, useRef } from 'react'

export default function SpaceCanvas({ isDark }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId
    let stars = []

    const initStars = () => {
      stars = []
      const count = Math.floor((canvas.width * canvas.height) / 3200)
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2.0 + 0.3,
          vx: (Math.random() - 0.5) * 0.08,
          vy: (Math.random() - 0.5) * 0.08,
          alpha: Math.random(),
          dAlpha: (Math.random() * 0.015) - 0.0075,
        })
      }
    }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initStars()
    }

    resize()
    window.addEventListener('resize', resize)

    const drawSun = (x, y, r, time) => {
      ctx.save()
      const pulse = Math.sin(time * 0.0015) * 0.08 + 1
      const outerGrad = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 4 * pulse)
      outerGrad.addColorStop(0, 'rgba(251, 191, 36, 0.35)')
      outerGrad.addColorStop(0.4, 'rgba(245, 158, 11, 0.12)')
      outerGrad.addColorStop(1, 'rgba(245, 158, 11, 0)')
      ctx.fillStyle = outerGrad
      ctx.beginPath()
      ctx.arc(x, y, r * 4 * pulse, 0, Math.PI * 2)
      ctx.fill()

      const sunGrad = ctx.createRadialGradient(x - r * 0.2, y - r * 0.2, r * 0.1, x, y, r)
      sunGrad.addColorStop(0, '#ffffff')
      sunGrad.addColorStop(0.3, '#fef08a')
      sunGrad.addColorStop(0.7, '#f59e0b')
      sunGrad.addColorStop(1, '#c2410c')
      ctx.fillStyle = sunGrad
      ctx.shadowBlur = 40
      ctx.shadowColor = 'rgba(251, 191, 36, 0.8)'
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    const drawPlanet = (x, y, r, colors) => {
      ctx.save()
      const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r)
      grad.addColorStop(0, colors[0])
      grad.addColorStop(0.5, colors[1])
      grad.addColorStop(1, colors[2])
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    const drawSaturn = (x, y, r) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(-0.35)

      ctx.beginPath()
      ctx.ellipse(0, 0, r * 2.3, r * 0.6, 0, Math.PI, Math.PI * 2)
      ctx.lineWidth = r * 0.28
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)'
      ctx.stroke()

      const satGrad = ctx.createLinearGradient(0, -r, 0, r)
      satGrad.addColorStop(0, '#d97706')
      satGrad.addColorStop(0.4, '#fde047')
      satGrad.addColorStop(0.7, '#b45309')
      satGrad.addColorStop(1, '#78350f')
      ctx.fillStyle = satGrad
      ctx.beginPath()
      ctx.arc(0, 0, r, 0, Math.PI * 2)
      ctx.fill()

      ctx.beginPath()
      ctx.ellipse(0, 0, r * 2.3, r * 0.6, 0, 0, Math.PI)
      ctx.lineWidth = r * 0.28
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)'
      ctx.stroke()
      ctx.restore()
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      if (!isDark) {
        animationId = requestAnimationFrame(animate)
        return
      }

      const time = Date.now()
      const bgGrad = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height,
        canvas.height * 0.1,
        canvas.width / 2,
        canvas.height,
        canvas.width
      )
      bgGrad.addColorStop(0, '#161f30')
      bgGrad.addColorStop(1, '#08090D')
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Twinkling stars
      for (const s of stars) {
        s.x += s.vx
        s.y += s.vy
        if (s.x > canvas.width) s.x = 0
        if (s.x < 0) s.x = canvas.width
        if (s.y > canvas.height) s.y = 0
        if (s.y < 0) s.y = canvas.height
        s.alpha += s.dAlpha
        if (s.alpha <= 0.1 || s.alpha >= 1) s.dAlpha = -s.dAlpha

        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fill()
      }

      // Solar system orrery in top-right
      const sunX = canvas.width * 0.82
      const sunY = canvas.height * 0.22
      const baseR = Math.min(canvas.width, canvas.height)
      const sunR = baseR * 0.05

      const planets = [
        { orbitR: baseR * 0.12, speed: 0.0006, size: baseR * 0.006, colors: ['#e2e8f0', '#94a3b8', '#475569'] },
        { orbitR: baseR * 0.19, speed: 0.00045, size: baseR * 0.011, colors: ['#fef08a', '#facc15', '#a16207'] },
        { orbitR: baseR * 0.28, speed: 0.00035, size: baseR * 0.014, colors: ['#7dd3fc', '#0284c7', '#1e3a8a'], hasMoon: true },
        { orbitR: baseR * 0.37, speed: 0.00028, size: baseR * 0.009, colors: ['#fca5a5', '#ef4444', '#7f1d1d'] },
        { orbitR: baseR * 0.49, speed: 0.0002, size: baseR * 0.025, colors: ['#fed7aa', '#f97316', '#9a3412'] },
        { orbitR: baseR * 0.64, speed: 0.00015, size: baseR * 0.021, isSaturn: true },
        { orbitR: baseR * 0.78, speed: 0.00011, size: baseR * 0.015, colors: ['#a5f3fc', '#06b6d4', '#155e75'] },
        { orbitR: baseR * 0.92, speed: 0.00008, size: baseR * 0.014, colors: ['#93c5fd', '#3b82f6', '#1e3a8a'] },
      ]

      ctx.save()
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)'
      ctx.lineWidth = 1
      planets.forEach((p) => {
        ctx.beginPath()
        ctx.arc(sunX, sunY, p.orbitR, 0, Math.PI * 2)
        ctx.stroke()
      })
      ctx.restore()

      drawSun(sunX, sunY, sunR, time)

      planets.forEach((p, idx) => {
        const angle = time * p.speed + idx * 1.1
        const px = sunX + Math.cos(angle) * p.orbitR
        const py = sunY + Math.sin(angle) * p.orbitR

        if (p.isSaturn) {
          drawSaturn(px, py, p.size)
        } else {
          drawPlanet(px, py, p.size, p.colors)
        }

        if (p.hasMoon) {
          const mAngle = time * 0.0025
          const mDist = p.size * 2.2
          drawPlanet(
            px + Math.cos(mAngle) * mDist,
            py + Math.sin(mAngle) * mDist,
            p.size * 0.3,
            ['#ffffff', '#cbd5e1', '#475569']
          )
        }
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationId)
    }
  }, [isDark])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0 transition-opacity duration-700"
      style={{ opacity: isDark ? 0.55 : 0 }}
    />
  )
}
