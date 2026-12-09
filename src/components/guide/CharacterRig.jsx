'use client'

import { useEffect, useRef } from 'react'
import { loadHead, makeClock, drawHead } from './head'

// The 3D me, alive: the body picture with a high-res head on top (see head.js). He faces you, breathes,
// sways very slightly, blinks, and now and then gives a closed-lip smile. Reduced motion: the still picture.
// (The earlier cursor-following version used turn frames from /images/rig; it was switched off.)

const STILL = '/images/lahiru-hero-3d@2x.webp'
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
        head = h
        size()
        wrap.classList.add('is-live')
        raf = requestAnimationFrame(tick)
      })
      .catch(() => {})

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
