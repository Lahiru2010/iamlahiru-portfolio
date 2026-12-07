'use client'

import { useEffect, useRef } from 'react'

// "Half developer / half designer" hero.
// Two versions of me, two worlds: left of the divider is the developer layer (the real photo; logic, code,
// AI pair-programming), right of it the designer layer (my 3D avatar, lined up with the photo; UX, colour,
// type, AI exploration). The divider follows the cursor
// (or a finger), and sweeps by itself until someone moves over the hero. Code and design symbols
// stream out from behind the character. Everything animates through refs, so React never re-renders.

const STAGE_W = 1440
const STAGE_H = 820
const MOBILE_MAX = 820

const DEV_GLYPHS = ['{ }', '</>', '=>', '()', '[ ]', ';', '&&', '||', '0', '1', '#', '$', 'fn', '::', '!=', '++', '<div>', 'npm', '===', '{...}', 'git', 'λ', '%', '?:', 'AI', '✦ ai()']
const CRE_GLYPHS = ['✦', '○', '△', '□', 'Aa', '✎', '◐', '⬡', '❋', '¶', '◇', '✿', '◎', '♡', '✧', '⬢', 'Rr', '◑', '☆', '⌒', '∿', '❖', '●', '▲', '✦ AI', 'UX']
const DEV_COLORS = ['#22D3EE', '#67E8F9', '#4ADE80', '#A5F3FC', '#38BDF8']
const CRE_COLORS = ['#F472B6', '#C4B5FD', '#FBBF24', '#F9A8D4', '#A78BFA']

function makeSeeds(n, salt, glyphs, colors) {
  let seed = salt
  const rnd = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  return Array.from({ length: n }, (_, i) => ({
    a: rnd() * Math.PI * 2,
    sp: 0.06 + rnd() * 0.08,
    ph: rnd(),
    rot: (rnd() - 0.5) * 220,
    size: 16 + Math.round(rnd() * 18),
    g: glyphs[i % glyphs.length],
    color: colors[Math.floor(rnd() * colors.length)],
  }))
}

const DEV_SEEDS = makeSeeds(30, 11, DEV_GLYPHS, DEV_COLORS)
const CRE_SEEDS = makeSeeds(30, 29, CRE_GLYPHS, CRE_COLORS)

function Particles({ seeds, kind, setRef }) {
  return (
    <div className={`hs-parts hs-parts--${kind}`} aria-hidden="true">
      {seeds.map((s, i) => (
        <span
          key={i}
          ref={(el) => setRef(i, el)}
          style={{ fontSize: s.size, color: s.color, textShadow: `0 0 12px ${s.color}` }}
        >
          {s.g}
        </span>
      ))}
    </div>
  )
}

// Pixel trail that dissolves out of the code window towards the shoulder (photo coordinates, 420×726 box).
const PIXELS = (() => {
  let seed = 7
  const rnd = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const out = []
  for (let i = 0; i < 64; i++) {
    const t = Math.pow(rnd(), 0.8)
    const cx = 112 - t * 118
    const cy = 214 + t * 132
    const spread = 10 + t * 34
    out.push({
      x: Math.round((cx + (rnd() - 0.5) * 2 * spread) / 7) * 7,
      y: Math.round((cy + (rnd() - 0.5) * 2 * spread * 0.7) / 7) * 7,
      s: rnd() < 0.3 ? 12 : rnd() < 0.6 ? 9 : 7,
      o: (0.95 - t * 0.55).toFixed(2),
      c: ['#22D3EE', '#67E8F9', '#0EA5B7', '#A5F3FC'][Math.floor(rnd() * 4)],
      d: (rnd() * 4).toFixed(2),
      dur: (3 + rnd() * 3).toFixed(2),
      dx: Math.round(-6 - rnd() * 14),
      dy: Math.round(-4 + rnd() * 10),
    })
  }
  return out
})()

