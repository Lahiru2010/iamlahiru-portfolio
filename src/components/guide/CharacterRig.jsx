'use client'

import { useEffect, useRef } from 'react'

// The 3D me, driven by real animation frames (made in Google Flow, green screen removed).
//   turn-00 … turn-22: head and shoulders turning from his right (screen left, 00) through facing you (10)
//                      to his left (22). Where he looks picks the frame; neighbouring frames are blended.
//   smile-base + smile/NN: a blink, then a closed-lip smile (cut before his lips part). Only the head changes, so the frames are head
//                      crops drawn over the base at HEAD_X, HEAD_Y.
// On top of every frame he breathes: the body rises a little and sways very slowly.
// He looks at the cursor; a scene can override that through gazeRef ({ look }); left alone he glances around
// and smiles now and then. Reduced motion: the still picture.

const BASE = '/images/rig'
const TURN_N = 23
const TURN_MID = 10
const SMILE_N = 28 // frames 28+ start to show teeth
const SRC_W = 1243
const SRC_H = 1673
const HEAD_X = 360
const HEAD_Y = 0
const FACE_X = 0.476 // face position in the picture, to aim at the cursor
const FACE_Y = 0.175
const STILL = '/images/lahiru-hero-3d@2x.webp'

// when no one is pointing: [look, seconds, smile?]
const IDLE = [
  [0, 2.4, false],
  [0, 0.1, true],
  [0, 2.2, false],
  [-0.55, 1.8, false],
  [0.5, 2.0, false],
  [0.15, 1.6, false],
  [0, 0.1, true],
  [0, 2.6, false],
  [0.7, 1.6, false],
  [-0.3, 1.8, false],
]

