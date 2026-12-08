import { useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { skillCategories } from '../../data/skills'
import { PixelSprite, ScrambleText } from '../PixelSprite'

const spriteMap = {
  programming: 'terminal',
  frontend: 'screen',
  backend: 'server',
  database: 'db',
  'ai-ml': 'bot',
  tools: 'stack',
}

export default function Skills({
  activeKeyTool,
  muted,
  onToggleMute,
  onFocusTools,
  onHighlightTools,
}) {
  const [focusIdx, setFocusIdx] = useState(0)

  const handleRowEnter = (cat, idx) => {
    setFocusIdx(idx)
    onFocusTools?.(cat.skills.map((s) => s.name))
  }

  return (
    <section className="skills-section" id="skills" data-theme="dark">
      <div className="wrap skills-grid">
        {/* Left: Numbered Inventory Rows */}
        <div>
          <div className="mb-10">
            <div className="sec-label">
              <span>[02]</span> Skills Inventory
            </div>
            <h2 className="sec-title">
              <ScrambleText text="Stack & Tools." />
            </h2>
            <p className="sec-sub">
              Hover a domain or touch the 3D keyboard to light up matching skills across languages, full-stack, cloud, and AI/ML.
            </p>
          </div>

          <div
            className="skill-list"
            id="inventory"
            onMouseLeave={() => onFocusTools?.([])}
          >
            {skillCategories.map((cat, idx) => {
              const hasActiveKey = cat.skills.some((s) => s.name === activeKeyTool)
              return (
                <div
                  key={cat.id}
                  className={`skill-row ${focusIdx === idx || hasActiveKey ? 'is-focus' : ''}`}
                  onMouseEnter={() => handleRowEnter(cat, idx)}
                  onClick={() => handleRowEnter(cat, idx)}
                >
                  <span className="skill-idx">0{idx + 1}</span>
                  <div>
                    <h3 className="skill-name">
                      {cat.label}
                      <span className="slot-count">×{cat.skills.length}</span>
                    </h3>
                    <div className="tools">
                      {cat.skills.map((s) => (
                        <span
                          key={s.name}
                          className={`tool ${activeKeyTool === s.name ? 'is-lit' : ''}`}
                          onMouseEnter={() => onHighlightTools?.([s.name])}
                          onMouseLeave={() => onHighlightTools?.([])}
                        >
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="skill-sprite">
                    <PixelSprite name={spriteMap[cat.id] || 'terminal'} className="w-10 h-10" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right: Sticky Three.js 3D Keyboard Dock */}
        <div className="skills-right">
          <div className="kb-dock" id="kbDock">
            <div className="w-full flex items-center justify-between text-[11px] font-mono uppercase text-[#a39f8a] mb-auto">
              <span>35 KEYS · {skillCategories.length} AREAS</span>
              <button
                type="button"
                onClick={onToggleMute}
                className="inline-flex items-center gap-1.5 border border-[#f6f3e4]/30 px-2.5 py-1 hover:border-[#3bff5b] hover:text-[#3bff5b] transition-colors pointer-events-auto"
              >
                {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                SND: {muted ? 'OFF' : 'ON'}
              </button>
            </div>

            {/* The Three.js 3D Keyboard floats & docks directly inside this space */}
            <div className="h-[clamp(200px,54vw,340px)] w-full" aria-hidden="true" />

            <div className="w-full flex items-center justify-between mt-auto font-mono text-[11px] uppercase">
              <span className="text-[#a39f8a]">
                {activeKeyTool ? `KEY // ${activeKeyTool}` : 'HOVER KEYS TO INTERACT'}
              </span>
              <span className="text-[#3bff5b]">CLICK KEY FOR SOUND</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
