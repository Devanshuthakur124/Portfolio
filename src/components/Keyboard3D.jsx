import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// 35 keys (5 rows x 7 columns) tailored to Devanshu Thakur's stack
export const KEY_DEFS = [
  // Row 0
  { tool: 'React.js', text: '⚛', sub: 'REACT', cap: '#61DAFB', icon: 'react' },
  { tool: 'Python', text: 'PY', sub: 'PYTHON', cap: '#FFE98A' },
  { tool: 'Java', text: 'JAVA', cap: '#EA580C' },
  { tool: 'JavaScript', text: 'JS', cap: '#F7DF1E' },
  { tool: 'HTML5', text: '5', sub: 'HTML', cap: '#E34F26' },
  { tool: 'CSS3', text: '3', sub: 'CSS', cap: '#2563EB' },
  { tool: 'Tailwind', text: '≈', sub: 'TW', cap: '#06B6D4' },
  // Row 1
  { tool: 'FastAPI', text: '⚡', sub: 'FASTAPI', cap: '#FFFFFF' },
  { tool: 'Django REST', text: 'DJ', sub: 'REST', cap: '#166534' },
  { tool: 'Node.js', text: 'JS', sub: 'NODE', cap: '#2E7D32' },
  { tool: 'Express.js', text: 'EJ', cap: '#3BFF5B' },
  { tool: 'REST APIs', text: 'REST', cap: '#3BFF5B' },
  { tool: 'Playwright', text: 'PW', sub: 'TEST', cap: '#FFF4C2' },
  { tool: 'JWT Auth', text: 'JWT', cap: '#111110' },
  // Row 2
  { tool: 'RAG', text: 'RAG', cap: '#111110' },
  { tool: 'ChromaDB', text: 'CHR', sub: 'VEC', cap: '#7C3AED' },
  { tool: 'Groq LPU', text: 'GRQ', sub: 'LPU', cap: '#3BFF5B' },
  { tool: 'Qdrant', text: 'QDR', sub: 'VEC', cap: '#2563EB' },
  { tool: 'Scikit-learn', text: 'ML', sub: 'SKL', cap: '#F59E0B' },
  { tool: 'Tree-sitter', text: 'AST', sub: 'TREE', cap: '#6D28D9' },
  { tool: 'Random Forest', text: 'RF', cap: '#0D9488' },
  // Row 3
  { tool: 'MongoDB', text: '🍃', sub: 'MONGO', cap: '#16A34A' },
  { tool: 'PostgreSQL', text: 'PG', sub: 'PSQL', cap: '#3B82F6' },
  { tool: 'MySQL', text: 'SQL', cap: '#0F3D5E' },
  { tool: 'SQLite', text: 'LITE', cap: '#FFF4C2' },
  { tool: 'Firebase', text: '🔥', sub: 'FIRE', cap: '#F59E0B' },
  { tool: 'Redis', text: 'RDS', sub: 'CACHE', cap: '#111110' },
  { tool: 'Docker', text: '🐳', sub: 'DOCK', cap: '#2563EB' },
  // Row 4
  { tool: 'C / C++', text: 'C++', cap: '#2563EB' },
  { tool: 'Git', text: 'GIT', cap: '#EA580C' },
  { tool: 'GitHub', text: 'GH', cap: '#111110', icon: 'github' },
  { tool: 'TypeScript', text: 'TS', sub: 'TYPES', cap: '#3178C6' },
  { tool: 'CI/CD', text: 'CI/CD', cap: '#3BFF5B' },
  { tool: 'Vite', text: 'VITE', cap: '#FFE98A' },
  { tool: 'Linux', text: 'UNIX', cap: '#FFFFFF' },
]

const ICON_PATHS = {
  github:
    'M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z',
  react:
    'M12 10.1a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zm7.4 1.9c0-1.6-2-3.1-5.1-3.7.8-2.9.6-5.1-.8-5.9-1.4-.8-3.6.3-5.5 2.4-1.9-2.1-4.1-3.2-5.5-2.4-1.4.8-1.6 3-.8 5.9-3.1.6-5.1 2.1-5.1 3.7s2 3.1 5.1 3.7c-.8 2.9-.6 5.1.8 5.9 1.4.8 3.6-.3 5.5-2.4 1.9 2.1 4.1 3.2 5.5 2.4 1.4-.8 1.6-3 .8-5.9 3.1-.6 5.1-2.1 5.1-3.7z',
}

