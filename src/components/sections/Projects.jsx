import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, ArrowUpRight, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { FadeInUp } from '../ui/Motion'
import { projects } from '../../data/projects'

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative z-10 bento-card max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl p-6 sm:p-8"
        initial={{ scale: 0.94, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0, y: 16 }}
      >
        <div className="flex items-start justify-between mb-5">
          <div>
            <span className="font-mono-tech text-xs text-zinc-400">
              {project.number} / 0{projects.length} · {project.category}
            </span>
            <h3 className="text-2xl font-extrabold text-zinc-100 mt-1">{project.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white/[0.05] text-zinc-400 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        {project.image && (
          <div className="w-full h-56 rounded-xl overflow-hidden border border-white/[0.08] mb-6">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </div>
        )}

        <p className="text-zinc-300 text-sm leading-relaxed mb-6">{project.longDescription}</p>

        <div className="mb-6">
          <h4 className="font-mono-tech text-xs uppercase text-zinc-400 mb-3">Key Features</h4>
          <ul className="space-y-2">
            {project.features.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-zinc-300 text-sm">
                <span className="text-zinc-500 mt-0.5">✦</span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-mono-tech text-xs uppercase text-zinc-400 mb-3">Tech Stack</h4>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span key={t} className="tech-pill">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-white/[0.07]">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-white/[0.06] border border-white/[0.1] text-zinc-100 hover:bg-white/[0.12] transition-colors"
            >
              <FaGithub size={15} /> View Source
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-zinc-500 border border-white/[0.06] cursor-not-allowed">
              <FaGithub size={15} /> Source coming soon
            </span>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-zinc-100 text-zinc-950 hover:bg-white transition-colors"
            >
              <ExternalLink size={15} /> Live Demo
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [modalProject, setModalProject] = useState(null)

  const current = projects[activeIdx] || projects[0]

  return (
    <section id="projects" className="py-24 sm:py-32 relative w-full bg-transparent overflow-hidden px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <FadeInUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-400">
              Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-100 leading-[1.1] mt-3 mb-3">
              Things I've Built.
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base max-w-2xl">
              A curated showcase of AI platforms, backend engines, full-stack cloud systems, and machine learning models.
            </p>
          </div>

          <div className="font-mono-tech text-xs text-zinc-400 border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 rounded-xl self-start md:self-auto">
            <span className="text-zinc-100 font-semibold">0{projects.length}</span> / 0{projects.length} PRODUCTION BUILDS
          </div>
        </FadeInUp>

        {/* Project Selector Tabs (matching rishimistry.in) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {projects.map((p, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={p.id}
                onClick={() => setActiveIdx(idx)}
                className={`text-left p-3.5 rounded-xl border transition-all ${
                  isActive
                    ? 'bg-zinc-100 text-zinc-950 border-white shadow-[0_0_24px_rgba(255,255,255,0.12)]'
                    : 'bento-card text-zinc-400 hover:text-zinc-100 hover:border-white/20'
                }`}
              >
                <span className={`font-mono-tech text-[11px] block ${isActive ? 'text-zinc-600' : 'text-zinc-500'}`}>
                  {p.number}
                </span>
                <span className="font-bold text-sm truncate block mt-0.5">{p.title}</span>
              </button>
            )
          })}
        </div>

        {/* Active Project Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3 }}
            className="bento-card rounded-2xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Project Info */}
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono-tech text-xs text-zinc-400">
                      {current.number} / 0{projects.length}
                    </span>
                    {current.featured && (
                      <span className="font-mono-tech text-[10px] uppercase px-2.5 py-0.5 rounded-full bg-white/[0.07] border border-white/[0.1] text-zinc-200">
                        Featured Project
                      </span>
                    )}
                  </div>

                  <p className="font-mono-tech text-xs text-zinc-400 mb-2">{current.category}</p>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-zinc-100 mb-4">
                    {current.title}
                  </h3>

                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
                    {current.description}
                  </p>

                  {/* Top 3 features */}
                  <div className="space-y-2 mb-6">
                    {current.features.slice(0, 3).map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                        <span className="text-zinc-500">✦</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {current.tech.map((t) => (
                      <span key={t} className="tech-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.07]">
                  <button
                    onClick={() => setModalProject(current)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-zinc-100 text-zinc-950 hover:bg-white transition-colors"
                  >
                    View Details <ArrowUpRight size={15} />
                  </button>

                  {current.github ? (
                    <a
                      href={current.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-white/[0.05] border border-white/[0.1] text-zinc-200 hover:bg-white/[0.1] transition-colors"
                    >
                      <FaGithub size={15} /> GitHub
                    </a>
                  ) : null}

                  {current.demo ? (
                    <a
                      href={current.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-white/[0.05] border border-white/[0.1] text-zinc-200 hover:bg-white/[0.1] transition-colors"
                    >
                      <ExternalLink size={15} /> Live Site
                    </a>
                  ) : null}
                </div>
              </div>

              {/* Right: Framed Browser Preview */}
              <div className="lg:col-span-6 p-4 sm:p-6 bg-[#0b0b0f] border-t lg:border-t-0 lg:border-l border-white/[0.07] flex flex-col justify-between">
                <div className="rounded-xl overflow-hidden border border-white/[0.08] bg-[#09090b] flex-1 flex flex-col">
                  {/* Browser Chrome */}
                  <div className="px-3.5 py-2.5 bg-[#121217] border-b border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    </div>
                    <span className="font-mono-tech text-[11px] text-zinc-500">
                      {current.id}.devanshu.dev
                    </span>
                    <span className="font-mono-tech text-[10px] text-emerald-400">
                      Live Preview
                    </span>
                  </div>

                  {/* Image */}
                  <div
                    className="relative flex-1 min-h-[240px] sm:min-h-[300px] overflow-hidden cursor-pointer group"
                    onClick={() => setModalProject(current)}
                  >
                    <img
                      src={current.image}
                      alt={current.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/60 via-transparent to-transparent" />
                  </div>
                </div>

                {/* Deployed Architecture Footer */}
                <div className="mt-4 pt-3 border-t border-white/[0.06]">
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-zinc-500 block mb-1">
                    DEPLOYED ARCHITECTURE
                  </span>
                  <p className="font-mono-tech text-xs text-zinc-300 truncate">
                    {current.tech.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {modalProject && (
          <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
