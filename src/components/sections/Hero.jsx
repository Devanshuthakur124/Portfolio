import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Terminal, ExternalLink } from 'lucide-react'
import { personalInfo } from '../../data/personalInfo'
import { projects } from '../../data/projects'

const greetings = ['Hello', 'नमस्ते', 'Sat Sri Akal', 'Hey']

const keyRows = [
  ['esc', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'],
  ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'del'],
  ['tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
  ['caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'return'],
  ['shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'shift'],
]

export default function Hero() {
  const [greetIdx, setGreetIdx] = useState(0)
  const [activeBuild, setActiveBuild] = useState(0)
  const [pressedKey, setPressedKey] = useState(null)

  useEffect(() => {
    const t = setInterval(() => setGreetIdx((i) => (i + 1) % greetings.length), 2400)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return
      setPressedKey(e.key.toUpperCase())
      if (['1', '2', '3', '4'].includes(e.key)) {
        setActiveBuild(Number(e.key) - 1)
      }
    }
    const onKeyUp = () => setPressedKey(null)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [])

  const currentProject = projects[activeBuild] || projects[0]

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] overflow-x-clip pt-28 lg:pt-32 pb-16 px-4 sm:px-6 lg:px-8 flex items-center"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Intro */}
        <div className="lg:col-span-6 space-y-6">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono-tech text-xs text-zinc-300">Available for Work</span>
          </motion.div>

          {/* Rotating Greeting */}
          <div className="h-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={greetings[greetIdx]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="font-mono-tech text-sm text-zinc-400"
              >
                {greetings[greetIdx]}, I am
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Main Name Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl 2xl:text-7xl font-extrabold tracking-tight text-zinc-100 leading-[1.06]"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl font-semibold text-zinc-300"
          >
            AI/ML Enthusiast &amp; Full-Stack Developer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl"
          >
            I am a Computer Science Engineering student at Amritsar College of Engineering &amp; Technology, India. I engineer intelligent AI applications, scalable backend APIs, and clean, production-ready web experiences.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-zinc-100 text-zinc-950 hover:bg-white transition-all shadow-[0_0_25px_rgba(255,255,255,0.12)]"
            >
              Explore Projects
              <ArrowRight size={16} />
            </button>

            <a
              href="/Devanshu_Thakur_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-white/[0.04] border border-white/[0.1] text-zinc-200 hover:bg-white/[0.08] hover:border-white/20 transition-all"
            >
              View Resume
            </a>

            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-white/[0.04] border border-white/[0.1] text-zinc-200 hover:bg-white/[0.08] hover:border-white/20 transition-all"
            >
              Let's connect
            </button>
          </motion.div>
        </div>

        {/* Right Column: Interactive Workstation (rishimistry.in inspired) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="lg:col-span-6"
        >
          <div className="bento-card rounded-2xl p-4 sm:p-5">
            {/* Workstation Header */}
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-white/[0.07]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="ml-2 font-mono-tech text-[11px] text-zinc-400">
                  Interactive Workstation.
                </span>
              </div>
              <span className="font-mono-tech text-[10px] text-zinc-500">
                PRESS 1–4 TO SWITCH
              </span>
            </div>

            {/* Laptop Screen: Live Project Preview */}
            <div className="rounded-xl overflow-hidden border border-white/[0.08] bg-[#09090b] mb-4">
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src={currentProject.image}
                  alt={currentProject.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/40 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                  <div>
                    <span className="font-mono-tech text-[10px] text-emerald-400 uppercase tracking-wider">
                      {currentProject.number} // {currentProject.tags[0]}
                    </span>
                    <h3 className="text-lg font-bold text-white">{currentProject.title}</h3>
                  </div>
                  <button
                    onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                    className="inline-flex items-center gap-1 text-xs font-mono-tech text-zinc-200 bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-md backdrop-blur-md transition-colors"
                  >
                    Inspect <ExternalLink size={11} />
                  </button>
                </div>
              </div>

              {/* Mini Terminal Strip */}
              <div className="px-3.5 py-2.5 bg-[#0d0d11] border-t border-white/[0.06] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] text-zinc-400 truncate">
                  <Terminal size={12} className="text-emerald-400 shrink-0" />
                  <span className="truncate">
                    stack: {currentProject.tech.slice(0, 4).join(' · ')}
                  </span>
                </div>
                <div className="flex gap-1 shrink-0">
                  {projects.map((p, idx) => (
                    <button
                      key={p.id}
                      onClick={() => setActiveBuild(idx)}
                      className={`w-6 h-5 rounded font-mono-tech text-[10px] transition-colors ${
                        activeBuild === idx
                          ? 'bg-zinc-100 text-zinc-950 font-bold'
                          : 'bg-white/[0.05] text-zinc-400 hover:bg-white/10'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive MacBook Keyboard Deck */}
            <div className="rounded-xl bg-[#111115] border border-white/[0.06] p-2.5 space-y-1 select-none">
              {keyRows.map((row, rIdx) => (
                <div key={rIdx} className="flex gap-1 justify-center">
                  {row.map((k, kIdx) => {
                    const isProjectKey = ['1', '2', '3', '4'].includes(k)
                    const isPressed = pressedKey === k.toUpperCase() || (isProjectKey && activeBuild === Number(k) - 1)
                    const isWide = ['del', 'tab', 'caps', 'return', 'shift'].includes(k)
                    return (
                      <button
                        key={`${rIdx}-${kIdx}`}
                        type="button"
                        onClick={() => {
                          if (isProjectKey) setActiveBuild(Number(k) - 1)
                          setPressedKey(k.toUpperCase())
                          setTimeout(() => setPressedKey(null), 160)
                        }}
                        className={`h-6 sm:h-7 ${
                          isWide ? 'px-2 text-[8px]' : 'flex-1 text-[9px]'
                        } rounded-[5px] font-mono-tech flex items-center justify-center border transition-all ${
                          isPressed
                            ? 'bg-zinc-100 text-zinc-950 border-white translate-y-[1px]'
                            : isProjectKey
                            ? 'bg-white/[0.08] text-zinc-200 border-white/[0.14] hover:bg-white/[0.15]'
                            : 'bg-[#18181d] text-zinc-500 border-white/[0.05] hover:text-zinc-300'
                        }`}
                      >
                        {k}
                      </button>
                    )
                  })}
                </div>
              ))}
              {/* Spacebar row */}
              <div className="flex gap-1 justify-center pt-0.5">
                {['fn', 'ctrl', 'opt', 'cmd'].map((k) => (
                  <div
                    key={k}
                    className="h-6 px-2 rounded-[5px] bg-[#18181d] border border-white/[0.05] text-zinc-500 font-mono-tech text-[8px] flex items-center justify-center"
                  >
                    {k}
                  </div>
                ))}
                <div className="h-6 flex-1 max-w-[180px] rounded-[5px] bg-[#18181d] border border-white/[0.05]" />
                {['cmd', 'opt'].map((k, i) => (
                  <div
                    key={`${k}-${i}`}
                    className="h-6 px-2 rounded-[5px] bg-[#18181d] border border-white/[0.05] text-zinc-500 font-mono-tech text-[8px] flex items-center justify-center"
                  >
                    {k}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
