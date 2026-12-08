'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'

// Smooth, elastic scrolling for the whole site.
// Lenis eases the wheel so the page glides and settles instead of jumping. While it moves, the scroll speed is
// written to --elastic (degrees) on <html>; images that opt in (.wk-media, .wk-thumb, [data-elastic]) lean a
// little with it and spring back when the page stops, which is what makes it feel elastic.
// Touch keeps the phone's own scrolling (already smooth there). Off with prefers-reduced-motion.

const MAX_SKEW = 2.4 // degrees

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined

    const root = document.documentElement
    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
      anchors: true, // honours section[id] { scroll-margin-top } in glow.css, so links clear the sticky nav
      autoRaf: false,
    })
    window.__lenis = lenis

    let skew = 0
    let last = ''
    let raf = 0
    const tick = (time) => {
      lenis.raf(time)
      // follow the velocity with a soft spring, so it leans in, then eases back to 0
      const target = Math.max(-MAX_SKEW, Math.min(MAX_SKEW, lenis.velocity * 0.07))
      skew += (target - skew) * 0.12
      if (Math.abs(skew) < 0.02 && Math.abs(target) < 0.02) skew = 0
      const v = skew.toFixed(2)
      if (v !== last) {
        last = v
        root.style.setProperty('--elastic', `${v}deg`)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      root.style.removeProperty('--elastic')
      if (window.__lenis === lenis) delete window.__lenis
    }
  }, [])

  return null
}
