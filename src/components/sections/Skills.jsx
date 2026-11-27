import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Code2, Boxes, Cpu, Cloud, Sparkles } from 'lucide-react'
import { FadeInUp } from '../ui/Motion'
import { skillCategories } from '../../data/skills'

// 24-key 3D Isometric Keyboard mapped to Devanshu's real skills + musical frequencies
const keyboardRows = [
  [
    { key: '1', skill: 'React.js', color: '#00E5FF', textDark: true, devicon: 'devicon-react-original', freq: 261.63 },
    { key: '2', skill: 'Postman', color: '#FF3D00', devicon: 'devicon-postman-plain', freq: 293.66 },
    { key: '3', skill: 'FastAPI', color: '#009688', devicon: 'devicon-fastapi-plain', freq: 329.63 },
    { key: '4', skill: 'MongoDB', color: '#00E676', textDark: true, devicon: 'devicon-mongodb-plain', freq: 349.23 },
    { key: '5', skill: 'Django REST', color: '#092E20', devicon: 'devicon-django-plain', freq: 392.00 },
    { key: '6', skill: 'Vite', color: '#646CFF', devicon: 'devicon-vitejs-plain', freq: 440.00 },
  ],
  [
    { key: 'q', skill: 'C / C++', color: '#2979FF', devicon: 'devicon-cplusplus-plain', freq: 493.88 },
    { key: 'w', skill: 'Python', color: '#FFAB00', textDark: true, devicon: 'devicon-python-plain', freq: 523.25 },
    { key: 'e', skill: 'Java', color: '#F50057', devicon: 'devicon-java-plain', freq: 587.33 },
    { key: 'r', skill: 'Node.js', color: '#339933', devicon: 'devicon-nodejs-plain', freq: 659.25 },
    { key: 't', skill: 'JavaScript', color: '#AEEA00', textDark: true, devicon: 'devicon-javascript-plain', freq: 698.46 },
    { key: 'y', skill: 'HTML5', color: '#FF5252', devicon: 'devicon-html5-plain', freq: 783.99 },
  ],
  [
    { key: 'a', skill: 'CSS3', color: '#00B0FF', devicon: 'devicon-css3-plain', freq: 880.00 },
    { key: 's', skill: 'Express.js', color: '#374151', devicon: 'devicon-express-original', freq: 987.77 },
    { key: 'd', skill: 'SQL', color: '#3D5AFE', devicon: 'devicon-mysql-plain', freq: 1046.50 },
    { key: 'f', skill: 'Pandas', color: '#AA00FF', devicon: 'devicon-pandas-plain', freq: 1174.66 },
    { key: 'g', skill: 'NumPy', color: '#18FFFF', textDark: true, devicon: 'devicon-numpy-plain', freq: 1318.51 },
    { key: 'h', skill: 'Data Analysis', color: '#FF9100', textDark: true, lucide: Cpu, freq: 1396.91 },
  ],
  [
    { key: 'z', skill: 'Scikit-learn / ML', color: '#FF6D00', devicon: 'devicon-scikitlearn-plain', freq: 1567.98 },
    { key: 'x', skill: 'Git & GitHub', color: '#DD2C00', devicon: 'devicon-git-plain', freq: 1760.00 },
    { key: 'c', skill: 'Random Forest', color: '#64DD17', textDark: true, lucide: Boxes, freq: 1975.53 },
    { key: 'v', skill: 'VS Code', color: '#00B8D4', devicon: 'devicon-vscode-plain', freq: 2093.00 },
    { key: 'b', skill: 'Groq API & LLMs', color: '#C51162', lucide: Brain, freq: 2349.32 },
    { key: 'n', skill: 'Cloud & Render', color: '#FFC400', textDark: true, lucide: Cloud, freq: 2637.02 },
  ],
]

const allKeys = keyboardRows.flat()

