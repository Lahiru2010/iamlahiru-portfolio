'use client'

import { useEffect, useState } from 'react'

// Replaces vue-number-animation (linear count from `from` to `to`).
export default function CountUp({ from = 0, to, duration = 3, delay = 0, format = (n) => n }) {
  const [value, setValue] = useState(from)

  useEffect(() => {
    let raf
    let start
    const timer = setTimeout(() => {
      const step = (t) => {
        if (start === undefined) start = t
        const progress = Math.min((t - start) / (duration * 1000), 1)
        setValue(from + (to - from) * progress)
        if (progress < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, delay)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [from, to, duration, delay])

  return <span>{format(value)}</span>
}
