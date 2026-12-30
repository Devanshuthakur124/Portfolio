import { useEffect, useRef, useState } from 'react'
import { FadeInUp } from '../ui/Motion'

const stats = [
  { count: 50, suffix: '+', label: 'IEEE benchmark papers evaluated via Docly RAG', neon: false },
  { count: 96, suffix: '%', label: 'Verified RAG faithfulness score with ChromaDB', neon: true },
  { count: 9, suffix: '', label: 'Public repositories maintained on GitHub', neon: false },
  { count: 27, suffix: '', prefix: "'", label: 'Expected B.Tech CSE (AI & ML) graduation', neon: false },
]

function AnimatedCounter({ count, prefix = '', suffix = '' }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const ran = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !ran.current) {
          ran.current = true
          let cur = 0
          const step = Math.max(1, Math.ceil(count / 20))
          const timer = setInterval(() => {
            cur += step
            if (cur >= count) {
              setVal(count)
              clearInterval(timer)
            } else {
              setVal(cur)
            }
          }, 45)
          obs.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [count])

  return (
    <span ref={ref}>
      {prefix}
      {String(val).padStart(2, '0')}
      {suffix && <small>{suffix}</small>}
    </span>
  )
}

export default function About() {
  return (
    <section className="approach" id="about" data-theme="light">
      <div className="wrap">
        <div className="sec-label">
          <span>[00]</span> Approach
        </div>

        <p className="approach-lead">
          More than just writing code — turning complex AI &amp; backend ideas into practical products.
        </p>

        <div className="approach-cols">
          <FadeInUp>
            <p>
              I'm <strong>Devanshu Thakur</strong>, a Computer Science Engineering (AI &amp; ML) student who enjoys building software from first principles — from <strong>Tree-sitter &amp; Qdrant RAG pipelines</strong> to responsive React &amp; TypeScript interfaces.
            </p>
          </FadeInUp>
          <FadeInUp delay={0.1}>
            <p>
              Whether it's bridging Indian Sign Language accessibility with <strong>Groq Llama-3</strong>, automating REST APIs with Playwright sub-agents, or shipping <strong>Cognifyz full-stack RBAC &amp; Redis</strong> systems, I believe in learning by shipping real software.
            </p>
          </FadeInUp>
        </div>

        <div className="stats">
          {stats.map((s, idx) => (
            <FadeInUp key={idx} delay={idx * 0.08}>
              <div className={`stat ${s.neon ? 'stat-neon' : ''}`}>
                <div className="stat-num">
                  <AnimatedCounter count={s.count} prefix={s.prefix} suffix={s.suffix} />
                </div>
                <p>{s.label}</p>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  )
}