function DevArt() {
  return (
    <div className="hs-art" aria-hidden="true">
      {PIXELS.map((p, i) => (
        <span
          key={i}
          className="hs-pix"
          style={{
            left: p.x,
            top: p.y,
            width: p.s,
            height: p.s,
            background: p.c,
            '--o': p.o,
            '--dx': `${p.dx}px`,
            '--dy': `${p.dy}px`,
            animationDelay: `-${p.d}s`,
            animationDuration: `${p.dur}s`,
          }}
        />
      ))}
      <div className="hs-win">
        <div className="hs-win__bar">
          <i style={{ background: '#F87171' }} />
          <i style={{ background: '#FBBF24' }} />
          <i style={{ background: '#4ADE80' }} />
        </div>
        <p className="hs-win__tag">&lt;/&gt;</p>
        <div className="hs-win__lines">
          <span style={{ width: 34, background: '#A78BFA' }} />
          <span style={{ width: 34, background: '#FACC15' }} />
          <span style={{ width: 30, background: '#64748B' }} />
        </div>
        <div className="hs-win__lines">
          <span style={{ width: 14, background: '#64748B' }} />
          <span style={{ width: 36, background: '#22D3EE' }} />
          <span style={{ width: 32, background: '#F472B6' }} />
          <span style={{ width: 14, background: '#64748B' }} />
        </div>
      </div>
    </div>
  )
}

function CreArt() {
  return (
    <div className="hs-art" aria-hidden="true">
      <svg className="hs-pen" width="420" height="726" viewBox="0 0 420 726">
        <path className="hs-pen__link" d="M296 220 C 296 210, 300 204, 304 202" />
        <path className="hs-pen__path" d="M296 220 C 340 226, 372 250, 388 290 S 404 350, 408 384" />
        <circle cx="296" cy="220" r="5" />
        <circle cx="388" cy="290" r="5" />
        <circle cx="408" cy="384" r="5" />
      </svg>
      <div className="hs-frame">
        <i style={{ left: -5, top: -5 }} />
        <i style={{ right: -5, top: -5 }} />
        <i style={{ left: -5, bottom: -5 }} />
        <i style={{ right: -5, bottom: -5 }} />
        <div className="hs-frame__card">
          <span className="hs-frame__img">
            <svg width="40" height="32" viewBox="0 0 40 32">
              <circle cx="12" cy="10" r="4" fill="#EDE9FE" />
              <path d="M2 30 L14 17 L22 24 L28 18 L38 30 Z" fill="#EDE9FE" />
            </svg>
          </span>
          <span className="hs-frame__lines">
            <span style={{ width: '100%' }} />
            <span style={{ width: '70%' }} />
          </span>
        </div>
        <svg className="hs-frame__cursor" width="26" height="30" viewBox="0 0 24 28">
          <path d="M3 2 L3 22 L8.5 17 L12.5 26 L16 24.5 L12 15.8 L19.5 15.5 Z" fill="#1E1B4B" stroke="#F4F3FF" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="hs-swatch">
        <span style={{ background: '#B9A3F5' }} />
        <span style={{ background: '#F28DB2' }} />
        <span style={{ background: '#7C3AED' }} />
      </div>
    </div>
  )
}

function AiBadge() {
  return <span className="hs-ai">✦ AI</span>
}

