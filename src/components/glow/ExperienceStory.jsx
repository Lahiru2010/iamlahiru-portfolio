'use client'

import { useEffect, useRef } from 'react'
import { story, CAREER_START } from '@/data/site'

// "Twelve years, two lanes, one story": a calm, scroll-drawn line that drifts between a
// dev lane and a design lane. Each chapter fades in as the line reaches it.
// Desktop draws a curved SVG line; phones get a simple vertical line on the left.

const STEP = 260 // px between chapters
const TOP = 90 // first stop, from the top of the stage
const VIEW_W = 1440

const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty']

const LANE_X = { w: 720, m: 720, v: 960, c: 480 } // in the 1440-wide drawing

function buildPath(points) {
  const [first, ...rest] = points
  let d = `M${first.x} ${first.y - 90} C ${first.x} ${first.y - 50}, ${first.x} ${first.y - 30}, ${first.x} ${first.y}`
  let prev = first
  for (const p of rest) {
    const m = (p.y - prev.y) * 0.55
    d += ` C ${prev.x} ${prev.y + m}, ${p.x} ${p.y - m}, ${p.x} ${p.y}`
    prev = p
  }
  return d
}

export default function ExperienceStory() {
  const stageRef = useRef(null)
  const pathRef = useRef(null)
  const dotRef = useRef(null)
  const chapterRefs = useRef([])
  const mobileLineRef = useRef(null)

  const points = story.map((s, i) => ({ x: LANE_X[s.lane], y: TOP + i * STEP }))
  const end = { x: 720, y: TOP + story.length * STEP - 40 }
  const height = end.y + 20
  const d = buildPath([...points, end])

  const years = new Date().getFullYear() - CAREER_START
  const yearsWord = NUMBER_WORDS[years] || String(years)

  useEffect(() => {
    const stage = stageRef.current
    const path = pathRef.current
    if (!stage || !path) return undefined
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const chapters = chapterRefs.current
    if (reduce) {
      chapters.forEach((el) => el?.classList.add('is-in'))
      path.style.strokeDashoffset = '0'
      if (mobileLineRef.current) mobileLineRef.current.style.transform = 'scaleY(1)'
      return undefined
    }

    const total = path.getTotalLength()
    path.style.strokeDasharray = `${total}`
    let raf = 0

    const update = () => {
      raf = 0
      const r = stage.getBoundingClientRect()
      const vh = window.innerHeight
      // the "pen" sits 60% down the screen
      const reach = Math.max(0, Math.min(r.height, vh * 0.6 - r.top))
      const progress = r.height ? reach / r.height : 0

      // desktop line: find the length where the line reaches this height
      let lo = 0
      let hi = total
      const targetY = (reach / r.height) * height
      for (let k = 0; k < 18; k++) {
        const mid = (lo + hi) / 2
        if (path.getPointAtLength(mid).y < targetY) lo = mid
        else hi = mid
      }
      path.style.strokeDashoffset = String(total - lo)
      const pt = path.getPointAtLength(lo)
      if (dotRef.current) {
        dotRef.current.style.left = `${(pt.x / VIEW_W) * 100}%`
        dotRef.current.style.top = `${(pt.y / height) * 100}%`
        dotRef.current.style.opacity = progress > 0.002 && progress < 0.998 ? '1' : '0'
      }
      if (mobileLineRef.current) mobileLineRef.current.style.transform = `scaleY(${progress})`

      chapters.forEach((el) => {
        if (!el) return
        const cr = el.getBoundingClientRect()
        if (cr.top < vh * 0.78) el.classList.add('is-in')
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [height])

  return (
    <section id="experience" className="xs">
      <div className="xs-glow xs-glow--c" aria-hidden="true" />
      <div className="xs-glow xs-glow--v" aria-hidden="true" />
      <header className="xs-head">
        <p className="xs-kicker">EXPERIENCE</p>
        <h2 className="xs-title">
          {yearsWord} years, <em>two lanes,</em> one story.
        </h2>
        <p className="xs-lead">A designer who learned to code, and never had to pick a side. Follow the line.</p>
      </header>

      <div className="xs-lanes" aria-hidden="true">
        <span className="xs-lane xs-lane--c">← DEV</span>
        <span className="xs-lane xs-lane--v">DESIGN →</span>
      </div>

      <div className="xs-stage" ref={stageRef} style={{ '--xs-h': `${height}px` }}>
        <svg className="xs-svg" viewBox={`0 0 ${VIEW_W} ${height}`} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="xs-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#67E8F9" />
              <stop offset="1" stopColor="#D8B4FE" />
            </linearGradient>
          </defs>
          <path d={d} className="xs-path xs-path--ghost" vectorEffect="non-scaling-stroke" />
          <path d={d} className="xs-path xs-path--glow" vectorEffect="non-scaling-stroke" />
          <path d={d} className="xs-path xs-path--line" ref={pathRef} vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="xs-traveller" ref={dotRef} aria-hidden="true" />
        <span className="xs-mline" aria-hidden="true">
          <span ref={mobileLineRef} />
        </span>

        <ol className="xs-list">
          {story.map((s, i) => {
            const p = points[i]
            const side = s.lane === 'v' ? 'right' : s.lane === 'c' ? 'left' : s.side
            return (
              <li
                key={s.role + s.date}
                ref={(el) => (chapterRefs.current[i] = el)}
                className={`xs-ch xs-ch--${s.lane} xs-ch--${side}`}
                style={{ '--x': `${(p.x / VIEW_W) * 100}%`, '--y': `${(p.y / height) * 100}%` }}
              >
                <span className="xs-node" aria-hidden="true" />
                <div className="xs-text">
                  <span className="xs-year" aria-hidden="true">
                    {s.year}
                  </span>
                  <p className="xs-date">
                    {s.date}
                    <span> · {s.tag}</span>
                  </p>
                  <h3 className="xs-role">{s.role}</h3>
                  <p className="xs-org">{s.org}</p>
                  <p className="xs-line">{s.line}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="xs-end">
        <p className="xs-end__q">…and the next chapter?</p>
        <p className="xs-end__cta">
          Open to UI/UX, frontend and design-engineering roles. <a href="#contact">Let&apos;s talk →</a>
        </p>
      </div>
    </section>
  )
}