export default function Skills() {
  const [activeKey, setActiveKey] = useState(null)
  const [activeSkill, setActiveSkill] = useState('Hover or press a key')
  const [rotation, setRotation] = useState({ x: 58, z: -42 })
  const [showList, setShowList] = useState(false)

  const draggingRef = useRef(false)
  const prevMouseRef = useRef({ x: 0, y: 0 })
  const audioCtxRef = useRef(null)

  const playNote = useCallback((freq) => {
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext
        if (!AudioCtx) return
        audioCtxRef.current = new AudioCtx()
      }
      const ctx = audioCtxRef.current
      if (ctx.state === 'suspended') ctx.resume()

      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, ctx.currentTime)
      gain.gain.setValueAtTime(0.25, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + 0.45)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 0.5)
    } catch {
      // Ignore audio errors if blocked before user gesture
    }
  }, [])

  const triggerKey = useCallback(
    (item) => {
      setActiveKey(item.key)
      setActiveSkill(item.skill)
      playNote(item.freq)
    },
    [playNote]
  )

  const releaseKey = useCallback(() => {
    setActiveKey(null)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.repeat || ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return
      const found = allKeys.find((k) => k.key === e.key.toLowerCase())
      if (found) triggerKey(found)
    }
    const onKeyUp = (e) => {
      const found = allKeys.find((k) => k.key === e.key.toLowerCase())
      if (found) releaseKey()
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [triggerKey, releaseKey])

  // 360-degree drag to rotate keyboard
  useEffect(() => {
    const onMouseMove = (e) => {
      if (!draggingRef.current) return
      const dx = e.clientX - prevMouseRef.current.x
      const dy = e.clientY - prevMouseRef.current.y
      prevMouseRef.current = { x: e.clientX, y: e.clientY }
      setRotation((r) => ({ x: r.x - dy * 0.45, z: r.z + dx * 0.45 }))
    }
    const onMouseUp = () => {
      draggingRef.current = false
    }
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [])

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <FadeInUp className="text-center mb-6">
          <h2 className="section-title">Technical Skills</h2>
          <p className="text-primary text-base sm:text-lg mt-3 font-medium">
            (hint: press a key, hover, or drag to rotate 3D keyboard)
          </p>
        </FadeInUp>

        {/* Active skill display */}
        <div className="min-h-[60px] flex items-center justify-center mb-6">
          <motion.div
            key={activeSkill}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="font-heading text-3xl sm:text-4xl font-extrabold gradient-text text-center"
          >
            {activeSkill}
          </motion.div>
        </div>

        {/* 3D Isometric Keyboard */}
        <div
          className="keyboard-stage"
          onMouseDown={(e) => {
            if (e.target.closest('.iso-key')) return
            draggingRef.current = true
            prevMouseRef.current = { x: e.clientX, y: e.clientY }
          }}
        >
          <div
            className="isometric-keyboard"
            style={{
              transform: `rotateX(${rotation.x}deg) rotateZ(${rotation.z}deg)`,
            }}
          >
            {keyboardRows.map((row, rIdx) => (
              <div key={rIdx} className="iso-row">
                {row.map((item) => {
                  const IconComp = item.lucide
                  const isActive = activeKey === item.key
                  return (
                    <div
                      key={item.key}
                      className={`iso-key ${isActive ? 'active' : ''}`}
                      style={{
                        '--key-color': item.color,
                        color: item.textDark ? '#0f172a' : '#ffffff',
                      }}
                      onMouseEnter={() => triggerKey(item)}
                      onMouseDown={() => triggerKey(item)}
                      onMouseUp={releaseKey}
                      onMouseLeave={releaseKey}
                      title={`${item.skill} (Key: ${item.key.toUpperCase()})`}
                    >
                      {item.devicon ? (
                        <i className={item.devicon} style={{ fontSize: '2.5rem' }} />
                      ) : IconComp ? (
                        <IconComp size={36} />
                      ) : (
                        <Code2 size={36} />
                      )}
                      <span className="absolute bottom-1.5 right-2 text-[10px] opacity-60 uppercase font-mono">
                        {item.key}
                      </span>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Toggle for categorized list view */}
        <div className="text-center mt-8">
          <button
            onClick={() => setShowList((v) => !v)}
            className="btn-ghost text-xs py-2 px-4 inline-flex items-center gap-2"
          >
            <Sparkles size={14} className="text-primary" />
            {showList ? 'Hide Categorized Overview' : 'View Categorized Skill Overview'}
          </button>
        </div>

        <AnimatePresence>
          {showList && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mt-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {skillCategories.map((cat) => (
                  <div key={cat.id} className="glass-card p-5">
                    <h3
                      className="font-heading font-semibold text-sm mb-3"
                      style={{ color: cat.accentColor }}
                    >
                      {cat.label}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((s) => (
                        <span key={s.name} className="tech-pill">
                          {s.icon} {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
