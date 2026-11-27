import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { FadeInUp } from '../ui/Motion'
import { projects } from '../../data/projects'

const colorMap = {
  blue: { bg: 'from-blue-500/15 to-violet-500/15', border: 'border-blue-500/20', badge: 'bg-blue-500/15 text-blue-300' },
  violet: { bg: 'from-violet-500/15 to-purple-500/15', border: 'border-violet-500/20', badge: 'bg-violet-500/15 text-violet-300' },
  emerald: { bg: 'from-emerald-500/15 to-teal-500/15', border: 'border-emerald-500/20', badge: 'bg-emerald-500/15 text-emerald-300' },
  orange: { bg: 'from-orange-500/15 to-amber-500/15', border: 'border-orange-500/20', badge: 'bg-orange-500/15 text-orange-300' },
}

function ProjectModal({ project, onClose }) {
  const colors = colorMap[project.color] || colorMap.blue

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        className="relative z-10 glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl p-8"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {/* Modal header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <span className={`text-xs px-2 py-1 rounded-md ${colors.badge} font-medium`}>
              {project.number}
            </span>
            <h3 className="font-heading text-2xl font-bold text-white mt-2">{project.title}</h3>
            <p className="text-muted text-sm mt-1">{project.category}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg glass-card flex items-center justify-center text-muted hover:text-white transition-colors"
          >
            ×
          </button>
        </div>

        {/* Visual preview */}
        <div className={`w-full h-52 rounded-xl bg-gradient-to-br ${colors.bg} border ${colors.border} relative overflow-hidden flex items-center justify-center mb-6`}>
          {project.image ? (
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          ) : (
            <span className="font-heading text-6xl font-bold text-white/5">{project.number}</span>
          )}
        </div>

        {/* Long description */}
        <p className="text-muted text-sm leading-relaxed mb-6">{project.longDescription}</p>

        {/* Features */}
        <div className="mb-6">
          <h4 className="font-heading font-semibold text-white text-sm mb-3">Key Features</h4>
          <ul className="space-y-2">
            {project.features.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-muted text-sm">
                <span className="text-primary mt-0.5 shrink-0">→</span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Tech stack */}
        <div className="mb-6">
          <h4 className="font-heading font-semibold text-white text-sm mb-3">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {project.tech.map(t => (
              <span key={t} className="tech-pill">{t}</span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="flex gap-3 pt-4 border-t border-white/5">
          {project.github ? (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-ghost flex items-center gap-2 text-sm py-2">
              <FaGithub size={15} /> GitHub
            </a>
          ) : (
            <span className="btn-ghost text-sm py-2 opacity-40 cursor-not-allowed">GitHub — Link coming soon</span>
          )}
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center gap-2 text-sm py-2">
              <ExternalLink size={15} /> Live Demo
            </a>
          ) : (
            <span className="btn-primary text-sm py-2 opacity-40 cursor-not-allowed">Demo — Coming soon</span>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function ProjectCard({ project, featured = false }) {
  const [hovered, setHovered] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const colors = colorMap[project.color] || colorMap.blue

  return (
    <>
      <motion.div
        className={`glass-card rounded-2xl overflow-hidden border ${colors.border} group cursor-pointer relative`}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        onClick={() => setModalOpen(true)}
      >
        {/* Visual preview area */}
        <div className={`w-full ${featured ? 'h-56' : 'h-48'} bg-gradient-to-br ${colors.bg} relative overflow-hidden flex items-center justify-center`}>
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <span className="font-heading text-7xl font-bold text-white/5">{project.number}</span>
          )}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#08090D]/80 via-transparent to-black/20"
          />
          <motion.div
            className="absolute inset-0 bg-white/3"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          />

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className={`text-xs px-2 py-1 rounded-md ${colors.badge} font-medium backdrop-blur-sm`}>
              {project.tags[0]}
            </span>
          </div>

          {/* Number */}
          <div className="absolute top-4 right-4">
            <span className="font-heading font-bold text-white/20 text-sm">{project.number}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-heading text-xl font-bold text-white group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <motion.div
              animate={{ rotate: hovered ? 45 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowUpRight size={18} className="text-muted group-hover:text-primary transition-colors" />
            </motion.div>
          </div>

          <p className="text-muted text-xs mb-4 leading-relaxed line-clamp-3">{project.description}</p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.slice(0, 4).map(t => (
              <span key={t} className="tech-pill">{t}</span>
            ))}
            {project.tech.length > 4 && (
              <span className="tech-pill">+{project.tech.length - 4}</span>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <div className="flex gap-3">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={e => e.stopPropagation()}
                  className="text-muted hover:text-white transition-colors"
                  title="GitHub Repository"
                >
                  <FaGithub size={16} />
                </a>
              ) : (
                <span className="text-muted/30 text-xs" title="GitHub link coming soon"><FaGithub size={16} /></span>
              )}
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={e => e.stopPropagation()}
                  className="text-muted hover:text-white transition-colors"
                  title="Live Demo"
                >
                  <ExternalLink size={16} />
                </a>
              ) : null}
            </div>
            <button
              className="text-xs text-primary hover:underline"
              onClick={(e) => { e.stopPropagation(); setModalOpen(true) }}
            >
              View Details →
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {modalOpen && (
          <ProjectModal project={project} onClose={() => setModalOpen(false)} />
        )}
      </AnimatePresence>
    </>
  )
}

export default function Projects() {
  const featured = projects.filter(p => p.featured)
  const others = projects.filter(p => !p.featured)

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <FadeInUp className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-primary" />
            <span className="text-primary text-sm font-medium tracking-widest uppercase">Projects</span>
          </div>
          <h2 className="section-title">
            Featured{' '}
            <span className="gradient-text">Work.</span>
          </h2>
          <p className="section-subtitle">
            Real projects built with modern technology. Click any card to explore details.
          </p>
        </FadeInUp>

        {/* Featured projects — large 2-col */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <ProjectCard project={project} featured />
            </motion.div>
          ))}
        </div>

        {/* Other projects — 2-col smaller */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {others.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
