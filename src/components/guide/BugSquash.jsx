'use client'

import { useEffect, useRef, useState } from 'react'

// Bug Squash: a 30-second mini game in the contact card.
// Bugs (+1) and coffee (+3) fall; catch them with the laptop. "One small change" messages cost a life.
// Move with the mouse, a finger, or the arrow keys. Best score is kept in this browser only.

const W = 320
const H = 240
const GAME_S = 30
const LIVES = 3
const BEST_KEY = 'bug-squash-best'

const KINDS = {
  bug: { points: 1, r: 11 },
  coffee: { points: 3, r: 12 },
  change: { points: 0, r: 15 },
}

function drawBug(c, x, y) {
  c.strokeStyle = '#FCA5A5'
  c.lineWidth = 1.6
  for (const dy of [-5, 0, 5]) {
    c.beginPath()
    c.moveTo(x - 12, y + dy)
    c.lineTo(x + 12, y + dy)
    c.stroke()
  }
  c.fillStyle = '#F87171'
  c.beginPath()
  c.ellipse(x, y, 8, 10, 0, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = '#7F1D1D'
  c.fillRect(x - 0.8, y - 9, 1.6, 18)
}

function drawCoffee(c, x, y) {
  c.fillStyle = '#FFD166'
  c.beginPath()
  c.roundRect(x - 8, y - 8, 16, 17, [2, 2, 5, 5])
  c.fill()
  c.strokeStyle = '#FFD166'
  c.lineWidth = 2.2
  c.beginPath()
  c.arc(x + 9, y, 4.5, -Math.PI / 2, Math.PI / 2)
  c.stroke()
  c.strokeStyle = 'rgba(255,255,255,.55)'
  c.lineWidth = 1.4
  c.beginPath()
  c.moveTo(x - 3, y - 12)
  c.quadraticCurveTo(x - 6, y - 16, x - 3, y - 20)
  c.moveTo(x + 3, y - 12)
  c.quadraticCurveTo(x, y - 16, x + 3, y - 20)
  c.stroke()
}

function drawChange(c, x, y) {
  c.fillStyle = '#E2E8F0'
  c.beginPath()
  c.roundRect(x - 33, y - 11, 66, 20, 7)
  c.fill()
  c.beginPath()
  c.moveTo(x - 14, y + 8)
  c.lineTo(x - 19, y + 15)
  c.lineTo(x - 7, y + 8)
  c.fill()
  c.fillStyle = '#0C1127'
  c.font = '600 9px Inter, sans-serif'
  c.textAlign = 'center'
  c.fillText('1 small change', x, y + 2)
}

function drawLaptop(c, x) {
  const y = H - 18
  c.fillStyle = '#38BDF8'
  c.beginPath()
  c.roundRect(x - 26, y - 16, 52, 16, 3)
  c.fill()
  c.fillStyle = '#0C1127'
  c.fillRect(x - 22, y - 13, 44, 10)
  c.fillStyle = '#38BDF8'
  c.fillRect(x - 32, y, 64, 4)
}

export default function BugSquash() {
  const canvasRef = useRef(null)
  const game = useRef(null)
  const [state, setState] = useState('idle') // idle | playing | over
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(LIVES)
  const [time, setTime] = useState(GAME_S)
  const [best, setBest] = useState(0)

  useEffect(() => {
    try {
      setBest(Number(localStorage.getItem(BEST_KEY)) || 0)
    } catch {}
  }, [])

  useEffect(() => {
    if (state !== 'playing') return undefined
    const canvas = canvasRef.current
    const c = canvas.getContext('2d')
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = W * dpr
    canvas.height = H * dpr
    c.setTransform(dpr, 0, 0, dpr, 0, 0)

    const g = { x: W / 2, items: [], score: 0, lives: LIVES, start: performance.now(), lastSpawn: 0, keys: {} }
    game.current = g
    let raf = 0
    let last = performance.now()

    const end = () => {
      cancelAnimationFrame(raf)
      setState('over')
      try {
        const prev = Number(localStorage.getItem(BEST_KEY)) || 0
        if (g.score > prev) localStorage.setItem(BEST_KEY, String(g.score))
        setBest(Math.max(prev, g.score))
      } catch {
        setBest((b) => Math.max(b, g.score))
      }
    }

    const tick = (now) => {
      const dt = Math.min(48, now - last) / 1000
      last = now
      const elapsed = (now - g.start) / 1000
      const left = Math.max(0, GAME_S - elapsed)
      setTime(Math.ceil(left))

      if (g.keys.ArrowLeft) g.x -= 260 * dt
      if (g.keys.ArrowRight) g.x += 260 * dt
      g.x = Math.max(32, Math.min(W - 32, g.x))

      const rate = 0.75 - Math.min(0.4, elapsed / 60) // spawns get quicker
      if (now - g.lastSpawn > rate * 1000) {
        g.lastSpawn = now
        const r = Math.random()
        const kind = r < 0.58 ? 'bug' : r < 0.75 ? 'coffee' : 'change'
        g.items.push({ kind, x: 24 + Math.random() * (W - 48), y: -16, v: 70 + Math.random() * 50 + elapsed * 2.4 })
      }

      for (const it of g.items) it.y += it.v * dt
      g.items = g.items.filter((it) => {
        const caught = it.y > H - 40 && it.y < H - 10 && Math.abs(it.x - g.x) < 34 + KINDS[it.kind].r * 0.4
        if (caught) {
          if (it.kind === 'change') {
            g.lives -= 1
            setLives(g.lives)
          } else {
            g.score += KINDS[it.kind].points
            setScore(g.score)
          }
          return false
        }
        return it.y < H + 20
      })

      c.clearRect(0, 0, W, H)
      for (const it of g.items) {
        if (it.kind === 'bug') drawBug(c, it.x, it.y)
        else if (it.kind === 'coffee') drawCoffee(c, it.x, it.y)
        else drawChange(c, it.x, it.y)
      }
      drawLaptop(c, g.x)

      if (left <= 0 || g.lives <= 0) {
        end()
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const move = (e) => {
      const r = canvas.getBoundingClientRect()
      g.x = ((e.clientX - r.left) / r.width) * W
    }
    const down = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        g.keys[e.key] = true
      }
    }
    const up = (e) => {
      g.keys[e.key] = false
    }
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerdown', move)
    canvas.addEventListener('keydown', down)
    canvas.addEventListener('keyup', up)
    canvas.focus({ preventScroll: true })
    return () => {
      cancelAnimationFrame(raf)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerdown', move)
      canvas.removeEventListener('keydown', down)
      canvas.removeEventListener('keyup', up)
    }
  }, [state])

  const play = () => {
    setScore(0)
    setLives(LIVES)
    setTime(GAME_S)
    setState('playing')
  }

  return (
    <section className="gd-card gd-game" aria-labelledby="bug-squash-title">
      <div className="gd-game__top">
        <span>MINI GAME</span>
        <span aria-live="polite">
          SCORE {String(score).padStart(3, '0')} · {time}s{state === 'playing' ? ` · ${'♥'.repeat(Math.max(0, lives))}` : ''}
        </span>
      </div>
      <h3 id="bug-squash-title">Bug Squash</h3>
      {state === 'playing' ? (
        <canvas
          ref={canvasRef}
          className="gd-game__canvas"
          tabIndex={0}
          aria-label="Bug Squash game. Move the laptop with your mouse, finger or the left and right arrow keys."
        />
      ) : (
        <>
          <p>
            {state === 'over'
              ? `Shipped with ${score} points. Your best: ${best}.`
              : 'Help me ship before Friday. Catch the bugs and the coffee, and dodge the “one small change” messages.'}
          </p>
          <ul className="gd-game__legend">
            <li>bug +1</li>
            <li>coffee +3</li>
            <li className="is-bad">“small change” −1 life</li>
          </ul>
          <button type="button" className="gd-btn gd-btn--yellow" onClick={play}>
            {state === 'over' ? 'Play again' : `Play · ${GAME_S}s`}
          </button>
        </>
      )}
    </section>
  )
}
