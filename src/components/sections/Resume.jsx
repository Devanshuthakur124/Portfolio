import { useState, useRef } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import { FileText, Download, ExternalLink, Check, Copy, Lock } from 'lucide-react'
import { personalInfo } from '../../data/personalInfo'
import { ScrambleText } from '../PixelSprite'

const RESUME_META = [
  { label: 'FORMAT', value: 'PDF' },
  { label: 'SIZE', value: '494 KB' },
  { label: 'UPDATED', value: 'NOV 2026' },
  { label: 'MODE', value: 'DIRECT FILE' },
]

export default function Resume() {
  const shouldReduceMotion = useReducedMotion()
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [downloaded, setDownloaded] = useState(false)
  const [copied, setCopied] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springCfg = { stiffness: 180, damping: 22, mass: 0.5 }
  const smoothX = useSpring(mouseX, springCfg)
  const smoothY = useSpring(mouseY, springCfg)

  const stackRotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10])
  const stackRotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12])
  const stackX = useTransform(smoothX, [-0.5, 0.5], [-6, 6])
  const stackY = useTransform(smoothY, [-0.5, 0.5], [-6, 6])

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    mouseX.set(0)
    mouseY.set(0)
  }

  const handleDownload = () => {
    setDownloaded(true)
    setTimeout(() => setDownloaded(false), 2600)
  }

  const handleCopy = async () => {
    try {
      const fullUrl =
        typeof window !== 'undefined'
          ? `${window.location.origin}${personalInfo.resumeUrl}`
          : personalInfo.resumeUrl
      await navigator.clipboard.writeText(fullUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <motion.div
      id="resume"
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative bg-white text-[#0b0b09] border-2 border-[#0b0b09] shadow-[6px_6px_0_#0b0b09] md:shadow-[12px_12px_0_#0b0b09] transition-shadow duration-300 hover:shadow-[8px_8px_0_#0b0b09] md:hover:shadow-[16px_16px_0_#0b0b09] overflow-hidden"
    >
      {/* Window Chrome Header Bar */}
      <div className="bg-[#0b0b09] text-[#fffbea] px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 border-b-2 border-[#0b0b09]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 bg-[#3bff5b] inline-block" />
            <span className="w-2.5 h-2.5 bg-[#ffe98a] inline-block" />
            <span className="w-2.5 h-2.5 bg-white inline-block" />
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] truncate text-[#fffbea]/90">
            CV_VAULT // Devanshu_Thakur_Resume.pdf
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            {!shouldReduceMotion && (
              <motion.span
                className="absolute inline-flex h-full w-full bg-[#3bff5b]"
                animate={{ scale: [1, 2.2, 1], opacity: [0.75, 0, 0.75] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
            <span className="relative inline-flex h-2 w-2 bg-[#3bff5b]" />
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#3bff5b]">
            Ready
          </span>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr]">
        {/* Left: Animated Stacked PDF Preview Stage (abstract redacted sheet, no inline resume text) */}
        <div
          className="relative min-h-[240px] lg:min-h-[270px] bg-[#fff4c2] border-b-2 lg:border-b-0 lg:border-r-2 border-[#0b0b09] flex items-center justify-center p-6 overflow-hidden"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(11,11,9,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,11,9,0.06) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
            perspective: '900px',
          }}
        >
          {/* Decorative corner brackets */}
          <span className="absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-[#0b0b09]" aria-hidden="true" />
          <span className="absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 border-[#0b0b09]" aria-hidden="true" />
          <span className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 border-[#0b0b09]" aria-hidden="true" />
          <span className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-[#0b0b09]" aria-hidden="true" />

          {/* Stacked Paper Motion Rig */}
          <motion.div
            className="relative w-[156px] h-[196px]"
            style={
              shouldReduceMotion
                ? undefined
                : { rotateX: stackRotateX, rotateY: stackRotateY, x: stackX, y: stackY }
            }
          >
            {/* Back Sheet (Butter) */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 bg-[#ffe98a] border-2 border-[#0b0b09] shadow-[3px_3px_0_#0b0b09]"
              animate={{
                rotate: hovered ? -12 : -7,
                x: hovered ? -14 : -7,
                y: hovered ? 4 : 3,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            />

            {/* Middle Sheet (Neon) */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 bg-[#3bff5b] border-2 border-[#0b0b09] shadow-[3px_3px_0_#0b0b09]"
              animate={{
                rotate: hovered ? 9 : 4.5,
                x: hovered ? 12 : 6,
                y: hovered ? 2 : 1,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            />

            {/* Front Sheet (Sealed Abstract PDF Card) */}
            <motion.div
              className="relative w-full h-full bg-white border-2 border-[#0b0b09] shadow-[6px_6px_0_#0b0b09] p-3.5 flex flex-col justify-between overflow-hidden"
              animate={{
                y: hovered ? -6 : 0,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            >
              {/* Folded Corner Accent */}
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 w-0 h-0 border-t-[20px] border-t-[#0b0b09] border-l-[20px] border-l-transparent"
              />

              {/* Animated Scanline */}
              {!shouldReduceMotion && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 h-[3px] bg-[#3bff5b] shadow-[0_0_12px_#3bff5b] z-10 opacity-80"
                  animate={{ top: ['-4%', '104%'] }}
                  transition={{
                    duration: hovered ? 1.8 : 3.2,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              )}

              {/* Header */}
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-[#0b0b09] text-[#3bff5b] flex items-center justify-center shrink-0">
                  <FileText size={14} />
                </div>
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="h-2 w-14 bg-[#0b0b09]" />
                  <div className="h-1.5 w-10 bg-[#0b0b09]/30" />
                </div>
              </div>

              {/* Abstract Skeleton Lines (does not render actual resume content) */}
              <div className="space-y-2.5 my-auto pt-2" aria-hidden="true">
                <div className="space-y-1">
                  <div className="h-1.5 w-full bg-[#0b0b09]/15" />
                  <div className="h-1.5 w-11/12 bg-[#0b0b09]/15" />
                  <div className="h-1.5 w-3/4 bg-[#0b0b09]/15" />
                </div>
                <div className="h-px w-full border-t border-dashed border-[#0b0b09]/25" />
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-[#3bff5b] border border-[#0b0b09] shrink-0" />
                    <div className="h-1.5 flex-1 bg-[#0b0b09]/20" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-[#ffe98a] border border-[#0b0b09] shrink-0" />
                    <div className="h-1.5 w-4/5 bg-[#0b0b09]/20" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-[#0b0b09] shrink-0" />
                    <div className="h-1.5 w-5/6 bg-[#0b0b09]/20" />
                  </div>
                </div>
              </div>

              {/* Footer Stamp */}
              <div className="flex items-center justify-between pt-2 border-t border-[#0b0b09]/20">
                <span className="inline-flex items-center gap-1 font-mono text-[9px] font-bold uppercase text-[#0b0b09]">
                  <Lock size={9} /> PDF Only
                </span>
                <span className="bg-[#3bff5b] text-[#0b0b09] border border-[#0b0b09] font-mono text-[8.5px] font-bold px-1.5 py-0.5 leading-none">
                  494 KB
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Right: Typography, Metadata Grid & Interactive CTAs */}
        <div className="p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="ach-label">Curriculum Vitae</span>
              <span className="ach-year">PDF · Direct Access</span>
            </div>

            <h4 className="px-font text-3xl sm:text-4xl lg:text-[42px] leading-[1.02] tracking-tight text-[#0b0b09]">
              <ScrambleText text="Devanshu_Thakur_Resume.pdf" />
            </h4>

            <p className="text-sm sm:text-[15px] text-[#3a3729] leading-relaxed mt-3 max-w-2xl">
              Hosted as a standalone PDF rather than embedded inline. Open it in a new tab or download directly for full details on AI/ML research, full-stack systems, internships, and NPTEL certifications.
            </p>

            {/* Staggered Metadata Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5">
              {RESUME_META.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.1 + idx * 0.06 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  className="border-2 border-[#0b0b09] bg-[#fffbea] px-3 py-2 shadow-[2px_2px_0_#0b0b09]"
                >
                  <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#5d5843]">
                    {item.label}
                  </div>
                  <div className="font-mono text-xs sm:text-[13px] font-bold text-[#0b0b09] mt-0.5">
                    {item.value}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t-2 border-dashed border-[#0b0b09]/20">
            <motion.a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="btn-brutal btn-ink group relative overflow-hidden"
            >
              {/* Subtle Neon Sheen Sweep */}
              {!shouldReduceMotion && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#3bff5b]/30 to-transparent"
                />
              )}
              <ExternalLink
                size={15}
                className="relative transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <span className="relative">View Resume ↗</span>
            </motion.a>

            <motion.a
              href={personalInfo.resumeUrl}
              download="Devanshu_Thakur_Resume.pdf"
              onClick={handleDownload}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className={`btn-brutal group ${
                downloaded ? 'bg-[#3bff5b] text-[#0b0b09]' : 'btn-line'
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {downloaded ? (
                  <motion.span
                    key="saved"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Check size={15} /> Downloading PDF
                  </motion.span>
                ) : (
                  <motion.span
                    key="dl"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Download
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-y-0.5"
                    />
                    Download PDF
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopy}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              aria-label="Copy resume PDF link"
              className={`btn-brutal ${
                copied ? 'bg-[#ffe98a] text-[#0b0b09]' : 'bg-white text-[#0b0b09]'
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Check size={14} /> Link Copied
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Copy size={14} /> Copy Link
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
