import { useState, useRef, useCallback } from 'react'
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

const keyBoardRows = [
  ['1', '2', '3', '4', '5', '6'],
  ['Q', 'W', 'E', 'R', 'T', 'Y'],
  ['A', 'S', 'D', 'F', 'G', 'H'],
  ['Z', 'X', 'C', 'V', 'B', 'N'],
]

export default function Skills() {
  const [focusIdx, setFocusIdx] = useState(0)
  const [litTool, setLitTool] = useState(null)
  const [muted, setMuted] = useState(false)
  const audioRef = useRef(null)

  const flatSkills = skillCategories.flatMap((cat, cIdx) =>
    cat.skills.map((s) => ({ name: s.name, catIdx: cIdx }))
  )

  const playClick = useCallback(
    (freq = 440) => {
      if (muted) return
      try {
        if (!audioRef.current) {
          const Ctx = window.AudioContext || window.webkitAudioContext
          if (!Ctx) return
          audioRef.current = new Ctx()
        }
        const ctx = audioRef.current
        if (ctx.state === 'suspended') ctx.resume()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'square'
        osc.frequency.setValueAtTime(freq, ctx.currentTime)
        gain.gain.setValueAtTime(0.06, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start()
        osc.stop(ctx.currentTime + 0.09)
      } catch {
        // Ignore audio block
      }
    },
    [muted]
  )

  const activeCategory = skillCategories[focusIdx] || skillCategories[0]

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
              Hover a domain or press keys in the keyboard dock to inspect tools across programming, full-stack, databases, and AI/ML.
            </p>
          </div>

          <div className="skill-list" id="inventory">
            {skillCategories.map((cat, idx) => (
              <div
                key={cat.id}
                className={`skill-row ${focusIdx === idx ? 'is-focus' : ''}`}
                onMouseEnter={() => {
                  setFocusIdx(idx)
                  playClick(320 + idx * 60)
                }}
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
                        className={`tool ${litTool === s.name ? 'is-lit' : ''}`}
                        onMouseEnter={() => {
                          setLitTool(s.name)
                          playClick(520)
                        }}
                        onMouseLeave={() => setLitTool(null)}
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
            ))}
          </div>
        </div>

        {/* Right: Retro Keyboard Dock */}
        <div>
          <div className="kb-dock" id="kbDock">
            <div className="w-full flex items-center justify-between mb-6 text-[11px] font-mono uppercase text-[#a39f8a]">
              <span>24 keys · {skillCategories.length} areas</span>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="inline-flex items-center gap-1.5 border border-[#f6f3e4]/30 px-2.5 py-1 hover:border-[#3bff5b] hover:text-[#3bff5b] transition-colors"
              >
                {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                SND: {muted ? 'OFF' : 'ON'}
              </button>
            </div>

            {/* Active Skill Display */}
            <div className="text-center mb-6">
              <span className="font-mono text-xs uppercase text-[#a39f8a] block">
                ACTIVE DOMAIN // {activeCategory.label}
              </span>
              <div className="px-font text-3xl sm:text-4xl text-[#3bff5b] mt-1 min-h-[40px]">
                {litTool || activeCategory.skills[0]?.name}
              </div>
            </div>

            {/* Interactive Mechanical Key Grid */}
            <div className="bg-[#161613] border-2 border-[#f6f3e4]/25 p-4 shadow-[8px_8px_0_#3bff5b] w-full max-w-md">
              <div className="space-y-2">
                {keyBoardRows.map((row, rIdx) => (
                  <div key={rIdx} className="grid grid-cols-6 gap-2">
                    {row.map((keyLabel, kIdx) => {
                      const flatIdx = rIdx * 6 + kIdx
                      const mapped = flatSkills[flatIdx % flatSkills.length]
                      const isInFocusCat = mapped.catIdx === focusIdx
                      const isLit = litTool === mapped.name

                      return (
                        <button
                          key={keyLabel}
                          type="button"
                          onMouseEnter={() => {
                            setFocusIdx(mapped.catIdx)
                            setLitTool(mapped.name)
                            playClick(300 + flatIdx * 32)
                          }}
                          onClick={() => {
                            setFocusIdx(mapped.catIdx)
                            setLitTool(mapped.name)
                            playClick(360 + flatIdx * 32)
                          }}
                          title={mapped.name}
                          className={`aspect-square border-2 font-mono text-xs font-bold flex flex-col items-center justify-center transition-all select-none ${
                            isLit
                              ? 'bg-[#3bff5b] text-[#0b0b09] border-[#3bff5b] translate-y-[2px]'
                              : isInFocusCat
                              ? 'bg-[#24241f] text-[#3bff5b] border-[#3bff5b]'
                              : 'bg-[#0b0b09] text-[#f6f3e4]/75 border-[#f6f3e4]/25 hover:border-[#3bff5b]'
                          }`}
                        >
                          <span>{keyLabel}</span>
                          <span className="text-[8px] opacity-60 truncate max-w-[90%]">
                            {mapped.name.split(' ')[0]}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full text-right mt-6 font-mono text-[11px] uppercase text-[#3bff5b]">
              Hover or tap a key to highlight
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
