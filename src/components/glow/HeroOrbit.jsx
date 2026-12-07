'use client'

import { useEffect, useRef, useState } from 'react'
import { orbit } from '@/data/site'

// "Design & code, in orbit." hero.
// Everything I do circles one idea: the skills and projects travel on a tilted ellipse around me. The half of the
// ring that is behind me is drawn under the photo, the front half over it, so chips pass behind my head.
// One chip at a time swings to the front and is named in the caption (bottom left). After the last one the ring
// dims, a halo lights up and the headline turns to "One person. Everything around it." — then it starts again.
// Positions animate through refs in one rAF loop; React only re-renders when the active chip or phase changes.

const N = orbit.length
const STEP = (Math.PI * 2) / N
const HOLD_MS = 2600 // time each chip spends at the front
const CORE_MS = 5600 // "centre of gravity" phase
const TILT = (-4 * Math.PI) / 180
const STACKED_MAX = 1100 // below this the hero stacks (text, photo, text)

function Icon({ name }) {
  const p = { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  switch (name) {
    case 'ux':
      return <svg {...p}><path d="M12 3l2.2 5.3L19.5 10l-5.3 2.2L12 17.5l-2.2-5.3L4.5 10l5.3-1.7z" /></svg>
    case 'proto':
      return <svg {...p}><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M10 4v16" /></svg>
    case 'system':
      return <svg {...p}><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></svg>
    case 'code':
      return <svg {...p}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></svg>
    case 'ai':
      return <svg {...p}><path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6z" /><path d="M18 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" /></svg>
    case 'bolt':
      return <svg {...p}><path d="M13 3L5 14h6l-1 7 8-11h-6z" /></svg>
    case 'heart':
      return <svg {...p}><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" /></svg>
    default:
      return <span className="ho-chip__num">13</span>
  }
}

function Label({ parts }) {
  return (
    <>
      {parts[0]}
      {parts[1] && (
        <>
          {' '}
          <em>{parts[1]}</em>
        </>
      )}
    </>
  )
}

export default function HeroOrbit() {
  const sectionRef = useRef(null)
  const figureRef = useRef(null)
  const chipRefs = useRef([])
  const backRingRef = useRef(null)
  const frontRingRef = useRef(null)
  const backSvgRef = useRef(null)
  const frontSvgRef = useRef(null)
  const haloRef = useRef(null)
  const ctl = useRef({ jump: null, pause: false })

  const [active, setActive] = useState(0)
  const [core, setCore] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const figure = figureRef.current
    if (!section || !figure) return undefined
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    let PW = 0
    let PH = 0
    let cx = 0
    let cy = 0
    let rx = 0
    let ry = 0
    let stacked = false

    // timeline
    let target = 0 // unwrapped index of the chip being brought to the front
    let shown = 0 // eased version of target
    let coreTarget = 0
    let coreAmt = 0
    let phaseStart = performance.now()
    let inCore = false
    let pausedAt = 0
    let raf = 0
    let last = performance.now()
    let visible = true

    const measure = () => {
      const W = section.clientWidth
      stacked = W <= STACKED_MAX
      PW = figure.clientWidth
      PH = figure.clientHeight
      cx = PW / 2
      cy = PH * 0.265
      const vis = figure.parentElement.clientWidth
      rx = Math.min(PW * 0.92, stacked ? vis / 2 - 34 : W * 0.28)
      ry = rx * (stacked ? 0.26 : 0.2)
      for (const svg of [backSvgRef.current, frontSvgRef.current]) {
        svg.setAttribute('viewBox', `0 0 ${PW} ${PH}`)
        svg.setAttribute('width', PW)
        svg.setAttribute('height', PH)
      }
    }

    const render = () => {
      const r = rx * (1 + coreAmt * 0.07)
      const rY = ry * (1 + coreAmt * 0.07)
      const tiltDeg = (TILT * 180) / Math.PI
      const back = backRingRef.current
      back.setAttribute('cx', cx)
      back.setAttribute('cy', cy)
      back.setAttribute('rx', r)
      back.setAttribute('ry', rY)
      back.setAttribute('transform', `rotate(${tiltDeg} ${cx} ${cy})`)
      const front = frontRingRef.current
      front.setAttribute('d', `M ${cx - r} ${cy} A ${r} ${rY} 0 0 0 ${cx + r} ${cy}`)
      front.setAttribute('transform', `rotate(${tiltDeg} ${cx} ${cy})`)
      back.parentNode.style.opacity = (1 - coreAmt * 0.45).toFixed(3)
      front.parentNode.style.opacity = (1 - coreAmt * 0.45).toFixed(3)

      const base = Math.PI / 2 - shown * STEP
      const cosT = Math.cos(TILT)
      const sinT = Math.sin(TILT)
      for (let i = 0; i < N; i++) {
        const el = chipRefs.current[i]
        if (!el) continue
        const a = base + i * STEP
        const ex = Math.cos(a) * r
        const ey = Math.sin(a) * rY
        const x = cx + ex * cosT - ey * sinT
        const y = cy + ex * sinT + ey * cosT
        const depth = Math.sin(a) // 1 = front, -1 = back
        const s = 0.8 + 0.2 * ((depth + 1) / 2)
        const op = (depth >= 0 ? 0.55 + depth * 0.45 : 0.55 + depth * 0.35) * (1 - coreAmt * 0.72)
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${s.toFixed(3)})`
        el.style.opacity = op.toFixed(3)
        el.style.zIndex = depth > 0 ? String(30 + Math.round(depth * 10)) : String(10 + Math.round((depth + 1) * 5))
      }
      for (const h of haloRef.current.children) {
        h.style.opacity = coreAmt.toFixed(3)
        h.style.transform = `translate(-50%, -50%) scale(${(0.85 + coreAmt * 0.15).toFixed(3)})`
      }
    }

    const tick = (now) => {
      if (!visible) {
        raf = 0
        return
      }
      raf = requestAnimationFrame(tick)
      const dt = Math.min(64, now - last)
      last = now

      if (ctl.current.pause) {
        if (!pausedAt) pausedAt = now
      } else if (pausedAt) {
        phaseStart += now - pausedAt
        pausedAt = 0
      }

      if (!pausedAt) {
        const elapsed = now - phaseStart
        if (inCore && elapsed > CORE_MS) {
          inCore = false
          coreTarget = 0
          target += 1
          phaseStart = now
          setCore(false)
          setActive(((target % N) + N) % N)
        } else if (!inCore && elapsed > HOLD_MS) {
          const idx = ((target % N) + N) % N
          if (idx === N - 1) {
            inCore = true
            coreTarget = 1
            setCore(true)
          } else {
            target += 1
            setActive(((target % N) + N) % N)
          }
          phaseStart = now
        }
      }

      const k = 1 - Math.exp(-dt / 260)
      shown += (target - shown) * k
      coreAmt += (coreTarget - coreAmt) * (1 - Math.exp(-dt / 420))
      render()
    }

    ctl.current.jump = (i) => {
      if (i === N) {
        // jump to the centre-of-gravity phase
        const idx = ((target % N) + N) % N
        target += (N - 1 - idx)
        inCore = true
        coreTarget = 1
        setCore(true)
        setActive(N - 1)
      } else {
        const idx = ((target % N) + N) % N
        let d = i - idx
        if (d > N / 2) d -= N
        if (d < -N / 2) d += N
        target += d
        inCore = false
        coreTarget = 0
        setCore(false)
        setActive(i)
      }
      phaseStart = performance.now()
      if (reduce) {
        shown = target
        coreAmt = coreTarget
        render()
      }
    }

    const onResize = () => {
      measure()
      render()
    }

    measure()
    render()
    window.addEventListener('resize', onResize)
    const ro = new ResizeObserver(onResize)
    ro.observe(figure)

    let io = null
    if (!reduce) {
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        if (visible && !raf) {
          last = performance.now()
          raf = requestAnimationFrame(tick)
        }
      })
      io.observe(section)
      raf = requestAnimationFrame(tick)
    }

    return () => {
      cancelAnimationFrame(raf)
      io?.disconnect()
      ro.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const item = orbit[active]

  return (
    <section className={`ho${core ? ' is-core' : ''}`} id="top" ref={sectionRef}>
      <div className="ho-bg" aria-hidden="true" />

      <div className="ho-text">
        <p className="ho-kicker">— UI/UX ENGINEER · SINCE 2013</p>
        <h1 className="ho-h">
          <span className={`ho-h__v${core ? '' : ' is-on'}`}>
            Design &amp;<br />code,<br /><em>in orbit.</em>
          </span>
          <span className={`ho-h__v${core ? ' is-on' : ''}`} aria-hidden="true">
            One person.<br />Everything<br /><em>around it.</em>
          </span>
        </h1>
      </div>

      <div className="ho-visual">
        <div className="ho-glow" aria-hidden="true" />
        <div className="ho-figure" ref={figureRef}>
          <svg className="ho-ring ho-ring--back" ref={backSvgRef} aria-hidden="true">
            <defs>
              <linearGradient id="ho-ring-g" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#A78BFA" />
                <stop offset="1" stopColor="#67E8F9" />
              </linearGradient>
            </defs>
            <ellipse ref={backRingRef} fill="none" stroke="url(#ho-ring-g)" strokeOpacity=".28" strokeWidth="1.2" />
          </svg>

          {/* halo: back half behind my head, front half over it */}
          <span className="ho-halos" ref={haloRef} aria-hidden="true">
            <span className="ho-halo ho-halo--back" />
            <span className="ho-halo ho-halo--front" />
          </span>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ho-photo" src="/images/lahiru-hero.webp" alt="Lahiru Chathuranga" width={700} height={1210} fetchPriority="high" />

          <svg className="ho-ring ho-ring--front" ref={frontSvgRef} aria-hidden="true">
            <path ref={frontRingRef} fill="none" stroke="url(#ho-ring-g)" strokeOpacity=".55" strokeWidth="1.4" />
          </svg>

          <ul className="ho-chips" aria-label="In orbit">
            {orbit.map((o, i) => (
              <li
                key={o.title}
                ref={(el) => (chipRefs.current[i] = el)}
                className={`ho-chip${!core && i === active ? ' is-active' : ''}`}
                onPointerEnter={() => (ctl.current.pause = true)}
                onPointerLeave={() => (ctl.current.pause = false)}
              >
                <button type="button" onClick={() => ctl.current.jump?.(i)} aria-label={`${o.title} — ${o.sub}`}>
                  <span className="ho-chip__icon"><Icon name={o.icon} /></span>
                  <span className="ho-chip__txt">
                    <strong>{o.title}</strong>
                    <span className="ho-chip__sub">{o.sub}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="ho-aside">
        <p>
          Everything I do circles one idea: products people enjoy using — designed in Figma, built in React, shipped
          with AI.
        </p>
        <a href="#work" className="ho-btn">View my work <span aria-hidden="true">↗</span></a>
      </div>

      <div className="ho-caption" aria-live="polite">
        <p className="ho-caption__k">{core ? 'THE CENTRE OF GRAVITY' : `IN ORBIT · ${String(active + 1).padStart(2, '0')}`}</p>
        <p className="ho-caption__t" key={core ? 'core' : active}>
          {core ? (
            <>Half designer. <em>Half developer.</em></>
          ) : (
            <Label parts={item.label} />
          )}
        </p>
      </div>

      <div className="ho-dashes" role="group" aria-label="Choose what is in orbit">
        {[...orbit, null].map((o, i) => (
          <button
            key={i}
            type="button"
            className={(core ? i === N : i === active) ? 'is-on' : ''}
            aria-label={o ? o.title : 'The centre of gravity'}
            aria-pressed={core ? i === N : i === active}
            onClick={() => ctl.current.jump?.(i)}
          />
        ))}
      </div>
    </section>
  )
}