function lum(hex) {
  const c = new THREE.Color(hex)
  return 0.299 * c.r + 0.587 * c.g + 0.114 * c.b
}

function makeRoundedRectShape(w, h, r) {
  const s = new THREE.Shape()
  const hw = w / 2
  const hh = h / 2
  s.moveTo(-hw + r, -hh)
  s.lineTo(hw - r, -hh)
  s.quadraticCurveTo(hw, -hh, hw, -hh + r)
  s.lineTo(hw, hh - r)
  s.quadraticCurveTo(hw, hh, hw - r, hh)
  s.lineTo(-hw + r, hh)
  s.quadraticCurveTo(-hw, hh, -hw, hh - r)
  s.lineTo(-hw, -hh + r)
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh)
  return s
}

function makeGlowTexture() {
  const cv = document.createElement('canvas')
  cv.width = cv.height = 128
  const ctx = cv.getContext('2d')
  const drawRR = () => {
    const x = 14, y = 14, w = 100, h = 100, r = 20
    ctx.beginPath()
    ctx.moveTo(x + r, y)
    ctx.lineTo(x + w - r, y)
    ctx.quadraticCurveTo(x + w, y, x + w, y + r)
    ctx.lineTo(x + w, y + h - r)
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
    ctx.lineTo(x + r, y + h)
    ctx.quadraticCurveTo(x, y + h, x, y + h - r)
    ctx.lineTo(x, y + r)
    ctx.quadraticCurveTo(x, y, x + r, y)
    ctx.closePath()
  }
  ctx.strokeStyle = '#3BFF5B'
  ctx.shadowColor = '#3BFF5B'
  ;[
    [28, 10],
    [14, 7],
    [0, 5],
  ].forEach(([blur, lw]) => {
    ctx.shadowBlur = blur
    ctx.lineWidth = lw
    drawRR()
    ctx.stroke()
  })
  const tex = new THREE.CanvasTexture(cv)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function paintKeycapCanvas(def, cv) {
  const n = cv.width
  const ctx = cv.getContext('2d')
  ctx.clearRect(0, 0, n, n)
  const isDarkCap = lum(def.cap) < 0.52
  const isBlackCap = def.cap.toUpperCase() === '#111110'
  ctx.fillStyle = isDarkCap ? (isBlackCap ? '#3BFF5B' : '#FFFFFF') : '#0B0B09'

  if (def.icon && ICON_PATHS[def.icon]) {
    const scale = (n * (def.sub ? 0.5 : 0.62)) / 24
    ctx.save()
    ctx.translate((n - 24 * scale) / 2, (n - 24 * scale) / 2 - (def.sub ? n * 0.08 : 0))
    ctx.scale(scale, scale)
    ctx.fill(new Path2D(ICON_PATHS[def.icon]))
    ctx.restore()
    if (def.sub) {
      ctx.font = `700 ${Math.round(n * 0.14)}px "Space Grotesk", sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(def.sub, n / 2, n * 0.84)
    }
    return
  }

  const label = def.text || def.tool
  let fs = def.sub ? n * 0.34 : n * 0.42
  ctx.font = `700 ${fs}px "Jersey 25", "Space Grotesk", monospace`
  const w = ctx.measureText(label).width
  if (w > n * 0.8) {
    fs *= (n * 0.8) / w
    ctx.font = `700 ${fs}px "Jersey 25", "Space Grotesk", monospace`
  }
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(label, n / 2, def.sub ? n * 0.42 : n * 0.5)

  if (def.sub) {
    ctx.font = `600 ${Math.round(n * 0.14)}px "Space Grotesk", sans-serif`
    ctx.fillText(def.sub, n / 2, n * 0.78)
  }
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v))
}

export default function Keyboard3D({ focusTools = [], highlightTools = [], muted = false, onKeyHover, onKeyClick }) {
  const canvasRef = useRef(null)
  const tipRef = useRef(null)
  const stateRef = useRef({
    focusSet: new Set(),
    highlightSet: new Set(),
    muted: false,
    onKeyHover,
    onKeyClick,
  })

  useEffect(() => {
    stateRef.current.focusSet = new Set(focusTools)
    stateRef.current.highlightSet = new Set(highlightTools)
    stateRef.current.muted = muted
    stateRef.current.onKeyHover = onKeyHover
    stateRef.current.onKeyClick = onKeyClick
  }, [focusTools, highlightTools, muted, onKeyHover, onKeyClick])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))

    const scene = new THREE.Scene()
    const fov = 34
    const camZ = 18
    const camera = new THREE.PerspectiveCamera(fov, window.innerWidth / window.innerHeight, 0.1, 100)
    camera.position.set(0, 0, camZ)

    // Lighting matching sabariks.web.app
    scene.add(new THREE.AmbientLight(0xffffff, 0.95))
    const dir1 = new THREE.DirectionalLight(0xffffff, 1.35)
    dir1.position.set(6, 12, 9)
    scene.add(dir1)
    const dir2 = new THREE.DirectionalLight(0x3bff5b, 0.45)
    dir2.position.set(-8, -4, 6)
    scene.add(dir2)

    const COLS = 7
    const ROWS = 5
    const baseW = COLS + 0.65
    const baseH = ROWS + 0.65

    // Keyboard dark chassis
    const baseGeom = new THREE.ExtrudeGeometry(makeRoundedRectShape(baseW, baseH, 0.38), {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.1,
      bevelSize: 0.1,
      bevelSegments: 4,
      curveSegments: 10,
    })
    baseGeom.rotateX(-Math.PI / 2)
    baseGeom.computeBoundingBox()
    baseGeom.translate(0, -baseGeom.boundingBox.max.y + 0.12, 0)
    const baseMesh = new THREE.Mesh(
      baseGeom,
      new THREE.MeshStandardMaterial({ color: 0x151513, roughness: 0.55, metalness: 0.15 })
    )

    // Neon green base rim
    const rimGeom = new THREE.ShapeGeometry(makeRoundedRectShape(baseW + 0.34, baseH + 0.34, 0.5), 10)
    rimGeom.rotateX(-Math.PI / 2)
    const rimMesh = new THREE.Mesh(
      rimGeom,
      new THREE.MeshBasicMaterial({ color: 0x3bff5b, transparent: true, opacity: 0.92, side: THREE.DoubleSide })
    )
    rimMesh.position.y = -0.62
    baseMesh.add(rimMesh)

    const rootGroup = new THREE.Group()
    rootGroup.add(baseMesh)
    scene.add(rootGroup)

    // Keycap geometry
    const keyHeight = 0.46
    const keyGeom = new THREE.ExtrudeGeometry(makeRoundedRectShape(0.84, 0.84, 0.14), {
      depth: keyHeight - 0.12,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 4,
      curveSegments: 8,
    })
    keyGeom.rotateX(-Math.PI / 2)
    keyGeom.computeBoundingBox()
    keyGeom.translate(0, -keyGeom.boundingBox.min.y, 0)
    const topY = keyGeom.boundingBox.max.y

    const capTopGeom = new THREE.PlaneGeometry(0.68, 0.68)
    capTopGeom.rotateX(-Math.PI / 2)

    const glowTex = makeGlowTexture()
    const ringGeom = new THREE.PlaneGeometry(1.45, 1.45)
    ringGeom.rotateX(-Math.PI / 2)

    const keys = []
    KEY_DEFS.forEach((def, idx) => {
      const col = idx % COLS
      const row = Math.floor(idx / COLS)

      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(def.cap),
        roughness: 0.42,
        metalness: 0.04,
        emissive: new THREE.Color(0x000000),
      })
      const mesh = new THREE.Mesh(keyGeom, mat)

      const cv = document.createElement('canvas')
      cv.width = cv.height = 256
      paintKeycapCanvas(def, cv)
      const tex = new THREE.CanvasTexture(cv)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = 4

      const labelMesh = new THREE.Mesh(
        capTopGeom,
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })
      )
      labelMesh.position.y = topY + 0.005
      mesh.add(labelMesh)

      const ringMat = new THREE.MeshBasicMaterial({
        map: glowTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      })
      const ring = new THREE.Mesh(ringGeom, ringMat)
      ring.position.y = 0.02
      ring.raycast = () => {}
      mesh.add(ring)

      mesh.userData.index = idx
      rootGroup.add(mesh)

      keys.push({
        def,
        mesh,
        mat,
        cv,
        tex,
        ring,
        ringMat,
        ringA: 0,
        lift: 0,
        bounce: 0,
        pulse: 0,
        local: new THREE.Vector3(col - (COLS - 1) / 2, 0, row - (ROWS - 1) / 2),
        scatter: new THREE.Vector3((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 8, -4 - Math.random() * 6),
        spin: new THREE.Euler(Math.random() * 2, Math.random() * 2, Math.random() * 2),
        delay: Math.random() * 0.4,
      })
    })

    // Re-paint labels once Jersey 25 & Space Grotesk fonts finish loading
    document.fonts?.ready?.then(() => {
      keys.forEach((k) => {
        paintKeycapCanvas(k.def, k.cv)
        k.tex.needsUpdate = true
      })
    })

    // Ambient floating pixel cubes
    const cubeCount = 24
    const cubeGeom = new THREE.BoxGeometry(0.18, 0.18, 0.18)
    const cubeMat = new THREE.MeshBasicMaterial({ color: 0x3bff5b })
    const cubes = new THREE.InstancedMesh(cubeGeom, cubeMat, cubeCount)
    const dummy = new THREE.Object3D()
    const cubeSeeds = Array.from({ length: cubeCount }, () => ({
      x: (Math.random() - 0.5) * 22,
      y: (Math.random() - 0.5) * 14,
      z: -3 - Math.random() * 8,
      speed: 0.4 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
    }))
    scene.add(cubes)

    // Web Audio tactile click
    let audioCtx = null
    const playSwitch = (type) => {
      if (stateRef.current.muted) return
      try {
        if (!audioCtx) {
          const Ctx = window.AudioContext || window.webkitAudioContext
          if (!Ctx) return
          audioCtx = new Ctx()
        }
        if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {})
        if (audioCtx.state !== 'running') return
        const osc = audioCtx.createOscillator()
        const gain = audioCtx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(type === 'press' ? 280 : 540, audioCtx.currentTime)
        osc.frequency.exponentialRampToValueAtTime(110, audioCtx.currentTime + 0.04)
        gain.gain.setValueAtTime(type === 'press' ? 0.14 : 0.05, audioCtx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05)
        osc.connect(gain)
        gain.connect(audioCtx.destination)
        osc.start()
        osc.stop(audioCtx.currentTime + 0.055)
      } catch {
        // Ignore audio errors
      }
    }

    let W = window.innerWidth
    let H = window.innerHeight
    const onResize = () => {
      W = window.innerWidth
      H = window.innerHeight
      renderer.setSize(W, H, false)
      camera.aspect = W / H
      camera.updateProjectionMatrix()
    }
    onResize()
    window.addEventListener('resize', onResize)

    const ptr = { nx: 0, ny: 0, sx: 0, sy: 0, px: -1, py: -1 }
    const onPointerMove = (e) => {
      ptr.nx = (e.clientX / W) * 2 - 1
      ptr.ny = (e.clientY / H) * 2 - 1
      ptr.px = e.clientX
      ptr.py = e.clientY
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    let hoveredIdx = -1
    const raycaster = new THREE.Raycaster()
    const rayVec = new THREE.Vector2()
    const keyMeshes = keys.map((k) => k.mesh)

    const onPointerDown = (e) => {
      if (hoveredIdx >= 0 && e.button === 0) {
        const k = keys[hoveredIdx]
        k.bounce = 1
        playSwitch('press')
        stateRef.current.onKeyClick?.(k.def.tool)
      }
    }
    window.addEventListener('pointerdown', onPointerDown)

    const smooth = { x: 0, y: 0, s: 1, rx: 0.85, ry: -0.35, rz: 0.12, init: false }
    const clock = new THREE.Clock()
    let elapsed = 0
    let pulseTimer = 0.5
    let rafId
    const euler = new THREE.Euler()
    const quat = new THREE.Quaternion()
    const tmpV = new THREE.Vector3()
    const scatterQ = new THREE.Quaternion()

    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05)
      elapsed += dt

      const worldPerPx = (2 * Math.tan((fov * Math.PI) / 360) * camZ) / H
      const portraitEl = document.getElementById('portraitFrame')
      const slotEl = document.getElementById('kbHeroSlot')
      const dockEl = document.getElementById('kbDock')
      const footEl = document.getElementById('footAnchor')

      const scrollY = window.scrollY || 0
      let scatterAmt = clamp(scrollY / (H * 0.7), 0, 1)

      let dockBlend = 0
      let dockRect = null
      if (dockEl) {
        dockRect = dockEl.getBoundingClientRect()
        if (dockRect.width > 0) {
          const dist = Math.abs(dockRect.top + dockRect.height / 2 - H / 2)
          dockBlend = clamp((H * 0.65 - dist) / (H * 0.3), 0, 1)
        }
      }

      let footBlend = 0
      let footRect = null
      if (footEl) {
        footRect = footEl.getBoundingClientRect()
        if (footRect.width > 0) {
          footBlend = clamp(1 - (footRect.top + footRect.height / 2 - H * 0.5) / (H * 0.7), 0, 1)
        }
      }

      const explode = scatterAmt * (1 - dockBlend) * (1 - footBlend)

      let target = null
      let mode = 'hero'
      if (dockBlend > 0.02 && dockRect) {
        mode = 'dock'
        target = {
          x: dockRect.left + dockRect.width / 2,
          y: dockRect.top + dockRect.height * 0.52,
          s: Math.min(dockRect.width * 0.86, W * 0.84, 520),
          rx: 0.9,
          ry: -0.38,
          rz: 0.1,
        }
      } else if (footBlend > 0.02 && footRect) {
        mode = 'foot'
        target = {
          x: footRect.left + footRect.width / 2,
          y: footRect.top + footRect.height / 2,
          s: Math.min(footRect.width * 0.9, W * 0.82),
          rx: 0.9,
          ry: 0.35,
          rz: -0.08,
        }
      } else if (W < 900 && slotEl) {
        const mr = slotEl.getBoundingClientRect()
        target = {
          x: mr.left + mr.width / 2,
          y: mr.top + mr.height / 2,
          s: Math.min(mr.width * 0.88, W * 0.84, 420),
          rx: 0.86,
          ry: -0.25,
          rz: 0.06,
        }
      } else if (portraitEl) {
        const pr = portraitEl.getBoundingClientRect()
        target = {
          x: pr.left - pr.width * 0.16,
          y: pr.bottom - pr.height * 0.11,
          s: pr.width * 0.88,
          rx: 0.86,
          ry: -0.36,
          rz: 0.12,
        }
      }

      if (target) {
        const wx = (target.x - W / 2) * worldPerPx
        const wy = -(target.y - H / 2) * worldPerPx
        const ws = target.s * worldPerPx
        if (!smooth.init || explode > 0.85) {
          smooth.x = wx
          smooth.y = wy
          smooth.s = ws
          smooth.rx = target.rx
          smooth.ry = target.ry
          smooth.rz = target.rz
          smooth.init = true
        } else {
          smooth.x += (wx - smooth.x) * 0.22
          smooth.y += (wy - smooth.y) * 0.22
          smooth.s += (ws - smooth.s) * 0.18
          smooth.rx += (target.rx - smooth.rx) * 0.08
          smooth.ry += (target.ry - smooth.ry) * 0.08
          smooth.rz += (target.rz - smooth.rz) * 0.08
        }
      }

      // Layer z-index: above hero/skills when docked, subtle behind when exploded
      canvas.style.zIndex = explode < 0.45 ? '18' : '1'
      canvas.style.filter = explode > 0.08 ? `blur(${(explode * 2.5).toFixed(1)}px)` : 'none'

      ptr.sx += (ptr.nx - ptr.sx) * 0.06
      ptr.sy += (ptr.ny - ptr.sy) * 0.06

      const unitScale = smooth.s / baseW
      const idleRot = mode === 'dock' ? Math.sin(elapsed * 0.6) * 0.06 : Math.sin(elapsed * 0.5) * 0.04
      euler.set(smooth.rx + ptr.sy * 0.1, smooth.ry + idleRot + ptr.sx * 0.18, smooth.rz, 'XYZ')
      quat.setFromEuler(euler)
      const bobY = Math.sin(elapsed * 1.1) * unitScale * 0.1

      // Position & scale whole baseplate
      baseMesh.position.set(smooth.x, smooth.y + bobY, 0)
      baseMesh.quaternion.copy(quat)
      baseMesh.scale.setScalar(unitScale * (1 - explode))
      baseMesh.visible = explode < 0.96

      // Raycast keys when docked
      let nextHover = -1
      if (explode < 0.1 && ptr.px >= 0 && mode !== 'foot') {
        rayVec.set((ptr.px / W) * 2 - 1, -(ptr.py / H) * 2 + 1)
        raycaster.setFromCamera(rayVec, camera)
        const hits = raycaster.intersectObjects(keyMeshes, false)
        if (hits.length > 0) nextHover = hits[0].object.userData.index
      }

      if (nextHover !== hoveredIdx) {
        hoveredIdx = nextHover
        if (hoveredIdx >= 0) playSwitch('hover')
        document.body.style.cursor = hoveredIdx >= 0 ? 'pointer' : ''
        stateRef.current.onKeyHover?.(hoveredIdx >= 0 ? keys[hoveredIdx].def.tool : null)
      }

      if (tipRef.current) {
        if (hoveredIdx >= 0) {
          tipRef.current.style.opacity = '1'
          tipRef.current.textContent = keys[hoveredIdx].def.tool
          tipRef.current.style.transform = `translate(${ptr.px + 16}px, ${ptr.py + 18}px)`
        } else {
          tipRef.current.style.opacity = '0'
        }
      }

      // Idle random pulse
      pulseTimer -= dt
      if (pulseTimer <= 0 && explode < 0.15 && hoveredIdx < 0) {
        keys[Math.floor(Math.random() * keys.length)].pulse = 1
        pulseTimer = 0.25 + Math.random() * 0.35
      }

      const { focusSet, highlightSet } = stateRef.current
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i]
        const kExplode = clamp(explode * 1.4 - k.delay, 0, 1)
        const isHover = i === hoveredIdx
        const isHi = highlightSet.has(k.def.tool)
        const isFocus = focusSet.has(k.def.tool)

        k.pulse = Math.max(0, k.pulse - dt * 4.2)
        k.bounce = Math.max(0, k.bounce - dt * 3.4)

        const targetLift = isHover ? 1 : isHi ? 0.85 : isFocus ? 0.65 : k.pulse * 0.35
        k.lift += (targetLift - k.lift) * Math.min(1, dt * 14)

        const yOff = 0.34 * k.lift - 0.22 * Math.sin(k.bounce * Math.PI)
        const activeGlow = isHover || isHi || isFocus ? 1 : 0
        k.ringA += (activeGlow - k.ringA) * Math.min(1, dt * 10)
        k.ringMat.opacity = k.ringA * (1 - kExplode) * (0.8 + 0.2 * Math.sin(elapsed * 5 + i))
        k.ring.visible = k.ringMat.opacity > 0.02

        tmpV.set(k.local.x, yOff, k.local.z).multiplyScalar(unitScale).applyQuaternion(quat)
        tmpV.x += smooth.x
        tmpV.y += smooth.y + bobY

        const scatterPos = tmpV
          .clone()
          .add(new THREE.Vector3(k.scatter.x * kExplode, k.scatter.y * kExplode, k.scatter.z * kExplode))

        k.mesh.position.copy(scatterPos)
        scatterQ.setFromEuler(
          new THREE.Euler(
            k.spin.x * elapsed * 0.3,
            k.spin.y * elapsed * 0.3,
            k.spin.z * elapsed * 0.3
          )
        )
        k.mesh.quaternion.copy(quat).slerp(scatterQ, kExplode)
        k.mesh.scale.setScalar(unitScale * (1 - kExplode * 0.3))
        k.mat.emissive.setHex(isHover || isHi ? 0x164e24 : isFocus ? 0x0b2912 : 0x000000)
      }

      // Ambient pixel cubes
      for (let i = 0; i < cubeCount; i++) {
        const c = cubeSeeds[i]
        dummy.position.set(
          c.x + Math.sin(elapsed * c.speed + c.phase) * 0.4,
          c.y + Math.cos(elapsed * c.speed + c.phase) * 0.4,
          c.z
        )
        dummy.rotation.set(elapsed * 0.4 + c.phase, elapsed * 0.3, 0)
        dummy.updateMatrix()
        cubes.setMatrixAt(i, dummy.matrix)
      }
      cubes.instanceMatrix.needsUpdate = true

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      document.body.style.cursor = ''
      renderer.dispose()
      audioCtx?.close?.().catch(() => {})
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        id="scene"
        aria-hidden="true"
        className="fixed inset-0 w-screen h-screen pointer-events-none"
        style={{ zIndex: 18 }}
      />
      <div ref={tipRef} className="kb-tip" style={{ opacity: 0 }} aria-hidden="true" />
    </>
  )
}
