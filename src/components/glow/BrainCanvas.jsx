'use client'

import { useEffect, useRef } from 'react'

// A rotating 3D brain drawn from points of light: left half cyan (development),
// right half violet (creative), with AI pulses arcing between the halves.
// `hoverRef.current` is 'L' | 'R' | null and `tiltRef.current` is -0.5..0.5 —
// both are refs so mouse movement never re-renders React.

function buildBrain() {
  let seed = 7
  const rnd = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const P = []
  const fold = (x, y, z) =>
    1 +
    0.07 * Math.sin(9 * x + 4 * z + 1.3) * Math.cos(8 * y + 3 * z) +
    0.045 * Math.sin(17 * z + 6 * y) +
    0.03 * Math.cos(21 * x - 9 * y)

  // two hemispheres
  for (const side of [-1, 1]) {
    for (let i = 0; i < 1150; i++) {
      const u = rnd() * 2 - 1
      const t = rnd() * Math.PI * 2
      const q = Math.sqrt(1 - u * u)
      let x = q * Math.cos(t)
      const y = u
      const z = q * Math.sin(t)
      if (x * side < -0.35) x = -0.35 * side + (rnd() - 0.5) * 0.04
      const f = fold(x, y, z)
      const px = side * 0.47 + x * 0.48 * f
      let py = y * 0.6 * f
      const pz = z * 0.82 * f
      if (py < -0.36 && pz > -0.3) py = -0.36 - (py + 0.36) * 0.35
      P.push({ x: px, y: py + 0.08, z: pz, s: side < 0 ? 'L' : 'R' })
    }
  }
  // cerebellum
  for (let i = 0; i < 200; i++) {
    const u = rnd() * 2 - 1
    const t = rnd() * Math.PI * 2
    const q = Math.sqrt(1 - u * u)
    const x = q * Math.cos(t)
    const y = u
    const z = q * Math.sin(t)
    const f = 1 + 0.05 * Math.sin(30 * y)
    P.push({ x: x * 0.5 * f, y: -0.5 + y * 0.17 * f, z: -0.5 + z * 0.3 * f, s: x < 0 ? 'L' : 'R' })
  }
  // brain stem
  for (let i = 0; i < 50; i++) {
    const k = i / 50
    P.push({ x: (rnd() - 0.5) * 0.12, y: -0.45 - k * 0.5, z: -0.25 + (rnd() - 0.5) * 0.1, s: 'C' })
  }

  // nearest-neighbour edges inside each region
  const E = []
  for (let i = 0; i < P.length; i++) {
    const best = []
    for (let j = 0; j < P.length; j++) {
      if (i === j || P[i].s !== P[j].s) continue
      const d = (P[i].x - P[j].x) ** 2 + (P[i].y - P[j].y) ** 2 + (P[i].z - P[j].z) ** 2
      if (d < 0.02) best.push([d, j])
    }
    best.sort((a, b) => a[0] - b[0])
    best.slice(0, 2).forEach(([, j]) => {
      if (i < j) E.push([i, j])
    })
  }

  const bridge = []
  for (let k = 0; k < 7; k++) {
    bridge.push({ y: -0.3 + k * 0.09 + (rnd() - 0.5) * 0.04, z: -0.4 + rnd() * 0.8, ph: rnd(), sp: 0.25 + rnd() * 0.35 })
  }
  const pulses = []
  for (let k = 0; k < 22; k++) pulses.push({ e: Math.floor(rnd() * E.length), t: rnd(), sp: 0.6 + rnd() * 1.2 })

  return { P, E, bridge, pulses, rnd }
}

const col = (s, a) =>
  s === 'L' ? `rgba(34,211,238,${a})` : s === 'R' ? `rgba(167,139,250,${a})` : `rgba(233,231,245,${a})`

