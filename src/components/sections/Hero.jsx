import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FileText, Mail, Sparkles, ArrowDown } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { personalInfo } from '../../data/personalInfo'

function HoloCard() {
  const cardRef = useRef(null)
  const innerRef = useRef(null)

  const handleMouseMove = (e) => {
    const card = cardRef.current
    const inner = innerRef.current
    if (!card || !inner) return

    const rect = card.getBoundingClientRect()
    const pctX = (e.clientX - rect.left) / rect.width - 0.5
    const pctY = (e.clientY - rect.top) / rect.height - 0.5

    const rotateY = pctX * 24
    const rotateX = -pctY * 24
    const glareX = (pctX + 0.5) * 100
    const glareY = (pctY + 0.5) * 100

    inner.style.setProperty('--glare-x', `${glareX.toFixed(1)}%`)
    inner.style.setProperty('--glare-y', `${glareY.toFixed(1)}%`)
    inner.style.setProperty('--glare-opacity', '0.85')
    inner.style.transform = `perspective(1400px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  const handleMouseLeave = () => {
    const inner = innerRef.current
    if (!inner) return
    inner.style.setProperty('--glare-opacity', '0')
    inner.style.transform = 'perspective(1400px) rotateX(0deg) rotateY(0deg)'
  }

  return (
    <motion.div
      className="holo-card-stage"
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
    >
      <div
        ref={cardRef}
        className="holo-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="holo-ambient-glow" />

        <div ref={innerRef} className="holo-card-inner">
          <div className="holo-border-rim" />

          {/* Card Visual Viewport */}
          <div className="holo-viewport flex flex-col items-center justify-center bg-[#0b0f19]">
            <img
              src={personalInfo.profileImage}
              alt={personalInfo.name}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="holo-vignette" />
            <div className="relative z-10 mt-auto w-full p-5 pb-14 text-left">
              <p className="font-heading font-bold text-white text-xl tracking-tight drop-shadow-md">
                {personalInfo.name}
              </p>
              <p className="text-xs text-cyan-300 tracking-widest uppercase mt-0.5">
                B.Tech CSE · 2023–2027
              </p>
            </div>
          </div>

          <div className="holo-glare" />
          <div className="holo-foil-shimmer" />

          {/* Floating 3D Badges */}
          <div className="holo-badge badge-top">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Open to Internships</span>
          </div>

          <div className="holo-badge badge-bottom">
            <Sparkles size={14} className="text-cyan-400" />
            <span>AI/ML &amp; Full-Stack Dev</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIdx((i) => (i + 1) % personalInfo.titles.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6"
    >
      <div className="max-w-6xl w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        {/* Left: Content */}
        <div className="flex-1 max-w-2xl text-center lg:text-left">
          <motion.p
            className="text-xs sm:text-sm uppercase tracking-[0.2em] text-primary font-semibold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            🚀 {personalInfo.titles[titleIdx]} | Building Real-World Projects | Open to Internships
          </motion.p>

          <motion.h1
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] tracking-tight mb-4"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="gradient-text">Devanshu Thakur</span>
          </motion.h1>

          <motion.p
            className="italic text-muted text-base sm:text-lg mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            "{personalInfo.tagline}"
          </motion.p>

          <motion.p
            className="text-muted text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            {personalInfo.description}
          </motion.p>

          {/* CTA Buttons — matching reference */}
          <motion.div
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
          >
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary flex items-center gap-2 text-sm py-3 px-5"
            >
              <FileText size={16} /> Explore My Work
            </button>

            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex items-center gap-2 text-sm py-3 px-5"
            >
              <FaGithub size={16} /> GitHub
            </a>

            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex items-center gap-2 text-sm py-3 px-5 border-[#0A66C2]/40 hover:border-[#0A66C2]"
            >
              <FaLinkedin size={16} className="text-[#0A66C2]" /> LinkedIn
            </a>

            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-ghost flex items-center gap-2 text-sm py-3 px-5"
            >
              <Mail size={16} /> Contact Me
            </button>
          </motion.div>
        </div>

        {/* Right: 3D Holographic Parallax Card */}
        <HoloCard />
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 text-muted/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={15} />
        </motion.div>
      </motion.div>
    </section>
  )
}
