import { motion } from 'framer-motion'
import { ExternalLink, Award } from 'lucide-react'
import { FadeInUp, StaggerContainer, StaggerItem } from '../ui/Motion'
import { certifications } from '../../data/certifications'

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 md:py-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-0 w-72 h-72 bg-primary/4 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <FadeInUp className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-primary" />
            <span className="text-primary text-sm font-medium tracking-widest uppercase">Certifications</span>
          </div>
          <h2 className="section-title">
            Learning{' '}
            <span className="gradient-text">Achievements.</span>
          </h2>
          <p className="section-subtitle">
            Certifications and credentials earned through continuous learning.
          </p>
        </FadeInUp>

        {/* Cert cards grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" staggerDelay={0.08}>
          {certifications.map((cert) => (
            <StaggerItem key={cert.id}>
              <motion.div
                className="glass-card p-6 rounded-2xl group relative overflow-hidden h-full flex flex-col"
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              >
                {/* Top glow line */}
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{
                    background: `linear-gradient(to right, transparent, ${cert.accentColor}60, transparent)`,
                  }}
                />

                {/* Issuer badge */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-heading font-bold text-sm shrink-0"
                    style={{
                      backgroundColor: `${cert.accentColor}15`,
                      border: `1px solid ${cert.accentColor}30`,
                      color: cert.accentColor,
                    }}
                  >
                    {cert.issuerLogo}
                  </div>
                  <div>
                    <p className="text-muted text-xs">{cert.issuer}</p>
                    {cert.date && (
                      <p className="text-muted/60 text-xs">{cert.date}</p>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-heading font-semibold text-white text-sm leading-snug mb-3 flex-grow">
                  {cert.title}
                </h3>

                {/* Description */}
                <p className="text-muted text-xs leading-relaxed mb-4">{cert.description}</p>

                {/* Credential link */}
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                  >
                    <ExternalLink size={12} />
                    View Credential
                  </a>
                ) : (
                  <div className="mt-auto flex items-center gap-1.5 text-xs text-muted/40">
                    <Award size={12} />
                    <span>Credential URL to be added</span>
                  </div>
                )}
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
