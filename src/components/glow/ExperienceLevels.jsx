'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { levels, EDUCATION, CAREER_START } from '@/data/site'

// "One character, levelling up": the same avatar grows from a kid with a sketchbook to
// a lead who builds with AI. On desktop the section is pinned while you scroll; each
// step unlocks the next character (locked ones are dark silhouettes) and fills the XP bar.
// Phones and reduced-motion get a simple stacked list instead.

const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty']
const imgOf = (i) => `/images/journey/level/stage-${i + 1}.webp`
const actOf = (i) => `/images/journey/level/stage-${i + 1}-act.webp`

// Each character has a short animated clip (made from an AI video, background removed):
// 80 frames at 20 fps, starting and ending in the standing pose. It plays once, then the
// still image takes over again. kid waves · headphones · paper plane · drawing · thumbs up · AI tap
const ACT_MS = 4000

// Where the body sits inside each image [left, right, image width] (images are 740px tall).
// The lineup is spaced by the body, so a thrown plane or AI sparkles can spill outside it.
const BOX = [[115, 312, 321], [26, 242, 297], [67, 340, 463], [38, 278, 301], [30, 299, 308], [120, 450, 572]]
// Top of the head in each still, as a share of its height (for the nameplate).
const HEAD = [0.274, 0.178, 0.091, 0.05, 0.03, 0.018]
const boxVars = (i) => ({ '--cw': (BOX[i][1] - BOX[i][0]) / 740, '--cx': BOX[i][0] / 740 })

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function useActs() {
  const [playing, setPlaying] = useState(() => levels.map(() => null)) // object URL while a clip plays
  const blobs = useRef({})
  const busy = useRef(new Set())
  const timers = useRef({})

  const load = useCallback((i) => {
    if (!blobs.current[i]) {
      blobs.current[i] = fetch(actOf(i))
        .then((r) => (r.ok ? r.blob() : null))
        .catch(() => null)
    }
    return blobs.current[i]
  }, [])

  const preload = useCallback(() => levels.forEach((_, i) => load(i)), [load])

  const play = useCallback(
    async (i) => {
      if (reduceMotion() || busy.current.has(i)) return
      busy.current.add(i)
      const blob = await load(i)
      if (!blob) {
        busy.current.delete(i)
        return
      }
      // A fresh object URL restarts the animation from its first frame every time.
      const url = URL.createObjectURL(blob)
      setPlaying((prev) => {
        const next = [...prev]
        next[i] = url
        return next
      })
      timers.current[i] = setTimeout(() => {
        setPlaying((prev) => {
          const next = [...prev]
          if (next[i] === url) next[i] = null
          return next
        })
        busy.current.delete(i)
        setTimeout(() => URL.revokeObjectURL(url), 1000)
      }, ACT_MS + 120)
    },
    [load]
  )

  useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), [])
  return [playing, play, preload]
}

function Frames({ i, src, alt = '' }) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(false), [src])
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imgOf(i)}
        alt={alt}
        draggable="false"
        className={`lv-frame lv-frame--base${src && ready ? ' is-hidden' : ''}`}
      />
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" aria-hidden="true" draggable="false" className="lv-frame lv-frame--act" onLoad={() => setReady(true)} />
      )}
    </>
  )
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
  const [playing, play, preload] = useActs()
  const listRef = useRef(null)
  const sectionRef = useRef(null)

  // Fetch the clips once the section gets close.
  useEffect(() => {
    const el = sectionRef.current
    if (!el || reduceMotion()) return undefined
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          preload()
          io.disconnect()
        }
      },
      { rootMargin: '1200px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [preload])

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

  // The character that just unlocked does its action (not on first load).
  const lastActive = useRef(null)
  useEffect(() => {
    if (!pinned) {
      lastActive.current = null
      return
    }
    if (lastActive.current !== null && lastActive.current !== active) play(active)
    lastActive.current = active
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
    const y = top + ((i + 0.5) / levels.length) * scrollable
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 })
    else window.scrollTo({ top: y, behavior: 'smooth' })
  }

  const lv = levels[active]


  return (
    <section ref={sectionRef} id="experience" className={`lv${pinned ? ' lv--pinned' : ''}`} aria-labelledby="lv-title">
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
              <div className="lv-lineup">
                <ol className="lv-row">
                  {levels.map((l, i) => {
                    const state = i < active ? 'past' : i === active ? 'now' : 'locked'
                    return (
                      <li key={l.date} className={`lv-char lv-char--${state}`} style={{ ...boxVars(i), '--head': HEAD[i] }}>
                        {state === 'now' && (
                          <div className="lv-plate" aria-live="polite">
                            <div className="lv-plate__in glass">
                              <span className={`lv-badge lv-badge--${l.tone}`}>LV {i + 1}</span>
                              <span className="lv-plate__txt">
                                <strong>{l.role}</strong>
                                <span>
                                  {l.org} · {l.date}
                                </span>
                              </span>
                            </div>
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => goTo(i)}
                          onMouseEnter={() => state === 'past' && play(i)}
                          aria-label={`Level ${i + 1}: ${l.role}, ${l.org}, ${l.date}`}
                          aria-current={state === 'now' ? 'step' : undefined}
                        >
                          <span className="lv-char__body" style={{ '--d': `${i * -0.6}s` }}>
                            <Frames i={i} src={playing[i]} />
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

              <div className="lv-info" key={active}>
                <p className="lv-info__line">“{lv.line}”</p>
                <Chips items={lv.unlocks} tone={lv.tone} />
                <p className="lv-info__xp">
                  XP {CAREER_START} → {active === levels.length - 1 ? 'now' : lv.date.split('–').pop().trim()}
                  <span> · Level 0 · {EDUCATION}</span>
                </p>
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
              <span className="lv-item__pic" style={{ '--d': `${i * -0.6}s`, ...boxVars(i) }}>
                <Frames i={i} src={playing[i]} alt={`Lahiru as ${l.role}`} />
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
