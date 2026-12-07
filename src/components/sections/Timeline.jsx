import { certifications } from '../../data/certifications'
import { personalInfo } from '../../data/personalInfo'
import { PixelSprite, ScrambleText } from '../PixelSprite'
import { FadeInUp } from '../ui/Motion'

export default function Timeline() {
  return (
    <section className="edu-section" id="education" data-theme="light">
      <div className="wrap">
        <div className="mb-12">
          <div className="sec-label">
            <span>[04]</span> Education &amp; Credentials
          </div>
          <h2 className="sec-title">
            <ScrambleText text="Academic & Unlocked." />
          </h2>
          <p className="sec-sub">
            Computer Science Engineering foundation paired with verified certifications across Cloud, AI, Security, and Full-Stack Web Development.
          </p>
        </div>

        <div className="edu-row">
          {/* Left: Degree Card */}
          <FadeInUp>
            <div className="flex flex-col gap-4 h-full">
              <div className="flex items-center justify-between">
                <span className="ach-label">Education</span>
                <span className="font-mono text-xs text-[#5d5843]">B.Tech CSE</span>
              </div>

              <article className="ach flex-1 flex flex-col justify-between gap-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="w-16 h-16 shrink-0">
                    <PixelSprite name="cap" className="w-16 h-16" />
                  </div>
                  <span className="font-mono text-xs border-2 border-[#0b0b09] bg-[#fff4c2] px-2.5 py-1 font-semibold">
                    {personalInfo.education.period}
                  </span>
                </div>

                <div>
                  <h3 className="px-font text-3xl sm:text-4xl leading-none mb-2">
                    {personalInfo.education.degree}
                  </h3>
                  <p className="text-sm font-semibold text-[#24241f]">
                    {personalInfo.education.institution}
                  </p>
                  <p className="text-sm text-[#5d5843] mt-3 leading-relaxed">
                    Building core foundations in Data Structures &amp; Algorithms, DBMS, Operating Systems, AI/ML pipelines, and Cloud Architecture.
                  </p>
                </div>

                {/* Pixel Progress Bar */}
                <div className="pt-4 border-t-2 border-dashed border-[#0b0b09]/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[11px] uppercase font-bold text-[#5d5843]">
                      Degree Progress
                    </span>
                    <span className="px-font text-2xl">2023 → 2027</span>
                  </div>
                  <div className="blocks" aria-hidden="true">
                    {Array.from({ length: 20 }).map((_, idx) => (
                      <i key={idx} className={idx < 14 ? 'on' : ''} />
                    ))}
                  </div>
                </div>
              </article>
            </div>
          </FadeInUp>

          {/* Right: Certifications & Achievements Unlocked */}
          <FadeInUp delay={0.1}>
            <div className="flex flex-col gap-4 h-full">
              <div className="flex items-center justify-between">
                <span className="ach-label">Certifications Unlocked</span>
                <span className="font-mono text-xs text-[#5d5843]">
                  0{certifications.length} verified
                </span>
              </div>

              <article className="ach flex-1 divide-y-2 divide-dashed divide-[#0b0b09]/15">
                {certifications.slice(0, 6).map((cert, idx) => (
                  <div
                    key={cert.id}
                    className={`flex items-start gap-4 ${idx === 0 ? 'pb-4' : 'py-4'} ${
                      idx === 5 ? 'pb-0' : ''
                    }`}
                  >
                    <div className="w-11 h-11 shrink-0">
                      <PixelSprite
                        name={idx % 2 === 0 ? 'trophy' : 'school'}
                        className="w-11 h-11"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="ach-year">{cert.issuerLogo}</span>
                        <span className="font-mono text-xs text-[#5d5843]">{cert.issuer}</span>
                      </div>
                      <h4 className="px-font text-xl sm:text-2xl leading-tight">{cert.title}</h4>
                      <p className="text-xs text-[#5d5843] mt-1 leading-relaxed">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                ))}
              </article>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  )
}
