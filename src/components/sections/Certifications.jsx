import { ExternalLink, Award } from 'lucide-react'
import { FadeInUp } from '../ui/Motion'
import { certifications } from '../../data/certifications'

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 sm:py-32 relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <FadeInUp className="mb-14">
          <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-400">
            Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-100 leading-tight mt-3 mb-4">
            Certifications &amp; Learning.
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl">
            Verified courses, technical certifications, and platform achievements.
          </p>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, idx) => (
            <FadeInUp key={cert.id} delay={idx * 0.04}>
              <div className="bento-card-hover rounded-2xl p-6 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-tech text-xs font-bold px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/[0.08] text-zinc-200">
                    {cert.issuerLogo}
                  </span>
                  <span className="font-mono-tech text-[11px] text-zinc-500">{cert.issuer}</span>
                </div>

                <h3 className="text-base font-bold text-zinc-100 leading-snug mb-2 flex-1">
                  {cert.title}
                </h3>

                <p className="text-xs text-zinc-400 leading-relaxed mb-4">{cert.description}</p>

                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-zinc-200 hover:text-white mt-auto"
                  >
                    <ExternalLink size={12} /> View Credential
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-zinc-600 mt-auto">
                    <Award size={12} /> Verified Achievement
                  </div>
                )}
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  )
}
