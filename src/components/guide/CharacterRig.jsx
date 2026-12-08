'use client'

import { useEffect, useRef } from 'react'

// The 3D me, driven by real animation frames (made in Google Flow, green screen removed).
//   turn-00 … turn-22: head and shoulders turning from his right (screen left, 00) through facing you (10)
//                      to his left (22). Where he looks picks the frame; neighbouring frames are blended.
//   smile-base + smile/NN: a blink, then a closed-lip smile (cut before his lips part). Only the head changes, so the frames are head
//                      crops drawn over the base at HEAD_X, HEAD_Y.
// On top of every frame he breathes: the body rises a little and sways very slowly.
// He faces you: the cursor does not turn him (FOLLOW = false), and the turn frames are not loaded.
// He breathes, and now and then blinks and gives a closed-lip smile. Reduced motion: the still picture.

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
const FOLLOW = false // turning towards the cursor / scenes (turn frames) — switched off
const SMILE_EVERY_S = 9 // seconds between idle smiles

// when no one is pointing: [look, seconds, smile?]
const IDLE = [
  [0, 3.0, false],
  [-0.5, 2.0, false],
  [0.45, 2.2, false],
  [0, 2.5, false],
  [0, 0.1, true],
  [0, 3.5, false],
  [0.65, 1.8, false],
  [-0.3, 2.0, false],
  [0, 4.0, false],
]
const FRONT_BAND = 0.07 // |look| below this shows the straight-at-you picture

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
      try {
        base = await load(`${BASE}/smile-base.webp`)
      } catch {}
      if (!FOLLOW && base && !dead) {
        size()
        wrap.classList.add('is-live')
        raf = requestAnimationFrame(tick)
      }
      for (const i of FOLLOW ? order : []) {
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
      let target = 0
      const gaze = gazeRef?.current
      if (!FOLLOW) {
        if (now - idleStart > SMILE_EVERY_S * 1000) {
          startSmile()
          idleStart = now
        }
      } else if (gaze) {
        target = gaze.look
        idleStart = now
        if (Math.abs(gaze.look) > 0.3 && (smileT > 0 || smileDir === 1)) smileDir = -1
      } else if (pointer && now - lastPointer < 3000) {
        target = pointer.look
        if (pointer.onFace && now - pointer.since > 900) startSmile()
        else if (!pointer.onFace && (smileT > 0 || smileDir === 1)) smileDir = -1
        idleStart = now
      } else {
        const [l, secs, sm] = IDLE[idleStep]
        target = l
        if (sm && Math.abs(look) < 0.08) startSmile()
        if (now - idleStart > secs * 1000 && smileDir === 0) {
          idleStep = (idleStep + 1) % IDLE.length
          idleStart = now
        }
      }
      if (smileDir === 1 || (smileT > 0 && smileDir === 0)) target = 0 // smile facing you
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
        // one whole frame at a time: blending two poses shows a double face.
        // Facing you is the smile clip's first frame, because the turn clip's middle frames glance sideways.
        const mag = Math.abs(look)
        let img = null
        if ((mag < FRONT_BAND || !FOLLOW) && base) img = base
        else {
          const f = TURN_MID + look * (look < 0 ? TURN_MID : TURN_N - 1 - TURN_MID)
          img = nearestTurn(Math.max(0, Math.min(TURN_N - 1, Math.round(f))))
        }
        if (img) ctx.drawImage(img, 0, 0, W, H)
      }
    }

    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      const r = wrap.getBoundingClientRect()
      const fx = r.left + r.width * FACE_X
      const fy = r.top + r.height * FACE_Y
      const span = Math.max(240, window.innerWidth * 0.38)
      const onFace = Math.abs(e.clientX - fx) < r.width * 0.12 && Math.abs(e.clientY - fy) < r.height * 0.1
      pointer = {
        look: Math.max(-0.8, Math.min(0.8, (e.clientX - fx) / span)), // short of full profile
        onFace,
        since: onFace && pointer?.onFace ? pointer.since : performance.now(),
      }
      lastPointer = performance.now()
    }

    const ro = new ResizeObserver(() => size())
    ro.observe(wrap)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf && (FOLLOW ? turn[TURN_MID] : base)) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(wrap)
    if (FOLLOW) window.addEventListener('pointermove', onMove, { passive: true })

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
