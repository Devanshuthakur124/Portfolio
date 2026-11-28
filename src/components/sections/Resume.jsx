import { FileText, Download, ExternalLink } from 'lucide-react'
import { FadeInUp } from '../ui/Motion'

const RESUME_URL = '/Devanshu_Thakur_Resume.pdf'

export default function Resume() {
  return (
    <section id="resume" className="py-20 sm:py-24 relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <FadeInUp>
          <div className="bento-card rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-zinc-100 shrink-0">
                <FileText size={22} />
              </div>
              <div>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  Curriculum Vitae
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-100 mt-1">
                  Resume (PDF)
                </h2>
                <p className="text-zinc-400 text-xs sm:text-sm mt-1.5 max-w-xl">
                  View or download my full resume PDF covering AI/ML, Full-Stack projects, education, and certifications.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-zinc-100 text-zinc-950 hover:bg-white transition-all"
              >
                <ExternalLink size={15} />
                View Resume
              </a>

              <a
                href={RESUME_URL}
                download="Devanshu_Thakur_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-white/[0.05] border border-white/[0.1] text-zinc-200 hover:bg-white/[0.1] hover:border-white/20 transition-all"
              >
                <Download size={15} />
                Download PDF
              </a>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}