function DevLayer({ layerRef, setPart }) {
  return (
    <div className="hs-layer hs-layer--dev" ref={layerRef} aria-hidden="true">
      <div className="hs-dots" />
      <Particles seeds={DEV_SEEDS} kind="dev" setRef={setPart} />
      <div className="hs-stage">
        <div className="hs-desk hs-card hs-card--code" style={{ left: 96, top: 132, width: 350 }}>
          <p className="hs-card__bar">
            <span>Hero.jsx</span>
            <AiBadge />
          </p>
          <pre className="hs-code">
            {`const lahiru = {
  stack: ['React', 'Next.js', 'Vue'],
  ships: () => ideas.map(build),
`}
            <span className="hs-ghost">{`  pairWith: 'AI',  // suggestion`}</span>
            <span className="hs-caret">▍</span>
            {`
}`}
          </pre>
          <p className="hs-card__foot">Tab ↹ accept · reviewed by me</p>
        </div>

        <div className="hs-desk hs-card hs-card--code hs-term" style={{ left: 1000, top: 132, width: 344 }}>
          <p className="hs-card__bar">~/iamlahiru — zsh</p>
          <p style={{ color: '#C4B5FD', paddingTop: 12 }}>✦ ai › refactor Hero into components</p>
          <p style={{ color: '#4ADE80' }}>✓ 3 files changed · tests pass</p>
          <p style={{ color: '#E2E8F0' }}>$ npm run build</p>
          <p style={{ color: '#4ADE80', paddingBottom: 14 }}>✓ Compiled successfully</p>
        </div>

        <div className="hs-desk hs-chips" style={{ left: 112, top: 600 }}>
          <span>&lt;Hero split /&gt;</span>
          <span style={{ color: '#67E8F9', borderColor: 'rgba(103,232,249,.3)' }}>if (idea) ship()</span>
        </div>

        <div className="hs-desk hs-gridbox" style={{ left: 1060, top: 600 }}>
          <i style={{ left: -4, top: -4 }} />
          <i style={{ right: -4, top: -4 }} />
          <i style={{ left: -4, bottom: -4 }} />
          <i style={{ right: -4, bottom: -4 }} />
          <span className="hs-gridbox__label">div.grid · 240 × 150</span>
          <span className="hs-gridbox__grid" />
        </div>

        <DevArt />
        <div className="hs-photo hs-photo--dev">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/lahiru-hero.webp" alt="" width={700} height={1210} />
          <span className="hs-mask hs-mask--tint" />
          <span className="hs-mask hs-mask--scan" />
        </div>
      </div>
    </div>
  )
}

function CreLayer({ layerRef, setPart }) {
  return (
    <div className="hs-layer hs-layer--cre" ref={layerRef}>
      <div className="hs-blob hs-blob--a" aria-hidden="true" />
      <div className="hs-blob hs-blob--b" aria-hidden="true" />
      <Particles seeds={CRE_SEEDS} kind="cre" setRef={setPart} />
      <div className="hs-stage">
        <div className="hs-desk hs-card hs-card--cre" style={{ left: 96, top: 132, width: 350, padding: 16 }} aria-hidden="true">
          <div className="hs-prompt">
            <AiBadge />
            <span>3 onboarding layouts, calm &amp; trustworthy</span>
          </div>
          <div className="hs-variants">
            <div className="hs-variant">
              <span style={{ height: 30, background: '#C4B5FD' }} />
              <span style={{ height: 6, width: '70%', background: '#A78BFA' }} />
              <span style={{ height: 12, marginTop: 'auto', background: '#8B5CF6' }} />
            </div>
            <div className="hs-variant is-picked">
              <span style={{ width: 26, height: 26, borderRadius: '50%', background: '#F9A8D4' }} />
              <span style={{ height: 6, width: '80%', background: '#F472B6' }} />
              <span style={{ height: 6, width: '55%', background: '#FBCFE8' }} />
              <span style={{ height: 12, marginTop: 'auto', background: '#EC4899' }} />
            </div>
            <div className="hs-variant hs-variant--grid">
              <span style={{ height: 26, background: '#FDE68A' }} />
              <span style={{ height: 26, background: '#FCD34D' }} />
              <span style={{ height: 6, gridColumn: 'span 2', background: '#F59E0B' }} />
            </div>
          </div>
          <p className="hs-note">AI explores · I pick &amp; refine in Figma</p>
        </div>

        <div className="hs-desk hs-card hs-card--cre" style={{ left: 1000, top: 132, width: 344, padding: '16px 20px' }} aria-hidden="true">
          <div className="hs-type">
            <span className="hs-type__aa">Aa</span>
            <span className="hs-type__meta">
              <strong>Space Grotesk</strong>
              <span>Display · 66 / 0.95</span>
            </span>
          </div>
          <div className="hs-swatches">
            {['#8B5CF6', '#C4B5FD', '#F472B6', '#FBBF24', '#F4F3FF'].map((c) => (
              <span key={c} style={{ background: c }} />
            ))}
          </div>
        </div>

        <div className="hs-desk hs-flow" style={{ left: 96, top: 600 }} aria-hidden="true">
          <span>Landing</span>
          <b>→</b>
          <span>Sign up</span>
          <b>→</b>
          <span className="is-goal">Match ✓</span>
        </div>
        <p className="hs-desk hs-flow__label" style={{ left: 96, top: 654 }} aria-hidden="true">
          USER FLOW · 3 TAPS TO VALUE
        </p>

        <div className="hs-desk hs-phone" style={{ left: 1050, top: 572 }} aria-hidden="true">
          <span style={{ width: 34, height: 34, borderRadius: '50%', background: '#C4B5FD' }} />
          <span style={{ height: 8, width: '75%', background: '#DDD6FE' }} />
          <span style={{ height: 56, borderRadius: 12, background: 'linear-gradient(135deg, #F9A8D4, #C4B5FD)' }} />
          <span style={{ height: 8, width: '60%', background: '#EDE9FE' }} />
          <span style={{ height: 26, marginTop: 'auto', borderRadius: 999, background: '#8B5CF6' }} />
        </div>
        <div className="hs-desk hs-cursor" style={{ left: 1166, top: 730 }} aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path d="M3 2l7 19 2.5-8.5L21 10z" fill="#F472B6" stroke="#FFF" strokeWidth="1.2" />
          </svg>
          <span>Lahiru</span>
        </div>
        <svg className="hs-desk hs-bezier" width="140" height="120" viewBox="0 0 140 120" style={{ left: 1230, top: 600 }} aria-hidden="true">
          <path d="M6 110 C 30 10, 100 10, 134 70" fill="none" stroke="#F472B6" strokeWidth="3" />
          <line x1="6" y1="110" x2="30" y2="10" stroke="rgba(196,181,253,.6)" strokeWidth="1" />
          <line x1="134" y1="70" x2="100" y2="10" stroke="rgba(196,181,253,.6)" strokeWidth="1" />
          <circle cx="30" cy="10" r="5" fill="#0C0716" stroke="#C4B5FD" strokeWidth="2" />
          <circle cx="100" cy="10" r="5" fill="#0C0716" stroke="#C4B5FD" strokeWidth="2" />
          <rect x="1" y="105" width="10" height="10" fill="#F4F3FF" />
          <rect x="129" y="65" width="10" height="10" fill="#F4F3FF" />
        </svg>

        <CreArt />
        <div className="hs-photo hs-photo--cre">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/lahiru-hero-avatar.webp" alt="Lahiru Chathuranga as a 3D avatar" width={700} height={1210} fetchPriority="high" />
          <span className="hs-mask hs-mask--warm" />
        </div>
      </div>
    </div>
  )
}

