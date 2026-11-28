import { ArrowUp } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative w-full overflow-hidden bg-[#09090b] text-zinc-100 border-t border-white/[0.07]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 font-mono-tech text-[11px] uppercase tracking-[0.16em] leading-relaxed">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <strong className="block text-zinc-100 font-semibold">{personalInfo.name}</strong>
            <span className="text-zinc-500 block mt-1">
              AI/ML · Full-Stack
              <br />
              Amritsar, India
            </span>
          </div>

          {/* Navigation */}
          <nav aria-label="Navigation">
            <h3 className="text-zinc-500 mb-2">Navigation</h3>
            <ul className="space-y-1 text-zinc-300">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
              <li><a href="#skills" className="hover:text-white transition-colors">Skills</a></li>
              <li><a href="#resume" className="hover:text-white transition-colors">Resume</a></li>
            </ul>
          </nav>

          {/* Connect */}
          <nav aria-label="Connect">
            <h3 className="text-zinc-500 mb-2">Connect</h3>
            <ul className="space-y-1 text-zinc-300">
              <li>
                <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  LinkedIn
                </a>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <nav aria-label="Contact">
            <h3 className="text-zinc-500 mb-2">Contact</h3>
            <ul className="space-y-1 text-zinc-300">
              <li>
                <a href={`mailto:${personalInfo.social.email}`} className="hover:text-white transition-colors lowercase">
                  {personalInfo.social.email}
                </a>
              </li>
              <li className="pt-2">
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
                >
                  Back to top <ArrowUp size={12} />
                </button>
              </li>
            </ul>
          </nav>
        </div>

        {/* Giant subtle signature watermark */}
        <div className="mt-14 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono-tech text-[11px] text-zinc-500">
            © {year} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-mono-tech text-[11px] text-zinc-600">
            dev.sys // v2.6
          </p>
        </div>
      </div>
    </footer>
  )
}
