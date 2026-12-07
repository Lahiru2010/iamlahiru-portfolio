'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { levels, EDUCATION, CAREER_START } from '@/data/site'

// "One character, levelling up": the same avatar grows from a kid with a sketchbook to
// a lead who builds with AI. On desktop the section is pinned while you scroll; each
// step unlocks the next character (locked ones are dark silhouettes) and fills the XP bar.
// Phones and reduced-motion get a simple stacked list instead.

const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty']
const imgOf = (i, f = 'base') => `/images/journey/level/stage-${i + 1}${f === 'base' ? '' : `-${f}`}.webp`
const FRAMES = ['base', 'a', 'b']

// Each character's little action, as [frame, ms] steps. a = start of the action, b = its peak.
const ACTS = [
  [['a', 140], ['b', 220], ['a', 220], ['b', 220], ['a', 220], ['b', 220], ['a', 260], ['base', 0]], // waves hi
  [['a', 320], ['b', 1700], ['a', 260], ['base', 0]], // puts the headphones on
  [['a', 380], ['b', 1400], ['base', 0]], // throws the paper plane
  [['a', 320], ['b', 1600], ['a', 260], ['base', 0]], // draws on the tablet
  [['a', 260], ['b', 1500], ['a', 220], ['base', 0]], // thumbs up
  [['a', 320], ['b', 1500], ['a', 260], ['base', 0]], // taps — the AI sparkle bursts
]

// Plays a character's action by stepping through its frames.
function useActs() {
  const [frames, setFrames] = useState(() => levels.map(() => 'base'))
  const timers = useRef({})
  const play = useCallback((i) => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    clearTimeout(timers.current[i])
    const steps = ACTS[i] || []
    let k = 0
    const next = () => {
      const [f, ms] = steps[k] || ['base', 0]
      setFrames((prev) => {
        const copy = [...prev]
        copy[i] = f
        return copy
      })
      k += 1
      if (k < steps.length) timers.current[i] = setTimeout(next, ms)
    }
    next()
  }, [])
  useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), [])
  return [frames, play]
}

function Frames({ i, frame, alt = '' }) {
  return FRAMES.map((f) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={f}
      src={imgOf(i, f)}
      alt={f === 'base' ? alt : ''}
      aria-hidden={f === 'base' ? undefined : true}
      draggable="false"
      className={`lv-frame lv-frame--${f}${frame === f ? ' is-on' : ''}`}
    />
  ))
}

function Chips({ items, tone }) {
  return (
    <ul className={`lv-chips lv-chips--${tone}`}>
      {items.map((u) => (
        <li key={u}>
          <span aria-hidden="true">+</span> {u}
        </li>
      ))}
    </ul>
  )
}

