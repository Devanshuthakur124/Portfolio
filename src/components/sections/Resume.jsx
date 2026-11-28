import { Printer, Mail, Phone, MapPin, Award, GraduationCap, Code2, Sparkles } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FadeInUp } from '../ui/Motion'
import { resumeData } from '../../data/resume'

export default function Resume() {
  const handlePrint = () => {
    window.print()
  }

  return (
    <section id="resume" className="py-24 sm:py-32 relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <FadeInUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 print:hidden">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-400">
              Curriculum Vitae
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-100 leading-tight mt-3 mb-2">
              Resume.
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base max-w-xl">
              Complete academic, technical, project, and leadership overview.
            </p>
          </div>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-zinc-100 text-zinc-950 hover:bg-white transition-all self-start sm:self-auto"
          >
            <Printer size={15} />
            Print / Save PDF
          </button>
        </FadeInUp>

        {/* Resume Sheet */}
        <FadeInUp>
          <div className="bento-card rounded-2xl p-6 sm:p-10 space-y-8 print:border-0 print:shadow-none print:bg-white print:text-black">
            {/* Resume Top Identity */}
            <div className="border-b border-white/[0.08] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-100">
                  {resumeData.name}
                </h3>
                <p className="font-mono-tech text-xs sm:text-sm text-emerald-400 mt-1">
                  {resumeData.role}
                </p>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={12} /> {resumeData.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone size={12} /> {resumeData.phone}
                </span>
                <a
                  href={`mailto:${resumeData.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Mail size={12} /> {resumeData.email}
                </a>
                <a
                  href={resumeData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <FaLinkedin size={12} /> LinkedIn
                </a>
                <a
                  href={resumeData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <FaGithub size={12} /> GitHub
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div>
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-zinc-400 mb-3">
                Professional Summary
              </h4>
              <p className="text-sm text-zinc-300 leading-relaxed">{resumeData.summary}</p>
            </div>

            {/* Technical Skills */}
            <div>
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-zinc-400 mb-4 flex items-center gap-2">
                <Code2 size={14} /> Technical Skills
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {resumeData.skills.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5"
                  >
                    <span className="font-mono-tech text-[11px] font-semibold text-zinc-200 block mb-1">
                      {group.label}
                    </span>
                    <p className="text-xs text-zinc-400 leading-relaxed">{group.items}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Projects */}
            <div>
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-zinc-400 mb-4">
                Technical Projects
              </h4>
              <div className="space-y-5">
                {resumeData.projects.map((proj) => (
                  <div
                    key={proj.title}
                    className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-4 sm:p-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2.5">
                      <h5 className="text-sm sm:text-base font-bold text-zinc-100">{proj.title}</h5>
                      <span className="font-mono-tech text-[11px] text-zinc-400">{proj.stack}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {proj.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                          <span className="text-zinc-500 mt-0.5 shrink-0">→</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-zinc-400 mb-4 flex items-center gap-2">
                <GraduationCap size={14} /> Education
              </h4>
              <div className="space-y-3">
                {resumeData.education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-xl bg-white/[0.02] border border-white/[0.06] p-4"
                  >
                    <div>
                      <p className="text-sm font-bold text-zinc-100">{edu.institution}</p>
                      <p className="text-xs text-zinc-400 mt-0.5">{edu.degree}</p>
                    </div>
                    <span className="font-mono-tech text-xs text-zinc-400 shrink-0">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-zinc-400 mb-4 flex items-center gap-2">
                <Award size={14} /> Certifications
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {resumeData.certifications.map((c) => (
                  <div
                    key={c.title}
                    className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-3.5"
                  >
                    <p className="text-xs font-semibold text-zinc-100 leading-snug">{c.title}</p>
                    <p className="font-mono-tech text-[11px] text-zinc-500 mt-1">{c.issuer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements & Leadership */}
            <div>
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-zinc-400 mb-4 flex items-center gap-2">
                <Sparkles size={14} /> Achievements &amp; Leadership
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {resumeData.achievements.map((ach) => (
                  <div
                    key={ach.title}
                    className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-4 flex items-start gap-2.5"
                  >
                    <span className="text-zinc-400 text-xs mt-0.5 shrink-0">✦</span>
                    <div>
                      <p className="text-xs font-bold text-zinc-100">{ach.title}</p>
                      <p className="text-xs text-zinc-400 leading-relaxed mt-1">{ach.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}