export default function CharacterRig({ alt, gazeRef, className = '', maxScale = 1 }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return undefined
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let dead = false
    let raf = 0
    let visible = true
    const turn = new Array(TURN_N).fill(null)
    const smile = new Array(SMILE_N).fill(null)
    let base = null

    const load = (url) =>
      fetch(url)
        .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(url))))
        .then((b) => createImageBitmap(b))
    // the frame facing you first, then outwards, then the smile
    const order = [TURN_MID]
    for (let d = 1; d < TURN_N; d++) {
      if (TURN_MID - d >= 0) order.push(TURN_MID - d)
      if (TURN_MID + d < TURN_N) order.push(TURN_MID + d)
    }
    ;(async () => {
      for (const i of order) {
        if (dead) return
        try {
          turn[i] = await load(`${BASE}/turn-${String(i).padStart(2, '0')}.webp`)
        } catch {}
        if (i === TURN_MID && turn[i] && !dead) {
          size()
          wrap.classList.add('is-live')
          raf = requestAnimationFrame(tick)
        }
      }
      try {
        base = await load(`${BASE}/smile-base.webp`)
        for (let i = 0; i < SMILE_N && !dead; i++) smile[i] = await load(`${BASE}/smile/smile-${String(i).padStart(2, '0')}.webp`)
      } catch {}
    })()

    const size = () => {
      const want = Math.min(2, window.devicePixelRatio || 1) * maxScale
      const dpr = Math.min(want, (SRC_H * 1.05) / Math.max(1, wrap.clientHeight))
      const w = Math.round(wrap.clientWidth * dpr)
      const h = Math.round(wrap.clientHeight * dpr)
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
    }

    // --- state
    let look = 0
    let pointer = null
    let lastPointer = -Infinity
    let idleStep = 0
    let idleStart = performance.now()
    let smileT = 0 // 0 … SMILE_N - 1
    let smileDir = 0 // 1 forward, -1 back, 0 idle
    let smileHold = 0
    let last = performance.now()
    const t0 = last

    const nearestTurn = (i) => {
      for (let d = 0; d < TURN_N; d++) {
        if (turn[i - d]) return turn[i - d]
        if (turn[i + d]) return turn[i + d]
      }
      return null
    }

    const startSmile = () => {
      if (smileDir === 0 && smileT === 0 && base && smile[SMILE_N - 1]) smileDir = 1
    }

    const tick = (now) => {
      if (dead) return
      if (!visible) {
        raf = 0
        return
      }
      raf = requestAnimationFrame(tick)
      const dt = Math.min(64, now - last)
      last = now

      // where to look
      let target
      const gaze = gazeRef?.current
      if (gaze) {
        target = gaze.look
        idleStart = now
        if (Math.abs(gaze.look) > 0.3 && (smileT > 0 || smileDir === 1)) smileDir = -1 // the scene wants him looking away
      } else if (pointer && now - lastPointer < 3000) {
        target = pointer.look
        if (pointer.onFace) startSmile()
        idleStart = now
      } else {
        const [l, secs, s] = IDLE[idleStep]
        target = l
        if (s && Math.abs(look) < 0.08) startSmile()
        if (now - idleStart > secs * 1000 && smileDir === 0) {
          idleStep = (idleStep + 1) % IDLE.length
          idleStart = now
        }
      }
      if (smileDir !== 0 || smileT > 0) target = 0 // smile facing you
      look += (target - look) * (1 - Math.exp(-dt / 170))

      // the smile: forward, hold, back
      if (smileDir === 1) {
        smileT += (dt / 1000) * 24
        if (smileT >= SMILE_N - 1) {
          smileT = SMILE_N - 1
          smileDir = 0
          smileHold = now
        }
      } else if (smileT > 0 && smileDir === 0 && now - smileHold > 1500) {
        smileDir = -1
      }
      if (smileDir === -1) {
        smileT -= (dt / 1000) * 30
        if (smileT <= 0) {
          smileT = 0
          smileDir = 0
        }
      }

      // draw
      const W = canvas.width
      const H = canvas.height
      const s = W / SRC_W
      const time = (now - t0) / 1000
      const breath = Math.sin((time * Math.PI * 2) / 4.2)
      const sway = Math.sin((time * Math.PI * 2) / 7.3)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, W, H)
      ctx.translate(W / 2, H)
      ctx.rotate(sway * 0.0035)
      ctx.scale(1 + breath * 0.0025, 1 + breath * 0.006)
      ctx.translate(-W / 2 + sway * W * 0.002, -H)

      if (smileT > 0.01 && base) {
        ctx.drawImage(base, 0, 0, W, H)
        const head = smile[Math.min(SMILE_N - 1, Math.round(smileT))]
        if (head) ctx.drawImage(head, HEAD_X * s, HEAD_Y * s, head.width * s, head.height * s)
      } else {
        const f = TURN_MID + look * (look < 0 ? TURN_MID : TURN_N - 1 - TURN_MID)
        const i0 = Math.max(0, Math.min(TURN_N - 1, Math.floor(f)))
        const i1 = Math.min(TURN_N - 1, i0 + 1)
        const k = f - i0
        const a = nearestTurn(i0)
        const b = turn[i1]
        if (a) {
          ctx.globalAlpha = 1
          ctx.drawImage(a, 0, 0, W, H)
        }
        if (b && k > 0.02) {
          ctx.globalAlpha = k
          ctx.drawImage(b, 0, 0, W, H)
          ctx.globalAlpha = 1
        }
      }
    }

    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      const r = wrap.getBoundingClientRect()
      const fx = r.left + r.width * FACE_X
      const fy = r.top + r.height * FACE_Y
      const span = Math.max(240, window.innerWidth * 0.38)
      pointer = {
        look: Math.max(-1, Math.min(1, (e.clientX - fx) / span)),
        onFace: Math.abs(e.clientX - fx) < r.width * 0.14 && Math.abs(e.clientY - fy) < r.height * 0.12,
      }
      lastPointer = performance.now()
    }

    const ro = new ResizeObserver(() => size())
    ro.observe(wrap)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf && turn[TURN_MID]) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(wrap)
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      dead = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      wrap.classList.remove('is-live')
    }
  }, [gazeRef, maxScale])

  return (
    <div className={className} ref={wrapRef}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={STILL} alt={alt} width={1081} height={1455} fetchPriority="high" />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  )
}
