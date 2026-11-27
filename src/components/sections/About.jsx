import { motion } from 'framer-motion'
import { GraduationCap, Layers, Brain, Cpu } from 'lucide-react'
import { FadeInUp, StaggerContainer, StaggerItem, SlideIn } from '../ui/Motion'
import { personalInfo } from '../../data/personalInfo'

const infoCards = [
  {
    icon: GraduationCap,
    title: 'Education',
    value: 'B.Tech CSE, 2023–2027',
    sub: 'Amritsar College of Engineering & Technology',
    color: 'blue',
    accentColor: '#7295FF',
  },
  {
    icon: Layers,
    title: 'Development',
    value: 'Full-Stack Applications',
    sub: 'React · Node.js · Django · FastAPI',
    color: 'violet',
    accentColor: '#A78BFA',
  },
  {
    icon: Brain,
    title: 'Exploration',
    value: 'Artificial Intelligence & ML',
    sub: 'Machine Learning · LLM · Data Analysis',
    color: 'emerald',
    accentColor: '#10B981',
  },
  {
    icon: Cpu,
    title: 'Interests',
    value: 'Backend Engineering',
    sub: 'APIs · Cloud Technologies · Microservices',
    color: 'orange',
    accentColor: '#F97316',
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <FadeInUp className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-primary" />
            <span className="text-primary text-sm font-medium tracking-widest uppercase">About</span>
          </div>
          <h2 className="section-title">
            More Than Just{' '}
            <span className="gradient-text">Writing Code.</span>
          </h2>
        </FadeInUp>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Bio */}
          <SlideIn direction="left">
            <div className="space-y-6">
              {personalInfo.bio.split('\n\n').map((para, i) => (
                <p key={i} className="text-muted leading-relaxed text-base">
                  {para}
                </p>
              ))}

              <div className="pt-4">
                <motion.a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Connect on LinkedIn
                </motion.a>
              </div>
            </div>
          </SlideIn>

          {/* Right: Info cards grid */}
          <SlideIn direction="right">
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4" staggerDelay={0.1}>
              {infoCards.map((card) => {
                const Icon = card.icon
                return (
                  <StaggerItem key={card.title}>
                    <motion.div
                      className="glass-card p-5 rounded-2xl group cursor-default"
                      whileHover={{ y: -4, scale: 1.02 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                        style={{ backgroundColor: `${card.accentColor}15`, border: `1px solid ${card.accentColor}30` }}
                      >
                        <Icon size={18} style={{ color: card.accentColor }} />
                      </div>
                      <p className="text-xs text-muted mb-1 tracking-wide uppercase">{card.title}</p>
                      <p className="font-heading font-semibold text-white text-sm mb-1">{card.value}</p>
                      <p className="text-muted text-xs leading-relaxed">{card.sub}</p>
                    </motion.div>
                  </StaggerItem>
                )
              })}
            </StaggerContainer>
          </SlideIn>
        </div>
      </div>
    </section>
  )
}