export default function HeroSplit() {
  const sectionRef = useRef(null)
  const devRef = useRef(null)
  const creRef = useRef(null)
  const lineRef = useRef(null)
  const handleRef = useRef(null)
  const devPctRef = useRef(null)
  const crePctRef = useRef(null)
  const devTextRef = useRef(null)
  const creTextRef = useRef(null)
  const devParts = useRef([])
  const creParts = useRef([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let W = 0
    let scale = 1
    let origin = { x: 0, y: 0 }
    let spread = 1
    let x = 0
    let target = 0
    let pointerInside = false
    let lastPointer = -Infinity
    let raf = 0
    let visible = true
    const t0 = performance.now()

    const measure = () => {
      W = section.clientWidth
      const mobile = W <= MOBILE_MAX
      scale = mobile ? 1 : Math.min(1, W / STAGE_W)
      section.style.setProperty('--hs-scale', String(scale))
      const photo = section.querySelector('.hs-photo--cre')
      const sr = section.getBoundingClientRect()
      const pr = photo.getBoundingClientRect()
      origin = { x: pr.left - sr.left + pr.width / 2, y: pr.top - sr.top + pr.height * 0.2 }
      spread = mobile ? 0.55 : scale
      if (!x) x = target = W / 2
    }

    const placeParts = (parts, seeds, t) => {
      for (let i = 0; i < seeds.length; i++) {
        const el = parts[i]
        if (!el) continue
        const s = seeds[i]
        const p = (t * s.sp + s.ph) % 1
        const d = (70 + p * 620) * spread
        const px = origin.x + Math.cos(s.a) * d
        const py = origin.y + Math.sin(s.a) * d * 0.72
        el.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) translate(-50%, -50%) rotate(${(s.rot * p).toFixed(1)}deg) scale(${(0.55 + p * 0.85).toFixed(2)})`
        el.style.opacity = (Math.sin(p * Math.PI) * 0.85).toFixed(2)
      }
    }

    const apply = () => {
      const cx = Math.max(24, Math.min(W - 24, x))
      devRef.current.style.clipPath = `inset(0 ${W - cx}px 0 0)`
      creRef.current.style.clipPath = `inset(0 0 0 ${cx}px)`
      lineRef.current.style.transform = `translateX(${cx}px)`
      handleRef.current.style.transform = `translateX(${cx}px) translateX(-50%)`
      const dev = Math.round((cx / W) * 100)
      devPctRef.current.textContent = `${dev}%`
      crePctRef.current.textContent = `${100 - dev}%`
      const half = W / 2
      devTextRef.current.style.opacity = (0.35 + 0.65 * Math.min(1, cx / half)).toFixed(2)
      creTextRef.current.style.opacity = (0.35 + 0.65 * Math.min(1, (W - cx) / half)).toFixed(2)
    }

    const tick = (now) => {
      if (!visible) {
        raf = 0
        return
      }
      raf = requestAnimationFrame(tick)
      const t = (now - t0) / 1000
      // sweep by itself while nobody is pointing (and for 2.5s after they leave)
      if (!pointerInside && now - lastPointer > 2500) target = W / 2 + Math.sin(t / 1.4) * W * 0.21
      x += (target - x) * 0.14
      apply()
      placeParts(devParts.current, DEV_SEEDS, t)
      placeParts(creParts.current, CRE_SEEDS, t)
    }

    const onMove = (e) => {
      const r = section.getBoundingClientRect()
      target = e.clientX - r.left
      lastPointer = performance.now()
      if (reduce) {
        x = target
        apply()
      }
    }
    const onEnter = (e) => {
      if (e.pointerType === 'mouse') pointerInside = true
    }
    const onLeave = () => {
      pointerInside = false
      lastPointer = performance.now()
    }
    const onResize = () => {
      measure()
      if (reduce) {
        apply()
        placeParts(devParts.current, DEV_SEEDS, 3)
        placeParts(creParts.current, CRE_SEEDS, 3)
      }
    }

    measure()
    window.addEventListener('resize', onResize)
    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerenter', onEnter)
    section.addEventListener('pointerleave', onLeave)

    let io = null
    if (reduce) {
      onResize()
    } else {
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        if (visible && !raf) raf = requestAnimationFrame(tick)
      })
      io.observe(section)
      raf = requestAnimationFrame(tick)
    }

    return () => {
      cancelAnimationFrame(raf)
      io?.disconnect()
      window.removeEventListener('resize', onResize)
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerenter', onEnter)
      section.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section className="hs" id="top" ref={sectionRef}>
      <DevLayer layerRef={devRef} setPart={(i, el) => (devParts.current[i] = el)} />
      <CreLayer layerRef={creRef} setPart={(i, el) => (creParts.current[i] = el)} />

      <div className="hs-stage hs-stage--text">
        <div className="hs-side hs-side--dev" ref={devTextRef}>
          <p className="hs-side__kicker">&lt;left-brain&gt;</p>
          <h1 className="hs-h">
            Half<br />developer.
          </h1>
          <p className="hs-side__sub">logic · code · ✦ AI</p>
        </div>
        <div className="hs-side hs-side--cre" ref={creTextRef}>
          <p className="hs-side__kicker">✦ right brain</p>
          <p className="hs-h hs-h--cre">
            Half<br />designer.
          </p>
          <p className="hs-side__sub">UX · colour · type · ✦ AI</p>
        </div>
      </div>

      <div className="hs-line" ref={lineRef} aria-hidden="true" />
      <div className="hs-handle" ref={handleRef} aria-hidden="true">
        <span className="hs-handle__dev">
          &lt;/&gt; <span ref={devPctRef}>50%</span>
        </span>
        <span className="hs-ai">✦ AI</span>
        <span className="hs-handle__cre">
          <span ref={crePctRef}>50%</span> ✦
        </span>
      </div>
      <p className="hs-hint">Point or drag across me: left is logic, right is feeling, and AI works on both sides.</p>
    </section>
  )
}