export default function ExperienceLevels() {
  const trackRef = useRef(null)
  const [active, setActive] = useState(levels.length - 1)
  const [progress, setProgress] = useState(1)
  const [pinned, setPinned] = useState(false)
  const [frames, play] = useActs()
  const listRef = useRef(null)

  const years = new Date().getFullYear() - CAREER_START
  const yearsWord = NUMBER_WORDS[years] || String(years)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    const mq = window.matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)')
    let raf = 0

    const update = () => {
      raf = 0
      if (!mq.matches) return
      const r = track.getBoundingClientRect()
      const scrollable = r.height - window.innerHeight
      const p = scrollable > 0 ? Math.min(1, Math.max(0, -r.top / scrollable)) : 1
      setProgress(p)
      setActive(Math.min(levels.length - 1, Math.floor(p * levels.length * 0.999)))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const onMq = () => {
      setPinned(mq.matches)
      if (!mq.matches) {
        setActive(levels.length - 1)
        setProgress(1)
      } else update()
    }
    onMq()
    mq.addEventListener('change', onMq)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      mq.removeEventListener('change', onMq)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // The character that just unlocked does its action.
  useEffect(() => {
    if (pinned) play(active)
  }, [active, pinned, play])

  // Phones: each card acts once when it scrolls into view.
  useEffect(() => {
    if (pinned || !listRef.current) return undefined
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            play(Number(e.target.dataset.i))
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.6 }
    )
    listRef.current.querySelectorAll('.lv-item[data-i]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pinned, play])

  // Clicking a character scrolls to its step.
  const goTo = (i) => {
    const track = trackRef.current
    play(i)
    if (!pinned || !track) return setActive(i)
    const top = track.getBoundingClientRect().top + window.scrollY
    const scrollable = track.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + ((i + 0.5) / levels.length) * scrollable, behavior: 'smooth' })
  }

  const lv = levels[active]

  return (
    <section id="experience" className={`lv${pinned ? ' lv--pinned' : ''}`} aria-labelledby="lv-title">
      <div ref={trackRef} className="lv-track" style={{ '--lv-steps': levels.length }}>
        <div className="lv-stage">
          <div className="lv-glow lv-glow--c" aria-hidden="true" />
          <div className="lv-glow lv-glow--v" aria-hidden="true" />

          <header className="lv-head">
            <p className="xs-kicker">EXPERIENCE</p>
            <h2 id="lv-title" className="xs-title">
              {yearsWord} years. <em>One character.</em>
            </h2>
            <p className="lv-lead">
              From a kid with a sketchbook to a lead who builds with AI — every job added something to the kit.
              {pinned && ' Scroll to level up.'}
            </p>
          </header>

          {/* ---------- pinned desktop scene ---------- */}
          {pinned && (
            <div className="lv-scene">
              <div className="lv-hud">
                <div className="lv-card glass" key={active}>
                  <p className="lv-card__lvl">
                    <span className={`lv-badge lv-badge--${lv.tone}`}>LV {active + 1}</span>
                    {lv.date}
                  </p>
                  <h3 className="lv-card__role">{lv.role}</h3>
                  <p className="lv-card__org">{lv.org}</p>
                  <p className="lv-card__line">{lv.line}</p>
                  <p className="lv-card__unl">Unlocked</p>
                  <Chips items={lv.unlocks} tone={lv.tone} />
                </div>

                <div className="lv-xp" aria-hidden="true">
                  <div className="lv-xp__top">
                    <span>XP</span>
                    <span>
                      {CAREER_START} → {active === levels.length - 1 ? 'now' : lv.date.split('–').pop().trim()}
                    </span>
                  </div>
                  <div className="lv-xp__bar">
                    <span style={{ transform: `scaleX(${Math.max(0.04, progress)})` }} />
                  </div>
                  <p className="lv-xp__edu">Level 0 · {EDUCATION}</p>
                </div>
              </div>

              <ol className="lv-row">
                {levels.map((l, i) => {
                  const state = i < active ? 'past' : i === active ? 'now' : 'locked'
                  return (
                    <li key={l.date} className={`lv-char lv-char--${state}`}>
                      <button
                        type="button"
                        onClick={() => goTo(i)}
                        onMouseEnter={() => state === 'past' && play(i)}
                        aria-label={`Level ${i + 1}: ${l.role}, ${l.org}, ${l.date}`}
                        aria-current={state === 'now' ? 'step' : undefined}
                      >
                        <span className="lv-char__body" style={{ '--d': `${i * -0.6}s` }}>
                          <Frames i={i} frame={frames[i]} />
                          {state !== 'locked' && (
                            <span
                              className="lv-say"
                              aria-hidden="true"
                              style={{ bottom: `calc(${(1 - l.head.top) * 100}% + 20px)`, left: `${l.head.x * 100}%` }}
                            >
                              {l.say}
                            </span>
                          )}
                        </span>
                        <span className="lv-char__tag">{state === 'locked' ? '?' : l.date.match(/\d{4}/)[0]}</span>
                      </button>
                    </li>
                  )
                })}
              </ol>
              <div className="lv-ground" aria-hidden="true">
                <span style={{ transform: `scaleX(${Math.max(0.04, progress)})` }} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ---------- phones / reduced motion: stacked list ---------- */}
      {!pinned && (
        <ol className="lv-list" ref={listRef}>
          {levels.map((l, i) => (
            <li key={l.date} className="lv-item glass" data-i={i} onClick={() => play(i)}>
              <span className="lv-item__pic" style={{ '--d': `${i * -0.6}s` }}>
                <Frames i={i} frame={frames[i]} alt={`Lahiru as ${l.role}`} />
              </span>
              <div>
                <p className="lv-card__lvl">
                  <span className={`lv-badge lv-badge--${l.tone}`}>LV {i + 1}</span>
                  {l.date}
                </p>
                <h3 className="lv-card__role">{l.role}</h3>
                <p className="lv-card__org">{l.org}</p>
                <p className="lv-item__line">{l.line}</p>
                <Chips items={l.unlocks} tone={l.tone} />
              </div>
            </li>
          ))}
          <li className="lv-item__edu">Level 0 · {EDUCATION}</li>
        </ol>
      )}

      <div className="xs-end lv-end">
        <p className="xs-end__q">…and the next level?</p>
        <p className="xs-end__cta">
          Open to UI/UX, frontend and design-engineering roles. <a href="#contact">Let&apos;s talk →</a>
        </p>
      </div>
    </section>
  )
}
