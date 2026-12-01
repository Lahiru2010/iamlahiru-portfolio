'use client'

import { useEffect, useState } from 'react'

// Replaces vue-typewriter-effect: types each string, pauses, deletes, moves to the next, loops.
export default function Typewriter({
  strings,
  loop = true,
  typeSpeed = 120,
  deleteSpeed = 50,
  pause = 1500,
}) {
  const [text, setText] = useState('')

  useEffect(() => {
    let cancelled = false
    let timer
    let i = 0
    let len = 0
    let deleting = false

    const tick = () => {
      if (cancelled) return
      const word = strings[i]
      if (!deleting) {
        len++
        setText(word.slice(0, len))
        if (len === word.length) {
          deleting = true
          timer = setTimeout(tick, pause)
          return
        }
        timer = setTimeout(tick, typeSpeed + Math.random() * 60)
      } else {
        len--
        setText(word.slice(0, len))
        if (len === 0) {
          deleting = false
          i++
          if (i >= strings.length) {
            if (!loop) return
            i = 0
          }
        }
        timer = setTimeout(tick, deleteSpeed)
      }
    }
    timer = setTimeout(tick, typeSpeed)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [strings, loop, typeSpeed, deleteSpeed, pause])

  return (
    <div className="Typewriter">
      <span className="Typewriter__wrapper">{text}</span>
      <span className="Typewriter__cursor">|</span>
    </div>
  )
}
