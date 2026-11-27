import { Mail, Heart } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { personalInfo } from '../data/personalInfo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 bg-surface/30 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <span className="font-heading font-bold text-white">
              Devanshu<span className="text-primary">.</span>
            </span>
            <p className="text-muted text-sm mt-1">
              AI/ML Enthusiast · Full-Stack Developer
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {[
              { href: personalInfo.social.github, icon: FaGithub, label: 'GitHub' },
              { href: personalInfo.social.linkedin, icon: FaLinkedin, label: 'LinkedIn' },
              { href: `mailto:${personalInfo.social.email}`, icon: Mail, label: 'Email' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-muted hover:text-white hover:border-primary/30 transition-all duration-200"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-muted text-sm flex items-center gap-1">
            © {year} Devanshu Thakur. Built with
            <Heart size={12} className="text-primary fill-primary mx-0.5" />
            &amp; React.
          </p>
        </div>
      </div>
    </footer>
  )
}
