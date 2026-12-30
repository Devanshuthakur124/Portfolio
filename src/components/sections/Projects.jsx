import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, FileText, Download } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { projects, workbenchProjects } from '../../data/projects'
import { personalInfo } from '../../data/personalInfo'
import { PixelSprite, ScrambleText } from '../PixelSprite'
import { FadeInUp } from '../ui/Motion'

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-[150] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-[#0b0b09]/80 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative z-10 bg-white text-[#0b0b09] border-2 border-[#0b0b09] shadow-[12px_12px_0_#3bff5b] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8"
        initial={{ scale: 0.94, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0, y: 16 }}
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#0b0b09] pb-4 mb-5">
          <div>
            <span className="font-mono text-xs bg-[#0b0b09] text-[#3bff5b] px-2 py-0.5 uppercase">
              {project.number} / {project.tags[0]}
            </span>
            <h3 className="px-font text-3xl sm:text-4xl mt-2 leading-none">{project.title}</h3>
            <p className="text-xs text-[#5d5843] mt-1 font-medium">{project.category}</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 border-2 border-[#0b0b09] bg-[#fff4c2] hover:bg-[#3bff5b] flex items-center justify-center transition-colors shrink-0"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {project.image && (
          <div className="w-full h-56 border-2 border-[#0b0b09] overflow-hidden mb-5 bg-[#0b0b09]">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </div>
        )}

        <p className="text-sm sm:text-base text-[#24241f] leading-relaxed mb-5">
          {project.longDescription}
        </p>

        <div className="mb-5">
          <h4 className="font-mono text-xs uppercase font-bold mb-2.5">Key Features</h4>
          <ul className="space-y-1.5">
            {project.features.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[#24241f]">
                <span className="bg-[#3bff5b] text-[#0b0b09] px-1 font-bold text-xs mt-0.5">→</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-mono text-xs uppercase font-bold mb-2">Tech Stack</h4>
          <div className="stack-chips">
            {project.tech.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t-2 border-dashed border-[#0b0b09]/20">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="plink primary"
            >
              <FaGithub size={14} /> GitHub Source ↗
            </a>
          ) : (
            <span className="plink-none">GitHub repository link coming soon</span>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="plink"
            >
              <ExternalLink size={14} /> Live Demo ↗
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="py-20 sm:py-28" id="work" data-theme="light">
      <div className="wrap">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="sec-label">
              <span>[01]</span> Selected Work
            </div>
            <h2 className="sec-title big">
              <ScrambleText text="Things I've Built." />
            </h2>
            <p className="sec-sub">
              Production builds across collaborative RAG research, autonomous backend APIs, full-stack SaaS, desktop &amp; mobile apps, and machine learning.
            </p>
          </div>

          <div className="hwork-counter self-start md:self-auto">
            <span>01</span> / <span>{String(projects.length).padStart(2, '0')}</span>
          </div>
        </div>

        {/* 4 Brutalist Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {projects.map((p, idx) => (
            <FadeInUp key={p.id} delay={idx * 0.08}>
              <article
                className="pcard h-full cursor-pointer"
                data-tone={p.tone}
                onClick={() => setSelected(p)}
              >
                <div className="pcard-art">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full grid place-items-center">
                      <PixelSprite name={p.sprite} className="w-24 h-24" />
                    </div>
                  )}
                  <span className="pcard-idx">{p.number}</span>
                  <span className="pcard-kind">{p.tags[0]}</span>
                </div>

                <div className="pcard-body">
                  <h3 className="pcard-title">{p.title}</h3>
                  <div className="pcard-tag">{p.category}</div>
                  <p className="pcard-desc">{p.description}</p>

                  <div className="stack-chips">
                    {p.tech.slice(0, 5).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>

                  <div className="pcard-links mt-auto pt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="plink primary"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelected(p)
                      }}
                    >
                      Inspect Build ↗
                    </button>

                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="plink"
                        onClick={(e) => e.stopPropagation()}
                      >
                        GitHub ↗
                      </a>
                    )}
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="plink"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Live ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </FadeInUp>
          ))}
        </div>

        {/* [01.b] Workbench & Hosted Resume PDF */}
        <div className="pt-8">
          <div className="sec-label">
            <span>[01.b]</span> {workbenchProjects.length > 0 ? 'Workbench & CV' : 'Curriculum Vitae'}
          </div>
          <h3 className="bench-title">
            {workbenchProjects.length > 0 ? 'Additional Builds & Resume' : 'Resume'}
          </h3>

          {workbenchProjects.length > 0 && (
            <div className="rows mb-10">
              {workbenchProjects.map((item, idx) => (
                <div key={item.name} className="bench-row">
                  <span className="font-mono text-xs opacity-60">0{idx + 1}</span>
                  <span className="px-font text-2xl">{item.name}</span>
                  <span className="text-sm opacity-80">{item.what}</span>
                  <span className="font-mono text-xs opacity-70 hidden lg:block">{item.stack}</span>
                  <div className="flex justify-end gap-2">
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="plink"
                    >
                      Source ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Resume PDF Direct Access Card */}
          <div
            id="resume"
            className="ach flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 border-2 border-[#0b0b09] bg-[#3bff5b] flex items-center justify-center shrink-0">
                <FileText size={22} className="text-[#0b0b09]" />
              </div>
              <div>
                <span className="ach-label">Curriculum Vitae</span>
                <h4 className="px-font text-3xl mt-2">Devanshu_Thakur_Resume.pdf</h4>
                <p className="text-sm text-[#5d5843] mt-1">
                  View or download my complete resume PDF directly — covers RAG pipelines, full-stack builds, NPTEL certifications, and academic credentials.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brutal btn-ink"
              >
                <ExternalLink size={15} /> View Resume ↗
              </a>
              <a
                href={personalInfo.resumeUrl}
                download="Devanshu_Thakur_Resume.pdf"
                className="btn-brutal btn-line"
              >
                <Download size={15} /> Download PDF
              </a>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
