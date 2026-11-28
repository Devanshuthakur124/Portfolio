import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, GraduationCap, Server, Brain, Layers } from 'lucide-react'
import { FadeInUp } from '../ui/Motion'
import { personalInfo } from '../../data/personalInfo'

const pillars = [
  {
    id: 'ai',
    label: 'AI & ML',
    icon: Brain,
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Building intelligent models, LLM-powered workflows with Groq Llama-3, computer vision pipelines, and predictive data science systems.',
    stack: ['Python', 'Scikit-learn', 'Random Forest', 'Groq API', 'LLM Integration', 'Data Analysis'],
  },
  {
    id: 'systems',
    label: 'Backend',
    icon: Server,
    title: 'Systems & Backend Architecture',
    description:
      'Architecting dependable REST APIs, automated DOM extraction engines, microservices, and relational/NoSQL database schemas.',
    stack: ['Django REST', 'FastAPI', 'Node.js', 'Express.js', 'MongoDB', 'SQL'],
  },
  {
    id: 'frontend',
    label: 'Full-Stack',
    icon: Layers,
    title: 'Modern Full-Stack Craft',
    description:
      'Translating complex technical ideas into responsive, accessible, production-ready web interfaces.',
    stack: ['React.js', 'Vite', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
]

export default function About() {
  const [activePillar, setActivePillar] = useState('ai')
  const currentPillar = pillars.find((p) => p.id === activePillar) || pillars[0]

  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <FadeInUp className="mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-400">
            About &amp; Philosophy
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tighter text-zinc-100 leading-[1.08] mt-3 mb-5">
            Driven by curiosity, engineered with precision.
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg max-w-3xl leading-relaxed">
            A Computer Science Engineering student based in Amritsar, India. I bridge strong CS and AI/ML fundamentals with expressive, production-ready full-stack engineering.
          </p>
        </FadeInUp>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Terminal Identity Card */}
          <FadeInUp className="lg:col-span-7 flex flex-col gap-6">
            <div className="bento-card rounded-2xl p-6 sm:p-8 flex-1">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.07]">
                <span className="font-mono-tech text-xs text-zinc-400">
                  sys://identity/devanshu_thakur.md
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  STATUS: ONLINE
                </span>
              </div>

              <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
                {personalInfo.bio.split('\n\n').map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Institution & Location Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bento-card-hover rounded-2xl p-5">
                <div className="flex items-center gap-2 text-zinc-400 text-xs font-mono-tech uppercase mb-2">
                  <GraduationCap size={14} /> Institution
                </div>
                <h3 className="text-base font-bold text-zinc-100">
                  {personalInfo.education.institution}
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  {personalInfo.education.degree} ({personalInfo.education.period})
                </p>
              </div>

              <div className="bento-card-hover rounded-2xl p-5">
                <div className="flex items-center gap-2 text-zinc-400 text-xs font-mono-tech uppercase mb-2">
                  <MapPin size={14} /> Location Base
                </div>
                <h3 className="text-base font-bold text-zinc-100">Amritsar, India</h3>
                <p className="text-xs text-zinc-400 mt-1 font-mono-tech">UTC+05:30 (IST)</p>
              </div>
            </div>
          </FadeInUp>

          {/* Right: ID Card + Core Engineering Pillars */}
          <FadeInUp delay={0.1} className="lg:col-span-5 flex flex-col gap-6">
            {/* ID_CARD // DT-2026 */}
            <div className="bento-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono-tech text-[11px] text-zinc-500">
                  ID_CARD // DT-2026
                </span>
                <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  AVAILABLE
                </span>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-20 h-20 rounded-2xl object-cover border border-white/15 shrink-0"
                />
                <div>
                  <h3 className="text-xl font-extrabold text-zinc-100">{personalInfo.name}</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    AI/ML Enthusiast · Full-Stack Developer
                  </p>
                  <p className="font-mono-tech text-[11px] text-zinc-500 mt-2">
                    B.Tech CSE · 2023–2027
                  </p>
                </div>
              </div>
            </div>

            {/* Core Engineering Pillars */}
            <div className="bento-card rounded-2xl p-6 flex-1 flex flex-col">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-zinc-100">Core Engineering Pillars</h3>
                <p className="text-xs text-zinc-400">
                  Key disciplines practiced across daily development
                </p>
              </div>

              {/* Tabs */}
              <div className="flex gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06] mb-5">
                {pillars.map((p) => {
                  const Icon = p.icon
                  const isActive = activePillar === p.id
                  return (
                    <button
                      key={p.id}
                      onClick={() => setActivePillar(p.id)}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium transition-all ${
                        isActive
                          ? 'bg-zinc-100 text-zinc-950 font-semibold'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <Icon size={13} />
                      {p.label}
                    </button>
                  )
                })}
              </div>

              {/* Pillar Content */}
              <motion.div
                key={currentPillar.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex-1 flex flex-col"
              >
                <span className="font-mono-tech text-[10px] uppercase text-zinc-500 mb-1">
                  Core Discipline
                </span>
                <h4 className="text-base font-bold text-zinc-100 mb-2">{currentPillar.title}</h4>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4">
                  {currentPillar.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {currentPillar.stack.map((s) => (
                    <span key={s} className="tech-pill">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  )
}
