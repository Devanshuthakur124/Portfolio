import { FadeInUp } from '../ui/Motion'
import { timelineItems } from '../../data/timeline'

export default function Timeline() {
  return (
    <section id="education" className="py-24 sm:py-32 relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <FadeInUp className="mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-400">
            Academic Pathway
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-100 leading-tight mt-3 mb-4">
            Structured learning &amp; technical qualifications.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl">
            The academic milestones and engineering journey shaping my software and AI/ML foundations.
          </p>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {timelineItems.map((item, idx) => (
            <FadeInUp key={idx} delay={idx * 0.04}>
              <div className="bento-card-hover rounded-2xl p-6 h-full flex flex-col">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="font-mono-tech text-xs text-zinc-400 bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-md">
                    {item.year}
                  </span>
                  {item.upcoming && (
                    <span className="font-mono-tech text-[10px] uppercase text-emerald-400 border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      Expected
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-zinc-100">{item.title}</h3>
                <p className="text-xs font-mono-tech text-zinc-400 mt-1 mb-4">{item.subtitle}</p>

                <div className="flex items-start gap-2 text-sm text-zinc-300 leading-relaxed mb-5 flex-1">
                  <span className="text-zinc-500 mt-0.5 shrink-0">→</span>
                  <span>{item.description}</span>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tech-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  )
}
