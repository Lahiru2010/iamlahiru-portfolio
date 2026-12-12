'use client'

import { useEffect, useRef } from 'react'
import { loadHead, makeClock, drawHead } from './head'

// The 3D me, alive: the body picture with a high-res head on top (see head.js). He faces you, breathes,
// sways very slightly, blinks, and now and then gives a closed-lip smile. Reduced motion: the still picture.
// (The earlier cursor-following version used turn frames from /images/rig; it was switched off.)

const STILL = '/images/lahiru-hero-3d@2x.webp'
// under the skin: the same picture as design x code; the cursor wipes it into view, and it heals back
const XRAY = '/images/lahiru-hero-3d-xray@2x.webp'
const SRC_W = 1081
const SRC_H = 1455
const HEAD_VIDEO = false // the video head (blinks) was softer than the original picture; off

export default function CharacterRig({ alt, className = '', maxScale = 1 }) {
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
    let body = null
    let xray = null
    // the reveal mask, at quarter size; the brush paints into it and it fades every frame
    const mask = document.createElement('canvas')
    const mctx = mask.getContext('2d')
    const layer = document.createElement('canvas')
    const lctx = layer.getContext('2d')
    let brush = null // { x, y } in canvas px
    let lastBrush = null
    let painted = 0
    let head = null
    const clock = makeClock(0)
    const t0 = performance.now()

    const size = () => {
      const want = Math.min(2, window.devicePixelRatio || 1) * maxScale
      const dpr = Math.min(want, (SRC_H * 2 * 1.05) / Math.max(1, wrap.clientHeight))
      const w = Math.round(wrap.clientWidth * dpr)
      const h = Math.round(wrap.clientHeight * dpr)
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        layer.width = w
        layer.height = h
        mask.width = Math.max(1, Math.round(w / 4))
        mask.height = Math.max(1, Math.round(h / 4))
      }
    }

    const tick = (now) => {
      if (dead) return
      if (!visible) {
        raf = 0
        return
      }
      raf = requestAnimationFrame(tick)
      const W = canvas.width
      const H = canvas.height
      const time = (now - t0) / 1000
      const breath = Math.sin((time * Math.PI * 2) / 4.2)
      const sway = Math.sin((time * Math.PI * 2) / 7.3)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, W, H)
      ctx.translate(W / 2, H)
      ctx.rotate(sway * 0.0035)
      ctx.scale(1 + breath * 0.0025, 1 + breath * 0.006)
      ctx.translate(-W / 2 + sway * W * 0.002, -H)
      ctx.drawImage(body, 0, 0, W, H)
      if (xray) {
        const mw = mask.width
        const mh = mask.height
        // heal: everything fades a little each frame
        if (painted > 0) {
          mctx.globalCompositeOperation = 'destination-out'
          mctx.fillStyle = 'rgba(0,0,0,0.03)'
          mctx.fillRect(0, 0, mw, mh)
          painted = Math.max(0, painted - 1)
        }
        // paint along the path the pointer took, so a quick move leaves a trail, not dots
        if (brush) {
          mctx.globalCompositeOperation = 'source-over'
          const r = mw * 0.13
          const from = lastBrush || brush
          const steps = Math.max(1, Math.ceil(Math.hypot(brush.x - from.x, brush.y - from.y) / 4 / (r * 0.3)))
          for (let i = 1; i <= steps; i++) {
            const x = (from.x + ((brush.x - from.x) * i) / steps) / 4
            const y = (from.y + ((brush.y - from.y) * i) / steps) / 4
            const g = mctx.createRadialGradient(x, y, 0, x, y, r)
            g.addColorStop(0, 'rgba(0,0,0,1)')
            g.addColorStop(0.55, 'rgba(0,0,0,0.85)')
            g.addColorStop(1, 'rgba(0,0,0,0)')
            mctx.fillStyle = g
            mctx.fillRect(x - r, y - r, r * 2, r * 2)
          }
          lastBrush = brush
          brush = null
          painted = 150
        } else lastBrush = null
        if (painted > 0) {
          lctx.globalCompositeOperation = 'source-over'
          lctx.clearRect(0, 0, W, H)
          lctx.drawImage(xray, 0, 0, W, H)
          lctx.globalCompositeOperation = 'destination-in'
          lctx.drawImage(mask, 0, 0, W, H)
          ctx.drawImage(layer, 0, 0)
        }
      }
      if (HEAD_VIDEO) drawHead(ctx, head, clock(time), W / SRC_W)
    }

    const load = (url) =>
      fetch(url)
        .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(url))))
        .then((b) => createImageBitmap(b))
    Promise.all([load(STILL), HEAD_VIDEO ? loadHead() : null])
      .then(([b, h]) => {
        if (dead) return
        body = b
        load(XRAY).then((x) => (xray = x)).catch(() => {})
        head = h
        size()
        wrap.classList.add('is-live')
        raf = requestAnimationFrame(tick)
      })
      .catch(() => {})

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect()
      const x = ((e.clientX - r.left) / r.width) * canvas.width
      const y = ((e.clientY - r.top) / r.height) * canvas.height
      if (x < -50 || y < -50 || x > canvas.width + 50 || y > canvas.height + 50) return
      brush = { x, y }
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const ro = new ResizeObserver(() => size())
    ro.observe(wrap)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf && body) raf = requestAnimationFrame(tick)
    })
    io.observe(wrap)

    return () => {
      dead = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      wrap.classList.remove('is-live')
    }
  }, [maxScale])

  return (
    <div className={className} ref={wrapRef}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={STILL} alt={alt} width={1081} height={1455} fetchPriority="high" />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  )
}
