import { ScrambleText } from '../PixelSprite'
import { FadeInUp } from '../ui/Motion'

const experiences = [
  {
    save: 'SAVE_03',
    period: '2025 — Present',
    badge: 'Research · AI Systems',
    current: true,
    role: 'AI/ML & Full-Stack Builder',
    company: 'Independent & Open Source',
    place: 'Amritsar / Remote',
    summary:
      'Building production-ready AI platforms and autonomous backend systems across 7+ public repositories.',
    points: [
      'Built ClearSpeak — bidirectional Indian Sign Language platform using real-time webcam gesture recognition and Groq Llama-3.',
      'Co-architected Docly Advanced RAG platform evaluating multi-column PDF retrieval across 50 IEEE papers (96.4% faithfulness).',
      'Engineered Dynamic API Engine using Django REST Framework & autonomous DOM sub-agents with Docker portability.',
    ],
    skills: ['Python', 'FastAPI', 'Django REST', 'React.js', 'ChromaDB', 'Docker'],
  },
  {
    save: 'SAVE_02',
    period: '2024',
    badge: 'Training · Web Dev',
    current: false,
    role: 'React.js Web Developer Trainee',
    company: 'Netmax Technologies',
    place: 'Certified Training',
    summary:
      'Completed structured full-stack frontend training focused on component architecture, state management, and modern React workflows.',
    points: [
      'Mastered React hooks, modular state patterns, Vite bundling, and responsive UI engineering.',
      'Applied frontend architecture directly into Dropix and ClearSpeak browser interfaces.',
    ],
    skills: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'Vite'],
  },
  {
    save: 'SAVE_01',
    period: '2024',
    badge: 'Training · AI/ML',
    current: false,
    role: 'AI Creators Fellow',
    company: 'MITS Academy & AGC Workshops',
    place: 'Technical Lead & Mentor',
    summary:
      'Trained in practical machine learning pipelines while leading campus coding workshops on Python automation and Django REST.',
    points: [
      'Trained Random Forest & Ridge Regression models over 100K+ MovieLens ratings with feature attribution analysis.',
      'Conducted campus sessions and workshops on Python automation and Django REST Framework at AGC.',
    ],
    skills: ['Machine Learning', 'Scikit-learn', 'Python', 'Django'],
  },
]

export default function Experience() {
  return (
    <section className="exp-section" id="experience" data-theme="dark">
      <div className="wrap exp-grid">
        {/* Sticky Left Column */}
        <div className="exp-side">
          <div className="sec-label">
            <span>[03]</span> Experience &amp; Training
          </div>
          <h2 className="sec-title">
            <ScrambleText text="Verified Journey." />
          </h2>
          <p className="sec-sub">
            Structured internships-ready training, open-source project engineering, and campus technical mentorship.
          </p>
        </div>

        {/* Right Timeline */}
        <div className="exp-list">
          <div className="exp-line" aria-hidden="true" />

          {experiences.map((exp, idx) => (
            <FadeInUp key={exp.save} delay={idx * 0.08}>
              <article className="job">
                <span className="job-node" aria-hidden="true" />

                <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-xs text-[#a39f8a]">
                  <span className="save">{exp.save}</span>
                  <span>{exp.period}</span>
                  <span className="border border-[#f6f3e4]/30 px-2 py-0.5 text-[11px]">
                    {exp.badge}
                  </span>
                  {exp.current && (
                    <span className="inline-flex items-center gap-1.5 text-[#3bff5b] uppercase text-[10px] font-bold">
                      <i className="blink" /> Active
                    </span>
                  )}
                </div>

                <h3 className="job-role">{exp.role}</h3>

                <div className="font-mono text-xs mb-4 text-[#f6f3e4]">
                  {exp.company} <span className="text-[#a39f8a]">· {exp.place}</span>
                </div>

                <p className="text-sm sm:text-base text-[#f6f3e4]/90 mb-4">{exp.summary}</p>

                <ul className="space-y-2 mb-5">
                  {exp.points.map((pt, i) => (
                    <li
                      key={i}
                      className="text-xs sm:text-sm text-[#a39f8a] pl-5 relative before:content-[''] before:w-2 before:h-2 before:bg-[#3bff5b] before:absolute before:left-0 before:top-1.5"
                    >
                      {pt}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {exp.skills.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[11px] border border-[#f6f3e4]/30 text-[#a39f8a] px-2 py-0.5"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  )
}
