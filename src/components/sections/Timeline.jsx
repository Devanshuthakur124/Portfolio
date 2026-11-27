import { motion } from 'framer-motion'
import { GraduationCap, Code, Globe, Server, Brain, Layers, Cloud, Award } from 'lucide-react'
import { FadeInUp } from '../ui/Motion'
import { timelineItems } from '../../data/timeline'

const iconMap = { GraduationCap, Code, Globe, Server, Brain, Layers, Cloud, Award }

const colorMap = {
  blue: { accent: '#7295FF', bg: 'rgba(114,149,255,0.1)', border: 'rgba(114,149,255,0.25)' },
  violet: { accent: '#A78BFA', bg: 'rgba(167,139,250,0.1)', border: 'rgba(167,139,250,0.25)' },
  emerald: { accent: '#10B981', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' },
  orange: { accent: '#F97316', bg: 'rgba(249,115,22,0.1)', border: 'rgba(249,115,22,0.25)' },
  pink: { accent: '#EC4899', bg: 'rgba(236,72,153,0.1)', border: 'rgba(236,72,153,0.25)' },
  cyan: { accent: '#06B6D4', bg: 'rgba(6,182,212,0.1)', border: 'rgba(6,182,212,0.25)' },
}

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-24 md:py-32">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-72 h-72 bg-secondary/4 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <FadeInUp className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-primary" />
            <span className="text-primary text-sm font-medium tracking-widest uppercase">Journey</span>
          </div>
          <h2 className="section-title">
            Learning{' '}
            <span className="gradient-text">Timeline.</span>
          </h2>
          <p className="section-subtitle">
            From programming fundamentals to AI-powered full-stack applications.
          </p>
        </FadeInUp>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px timeline-line md:left-1/2 md:-ml-px" />

          <div className="space-y-10">
            {timelineItems.map((item, index) => {
              const Icon = iconMap[item.icon] || Code
              const color = colorMap[item.color] || colorMap.blue
              const isLeft = index % 2 === 0

              return (
                <motion.div
                  key={index}
                  className={`relative flex gap-8 md:gap-0 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 md:left-1/2 top-6 w-3 h-3 rounded-full -translate-x-1.5 md:-translate-x-1.5 z-10 flex items-center justify-center"
                    style={{ backgroundColor: color.accent, boxShadow: `0 0 10px ${color.accent}60` }}
                  />

                  {/* Content side */}
                  <div className={`ml-16 md:ml-0 w-full md:w-5/12 ${isLeft ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}>
                    <motion.div
                      className="glass-card p-5 rounded-2xl relative overflow-hidden"
                      whileHover={{ y: -3, scale: 1.01 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    >
                      {/* Upcoming badge */}
                      {item.upcoming && (
                        <div className="absolute top-3 right-3">
                          <span className="text-xs px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">
                            Expected
                          </span>
                        </div>
                      )}

                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{ backgroundColor: color.bg, border: `1px solid ${color.border}` }}
                        >
                          <Icon size={15} style={{ color: color.accent }} />
                        </div>
                        <div>
                          <span className="font-heading font-bold text-sm" style={{ color: color.accent }}>
                            {item.year}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-heading font-semibold text-white text-base mb-1">{item.title}</h3>
                      <p className="text-muted text-xs mb-2">{item.subtitle}</p>
                      <p className="text-muted text-xs leading-relaxed mb-3">{item.description}</p>

                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map(tag => (
                          <span key={tag} className="tech-pill text-xs">{tag}</span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
