import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { Mail, FileText } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'
import { PixelSprite } from './PixelSprite'

const words = ['EAT,', 'SLEEP,', 'BUILD,', 'REPEAT.']

export default function Footer() {
  return (
    <footer className="foot" data-theme="dark">
      <div className="wrap">
        {/* Giant Stacked Typography + Pixel Anchor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 pb-10">
          <div className="lg:col-span-8 foot-words" aria-label="Eat, sleep, build, repeat.">
            {words.map((w) => (
              <span
                key={w}
                className={w.startsWith('BUILD') ? 'text-[#3bff5b] w-fit' : 'w-fit'}
              >
                {w}
              </span>
            ))}
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center gap-3">
            <div className="w-36 h-36 border-2 border-[#f6f3e4]/25 bg-[#161613] grid place-items-center shadow-[8px_8px_0_#3bff5b]">
              <PixelSprite name="rocket" className="w-20 h-20" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#a39f8a]">
              sys://end_of_transmission
            </span>
          </div>
        </div>

        {/* Social Icon Square Bar */}
        <div className="flex flex-wrap items-center gap-5 py-6">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#a39f8a]">
            Connect
          </span>

          <div className="flex flex-wrap gap-3">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-sq"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
              <span>GitHub · Devanshuthakur124</span>
            </a>

            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-sq"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
              <span>LinkedIn · devanshuthakur124</span>
            </a>

            <a
              href={`mailto:${personalInfo.social.email}`}
              className="social-sq"
              aria-label="Email"
            >
              <Mail size={20} />
              <span>Email · {personalInfo.social.email}</span>
            </a>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-sq"
              aria-label="Resume PDF"
            >
              <FileText size={20} />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>

        {/* Bottom Credit Bar */}
        <div className="border-t border-[#f6f3e4]/15 font-mono text-xs text-[#a39f8a] flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-8">
          <span className="text-[#3bff5b] font-bold uppercase tracking-wider">
            Designed &amp; developed by {personalInfo.name}
          </span>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`tel:${personalInfo.social.phone.replace(/\s+/g, '')}`}
              className="text-[#f6f3e4] hover:text-[#3bff5b] transition-colors"
            >
              {personalInfo.social.phone}
            </a>
            <a
              href={`mailto:${personalInfo.social.email}`}
              className="text-[#f6f3e4] hover:text-[#3bff5b] transition-colors"
            >
              {personalInfo.social.email}
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-[#f6f3e4] hover:text-[#3bff5b] transition-colors"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
