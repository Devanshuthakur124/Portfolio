import { BookOpen, Code, Lightbulb } from 'lucide-react'
import { FadeInUp } from '../ui/Motion'

const experienceCategories = [
  {
    id: 'training',
    icon: BookOpen,
    label: 'Online Training',
    items: [
      {
        title: 'Web Development with React.js',
        organization: 'Netmax Technologies',
        type: 'Training Program',
        description:
          'Completed structured training in React.js web development covering components, state management, hooks, and modern frontend interfaces.',
        tags: ['React.js', 'JavaScript', 'Web Development'],
      },
      {
        title: 'AI Creators Program',
        organization: 'MITS Academy',
        type: 'Training Program',
        description:
          'Participated in an AI-focused training program covering machine learning concepts, model workflows, and practical AI application development.',
        tags: ['Artificial Intelligence', 'Machine Learning', 'AI Applications'],
      },
    ],
  },
  {
    id: 'learning',
    icon: Lightbulb,
    label: 'Independent Learning',
    items: [
      {
        title: 'Cloud Computing',
        organization: 'NPTEL',
        type: 'Self-Paced Course',
        description:
          'Completed NPTEL Cloud Computing covering cloud architecture, IaaS/PaaS/SaaS service models, deployment strategies, and cloud-native engineering.',
        tags: ['Cloud Computing', 'Architecture', 'Deployment'],
      },
      {
        title: 'Microsoft Security & Azure',
        organization: 'Microsoft Learn',
        type: 'Self-Paced Learning',
        description:
          'Completed Microsoft Security Essentials and learning paths covering cybersecurity concepts, Azure fundamentals, and AI-powered protection.',
        tags: ['Cybersecurity', 'Azure', 'AI Security'],
      },
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <FadeInUp className="mb-12">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-400">
            Training &amp; Practice
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-100 leading-tight mt-3 mb-4">
            Experience &amp; Training.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl">
            Structured training programs, independent coursework, and hands-on engineering practice.
          </p>
        </FadeInUp>

        <FadeInUp className="mb-10">
          <div className="bento-card rounded-xl px-5 py-4 border-l-2 border-l-emerald-400 flex items-center gap-3">
            <Code size={16} className="text-emerald-400 shrink-0" />
            <p className="text-xs sm:text-sm text-zinc-300">
              <span className="text-white font-semibold">Open to Internships:</span> Actively seeking software engineering, full-stack, or AI/ML internship roles (Remote or On-Site).
            </p>
          </div>
        </FadeInUp>

        <div className="space-y-12">
          {experienceCategories.map((cat) => {
            const Icon = cat.icon
            return (
              <div key={cat.id}>
                <div className="flex items-center gap-2.5 mb-5">
                  <Icon size={16} className="text-zinc-400" />
                  <h3 className="font-mono-tech text-xs uppercase tracking-widest text-zinc-300">
                    {cat.label}
                  </h3>
                  <div className="flex-1 h-px bg-white/[0.06]" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {cat.items.map((item, idx) => (
                    <FadeInUp key={idx} delay={idx * 0.05}>
                      <div className="bento-card-hover rounded-2xl p-6 h-full flex flex-col">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div>
                            <h4 className="text-base font-bold text-zinc-100">{item.title}</h4>
                            <p className="text-xs text-zinc-400 mt-0.5">{item.organization}</p>
                          </div>
                          <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] text-zinc-300 shrink-0">
                            {item.type}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4 flex-1">
                          {item.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((t) => (
                            <span key={t} className="tech-pill">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </FadeInUp>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
