import { motion } from 'framer-motion'
import { Briefcase, BookOpen, Code, Lightbulb } from 'lucide-react'
import { FadeInUp } from '../ui/Motion'

const experienceCategories = [
  {
    id: 'training',
    icon: BookOpen,
    label: 'Online Training',
    color: '#7295FF',
    items: [
      {
        title: 'Web Development with React.js',
        organization: 'Netmax Technologies',
        type: 'Training Program',
        description: 'Completed structured training in React.js-based web development covering components, state management, hooks, and building production-ready interfaces.',
        tags: ['React.js', 'JavaScript', 'Web Development'],
        period: '', // Add dates if available
      },
      {
        title: 'AI Creators Program',
        organization: 'MITS Academy',
        type: 'Training Program',
        description: 'Participated in an AI-focused training program covering machine learning concepts, AI application development, and practical AI creation skills.',
        tags: ['Artificial Intelligence', 'Machine Learning', 'AI Applications'],
        period: '',
      },
    ],
  },
  {
    id: 'projects',
    icon: Code,
    label: 'Project Experience',
    color: '#A78BFA',
    items: [
      {
        title: 'ClearSpeak — Accessibility Platform',
        organization: 'Independent Project',
        type: 'Full-Stack Project',
        description: 'Built a bidirectional Indian Sign Language platform using computer vision, real-time gesture recognition, and Groq LLaMA-3 integration. Browser-based, no hardware required.',
        tags: ['Python', 'Computer Vision', 'Groq AI', 'JavaScript'],
        period: '2025',
      },
      {
        title: 'API Engine — Backend Automation',
        organization: 'Independent Project',
        type: 'Backend Project',
        description: 'Developed a proof-of-concept Django REST Framework application that navigates and analyzes public websites and serves extracted content as dynamic API endpoints.',
        tags: ['Django REST', 'Python', 'API Development'],
        period: '2025',
      },
      {
        title: 'Dropix — Cloud Storage Platform',
        organization: 'Independent Project',
        type: 'Full-Stack Project',
        description: 'Designed and developed a full-stack microservices-based cloud storage system featuring secure file management, analytics, and shareable file links.',
        tags: ['React.js', 'Node.js', 'FastAPI', 'SQL'],
        period: '2025',
      },
      {
        title: 'Movie Rating Prediction',
        organization: 'Academic Project',
        type: 'ML Project',
        description: 'Analyzed MovieLens dataset (100K+ ratings) and built a Random Forest Regressor to predict ratings on a 0.5–5.0 scale, with feature attribution and model evaluation.',
        tags: ['Python', 'scikit-learn', 'Data Science'],
        period: '2024',
      },
    ],
  },
  {
    id: 'learning',
    icon: Lightbulb,
    label: 'Independent Learning',
    color: '#10B981',
    items: [
      {
        title: 'Cloud Computing',
        organization: 'NPTEL',
        type: 'Self-Paced Course',
        description: 'Completed NPTEL Cloud Computing course covering cloud architecture, service models (IaaS, PaaS, SaaS), deployment strategies, and cloud-native development.',
        tags: ['Cloud Computing', 'AWS', 'Architecture'],
        period: '',
      },
      {
        title: 'Microsoft Security & Azure',
        organization: 'Microsoft Learn',
        type: 'Self-Paced Learning',
        description: 'Completed Microsoft Security Essentials and multiple Microsoft learning paths covering security concepts, Azure fundamentals, and AI-powered protection.',
        tags: ['Cybersecurity', 'Azure', 'AI Security'],
        period: '',
      },
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <FadeInUp className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-primary" />
            <span className="text-primary text-sm font-medium tracking-widest uppercase">Experience</span>
          </div>
          <h2 className="section-title">
            Professional{' '}
            <span className="gradient-text">Journey.</span>
          </h2>
          <p className="section-subtitle">
            Training, project work, and continuous learning that shape my expertise.
          </p>
        </FadeInUp>

        {/* Note */}
        <FadeInUp delay={0.1} className="mb-12">
          <div className="glass-card px-5 py-4 rounded-xl border-l-2 border-primary/60 max-w-2xl">
            <p className="text-muted text-sm">
              <span className="text-white font-medium">Currently seeking internship opportunities</span> in AI/ML, Full-Stack Development, or Backend Engineering. Open to both remote and on-site positions.
            </p>
          </div>
        </FadeInUp>

        {/* Experience categories */}
        <div className="space-y-14">
          {experienceCategories.map((category, catIdx) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: catIdx * 0.1, duration: 0.6 }}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${category.color}15`, border: `1px solid ${category.color}30` }}
                  >
                    <Icon size={16} style={{ color: category.color }} />
                  </div>
                  <h3 className="font-heading font-semibold text-white">{category.label}</h3>
                  <div className="flex-grow h-px bg-white/5" />
                </div>

                {/* Items */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pl-0 md:pl-12">
                  {category.items.map((item, i) => (
                    <motion.div
                      key={i}
                      className="glass-card p-5 rounded-xl"
                      whileHover={{ y: -3 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-heading font-semibold text-white text-sm">{item.title}</h4>
                          <p className="text-muted text-xs mt-0.5">{item.organization}</p>
                        </div>
                        <div className="text-right shrink-0 ml-4">
                          <span
                            className="text-xs px-2 py-0.5 rounded-md"
                            style={{ backgroundColor: `${category.color}15`, color: category.color }}
                          >
                            {item.type}
                          </span>
                          {item.period && (
                            <p className="text-muted/50 text-xs mt-1">{item.period}</p>
                          )}
                        </div>
                      </div>

                      <p className="text-muted text-xs leading-relaxed mb-3">{item.description}</p>

                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map(tag => (
                          <span key={tag} className="tech-pill text-xs">{tag}</span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
