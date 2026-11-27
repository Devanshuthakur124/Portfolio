import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const outlineRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 1024) return
    document.body.classList.add('custom-cursor-active')

    let lastX = -100
    let lastY = -100
    let curX = -100
    let curY = -100
    let targetX = -100
    let targetY = -100
    let scaleX = 1
    let scaleY = 1
    let angle = 0
    let isHovered = false
    let wobbleTimer
    let animFrame

    const onMove = (e) => {
      targetX = e.clientX
      targetY = e.clientY

      const vx = targetX - lastX
      const vy = targetY - lastY
      lastX = targetX
      lastY = targetY

      const speed = Math.sqrt(vx * vx + vy * vy)
      if (speed > 1) {
        angle = (Math.atan2(vy, vx) * 180) / Math.PI
      }
      scaleX = isHovered ? 1.4 : 1 + Math.min(speed * 0.008, 0.55)
      scaleY = isHovered ? 1.4 : Math.max(0.45, 1 - Math.min(speed * 0.008, 0.45))

      if (dotRef.current) {
        dotRef.current.style.left = `${targetX}px`
        dotRef.current.style.top = `${targetY}px`
      }

      clearTimeout(wobbleTimer)
      wobbleTimer = setTimeout(() => {
        scaleX = isHovered ? 1.4 : 1
        scaleY = isHovered ? 1.4 : 1
      }, 90)
    }

    const animate = () => {
      curX += (targetX - curX) * 0.14
      curY += (targetY - curY) * 0.14

      if (outlineRef.current) {
        outlineRef.current.style.left = `${curX}px`
        outlineRef.current.style.top = `${curY}px`
        outlineRef.current.style.transform = `translate(-50%, -50%) rotate(${angle}deg) scale(${scaleX}, ${scaleY})`
      }
      animFrame = requestAnimationFrame(animate)
    }

    const onOver = (e) => {
      if (e.target.closest('a, button, input, textarea, .iso-key, [data-cursor-hover]')) {
        isHovered = true
        scaleX = 1.4
        scaleY = 1.4
      }
    }
    const onOut = () => {
      isHovered = false
      scaleX = 1
      scaleY = 1
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    animFrame = requestAnimationFrame(animate)

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      clearTimeout(wobbleTimer)
      cancelAnimationFrame(animFrame)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden lg:block" />
      <div ref={outlineRef} className="cursor-outline hidden lg:block" />
    </>
  )
}