export default function BrainCanvas({ hoverRef, tiltRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const cv = canvasRef.current
    if (!cv) return undefined
    const B = buildBrain()
    const split = { L: 0, R: 0 }
    const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null
    let raf = 0
    let visible = true

    // pause drawing while the canvas is off screen
    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            if (visible && !raf) raf = requestAnimationFrame(tick)
          })
        : null
    io?.observe(cv)

    function tick(now) {
      if (!visible) {
        raf = 0
        return
      }
      raf = requestAnimationFrame(tick)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const W = cv.clientWidth
      const H = cv.clientHeight
      if (!W || !H) return
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
        cv.width = Math.round(W * dpr)
        cv.height = Math.round(H * dpr)
      }
      const g = cv.getContext('2d')
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      g.clearRect(0, 0, W, H)

      const reduce = motionQuery?.matches
      const t = reduce ? 0 : now / 1000
      const hover = hoverRef.current
      const tiltX = tiltRef.current || 0
      const { P, E, bridge, pulses } = B

      for (const k of ['L', 'R']) split[k] += ((hover === k ? 0.16 : 0) - split[k]) * 0.08
      const ay = Math.sin(t * 0.35) * 0.55
      const ax = -0.28 + tiltX * 0.4
      const ca = Math.cos(ay)
      const sa = Math.sin(ay)
      const cb = Math.cos(ax)
      const sb = Math.sin(ax)
      const S = Math.min(W, H) * 0.5
      const cx = W / 2
      const cy = H * 0.46 + Math.sin(t * 1.1) * 4

      const proj = (p) => {
        const off = p.s === 'L' ? -split.L : p.s === 'R' ? split.R : 0
        const x = p.x + off
        const y = p.y
        const z = p.z
        const x1 = x * ca + z * sa
        const z1 = -x * sa + z * ca
        const y1 = y * cb - z1 * sb
        const z2 = y * sb + z1 * cb
        const f = 3.4 / (3.4 - z2)
        return [cx + x1 * f * S, cy - y1 * f * S, z2]
      }
      const Q = P.map(proj)

      g.lineWidth = 0.8
      for (const [i, j] of E) {
        const a = 0.1 + 0.24 * ((Q[i][2] + 1) / 2)
        const hl = hover && P[i].s === hover ? 1.8 : 1
        g.strokeStyle = col(P[i].s, (a * hl).toFixed(3))
        g.beginPath()
        g.moveTo(Q[i][0], Q[i][1])
        g.lineTo(Q[j][0], Q[j][1])
        g.stroke()
      }

      g.globalCompositeOperation = 'lighter'
      for (let i = 0; i < P.length; i++) {
        const d = (Q[i][2] + 1) / 2
        const hl = hover && P[i].s === hover ? 1.35 : 1
        g.fillStyle = col(P[i].s, Math.min(1, (0.45 + 0.55 * d) * hl).toFixed(3))
        const r = (1.3 + 1.9 * d) * (hl > 1 ? 1.15 : 1)
        g.fillRect(Q[i][0] - r / 2, Q[i][1] - r / 2, r, r)
      }

      // AI bridge arcs between the hemispheres
      for (const b of bridge) {
        const L0 = proj({ x: -0.42, y: b.y, z: b.z, s: 'L' })
        const R0 = proj({ x: 0.42, y: b.y, z: b.z, s: 'R' })
        const mx = (L0[0] + R0[0]) / 2
        const my = Math.min(L0[1], R0[1]) - 26
        const gr = g.createLinearGradient(L0[0], 0, R0[0], 0)
        gr.addColorStop(0, 'rgba(34,211,238,.6)')
        gr.addColorStop(1, 'rgba(167,139,250,.6)')
        g.strokeStyle = gr
        g.lineWidth = 1.4
        g.beginPath()
        g.moveTo(L0[0], L0[1])
        g.quadraticCurveTo(mx, my, R0[0], R0[1])
        g.stroke()
        const k = (t * b.sp + b.ph) % 1
        const it = 1 - k
        const px = it * it * L0[0] + 2 * it * k * mx + k * k * R0[0]
        const py = it * it * L0[1] + 2 * it * k * my + k * k * R0[1]
        const rg = g.createRadialGradient(px, py, 0, px, py, 9)
        rg.addColorStop(0, 'rgba(255,255,255,.95)')
        rg.addColorStop(1, 'rgba(255,255,255,0)')
        g.fillStyle = rg
        g.beginPath()
        g.arc(px, py, 9, 0, Math.PI * 2)
        g.fill()
      }

      // signal pulses travelling along edges
      for (const pu of pulses) {
        pu.t += reduce ? 0 : 0.016 * pu.sp
        if (pu.t >= 1) {
          pu.t = 0
          pu.e = Math.floor(B.rnd() * E.length)
        }
        const [i, j] = E[pu.e]
        const x = Q[i][0] + (Q[j][0] - Q[i][0]) * pu.t
        const y = Q[i][1] + (Q[j][1] - Q[i][1]) * pu.t
        g.fillStyle = col(P[i].s, 1)
        g.beginPath()
        g.arc(x, y, 2.6, 0, Math.PI * 2)
        g.fill()
      }
      g.globalCompositeOperation = 'source-over'
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      io?.disconnect()
    }
  }, [hoverRef, tiltRef])

  return (
    <canvas
      ref={canvasRef}
      className="brain-canvas"
      role="img"
      aria-label="A rotating 3D brain made of light: the left half cyan for development, the right half violet for creative work, with pulses of AI crossing between them"
    />
  )
}
