import { useState, useEffect, useRef } from 'react'

const SPRITES = {
  bot: ['.....gg.....', '.....kk.....', '..kkkkkkkk..', '.kwwwwwwwwk.', '.kwkkwwkkwk.', 'kkwkgwwkgwkk', 'kkwwwwwwwwkk', '.kwwkkkkwwk.', '.kwwwwwwwwk.', '..kkkkkkkk..', '....kggk....', '...kkkkkk...'],
  route: ['............', '..kkk.......', '.kgggk......', '.kgwgk......', '..kgk.......', '...k........', '...k.....kkk', '...kkkk.kgggk', '......k.kgwgk', '......kkkkgk.', '..........k.', '............'],
  drop: ['.....kk.....', '....kggk....', '...kggggk...', '..kggggggk..', '..kgwggggk..', '.kgwggggggk.', '.kgwggggggk.', '.kggggggggk.', '.kggggggggk.', '..kggggggk..', '...kkkkkk...', '............'],
  chat: ['............', '.kkkkkkkkkk.', 'kwwwwwwwwwwk', 'kwwwwggwwwwk', 'kwwwwggwwwwk', 'kwwggggggwwk', 'kwwwggggwwwk', 'kwwwwggwwwwk', '.kkkkkkkkkk.', '..kk........', '.kk.........', '............'],
  school: ['......k.....', '......kgg...', '......k.....', '.....kkk....', '...kkkkkkk..', '..kkkkkkkkk.', '..kwkwkwkwk.', '..kkkkkkkkk.', '..kwkwkwkwk.', '..kkkkgkkkk.', '..kkkkgkkkk.', '.kkkkkkkkkkk'],
  trophy: ['............', '.kkkkkkkkkk.', 'kkggggggggkk', 'k.kggggggk.k', 'k.kgwggggk.k', '.kkggggggkk.', '...kggggk...', '....kggk....', '.....kk.....', '....kkkk....', '...kkkkkk...', '............'],
  cap: ['............', '.....kk.....', '...kkggkk...', '.kkggggggkk.', 'kggggggggggk', '.kkggggggkkk', '...kkkkkk..k', '...kwwwwk..k', '...kwwwwk.kk', '....kkkk....', '............', '............'],
  screen: ['............', 'kkkkkkkkkkkk', 'kggggggggggk', 'kgkkgggggggk', 'kggggkkkkggk', 'kgkkgggggggk', 'kggggggggggk', 'kkkkkkkkkkkk', '.....kk.....', '...kkkkkk...', '............', '............'],
  stack: ['............', '...kkkkkk...', '..kggggggk..', '...kkkkkk...', '..kwwwwwwk..', '...kkkkkk...', '..kggggggk..', '...kkkkkk...', '..kwwwwwwk..', '...kkkkkk...', '............', '............'],
  server: ['............', '.kkkkkkkkkk.', '.kwwwwwwggk.', '.kkkkkkkkkk.', '.kwwwwwwggk.', '.kkkkkkkkkk.', '.kwwwwwwggk.', '.kkkkkkkkkk.', '.....kk.....', '..kkkkkkkk..', '............', '............'],
  db: ['...kkkkkk...', '.kkggggggkk.', 'kgggggggggk.', 'kkkggggggkk.', 'kwwkkkkkkwk.', 'kwwwwwwwwwk.', 'kkkwwwwwwkk.', 'kggkkkkkkgk.', 'kgggggggggk.', '.kkggggggkk.', '...kkkkkk...', '............'],
  terminal: ['............', 'kkkkkkkkkkkk', 'kwkwkwkkkkkk', 'kkkkkkkkkkkk', 'kgkkkkkkkkkk', 'kkgkkkkkkkkk', 'kkkgkkkkkkkk', 'kkgkkkkkkkkk', 'kgkkkggggkkk', 'kkkkkkkkkkkk', '............', '............'],
  rocket: ['.....kk.....', '....kwwk....', '...kwwwwk...', '...kwggwk...', '...kwggwk...', '...kwwwwk...', '..kkwwwwkk..', '.kgkwwwwkgk.', '.kk.kkkk.kk.', '.....gg.....', '....g..g....', '............'],
}

const COLOR_CLASS = {
  k: 'fill-current',
  g: 'fill-[#3bff5b]',
  w: 'fill-white',
}

export function PixelSprite({ name, className = 'w-10 h-10' }) {
  const grid = SPRITES[name]
  if (!grid) return null

  const rects = []
  for (let y = 0; y < 12; y++) {
    const row = (grid[y] || '').slice(0, 12)
    for (let x = 0; x < row.length; x++) {
      const ch = row[x]
      if (ch !== '.' && ch !== ' ') {
        rects.push(
          <rect
            key={`${x}:${y}`}
            className={COLOR_CLASS[ch] || 'fill-current'}
            x={x}
            y={y}
            width="1.02"
            height="1.02"
          />
        )
      }
    }
  }

  return (
    <svg className={className} viewBox="0 0 12 12" aria-hidden="true" style={{ shapeRendering: 'crispEdges' }}>
      {rects}
    </svg>
  )
}

const CHARS = '█▓▒░<>/\\[]{}=+*#01'

export function ScrambleText({ text, duration = 700, className = '' }) {
  const [output, setOutput] = useState(text)
  const triggered = useRef(false)
  const elRef = useRef(null)

  useEffect(() => {
    const el = elRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true
          const start = performance.now()
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration)
            let res = ''
            for (let i = 0; i < text.length; i++) {
              const ch = text[i]
              if (ch === ' ' || i / text.length < p) res += ch
              else res += CHARS[Math.floor(Math.random() * CHARS.length)]
            }
            setOutput(res)
            if (p < 1) requestAnimationFrame(tick)
            else setOutput(text)
          }
          requestAnimationFrame(tick)
          obs.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [text, duration])

  return (
    <span ref={elRef} className={className}>
      {output}
    </span>
  )
}
