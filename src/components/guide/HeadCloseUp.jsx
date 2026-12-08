'use client'

import { forwardRef, useEffect, useRef } from 'react'
import { HEAD, loadHead, makeClock, drawHead } from './head'

// The About close-up: just the high-res head, at its own full resolution, blinking and smiling.
// It sits over the character's head box (see .gd-me__zoom) and fades in as the camera zooms in.

const HeadCloseUp = forwardRef(function HeadCloseUp(_, ref) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!ctx) return undefined
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let dead = false
    let raf = 0
    let head = null
    const clock = makeClock(2)
    const t0 = performance.now()
    const tick = (now) => {
      if (dead) return
      raf = requestAnimationFrame(tick)
      if (canvas.style.visibility === 'hidden' || getComputedStyle(canvas).visibility === 'hidden') return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      drawHead(ctx, head, still ? { smile: 0, blink: 0 } : clock((now - t0) / 1000), canvas.width / HEAD.w, -HEAD.x * (canvas.width / HEAD.w), -HEAD.y * (canvas.width / HEAD.w))
    }
    loadHead()
      .then((h) => {
        if (dead) return
        head = h
        canvas.width = h.neutral.width
        canvas.height = h.neutral.height
        raf = requestAnimationFrame(tick)
      })
      .catch(() => {})
    return () => {
      dead = true
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={(el) => {
        canvasRef.current = el
        if (typeof ref === 'function') ref(el)
        else if (ref) ref.current = el
      }}
      className="gd-me__zoom"
      aria-hidden="true"
    />
  )
})

export default HeadCloseUp
