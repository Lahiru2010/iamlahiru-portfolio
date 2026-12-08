'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import CharacterRig from './CharacterRig'
import BugSquash from './BugSquash'
import { EMAIL, RESUME_URL, socials, levels, services, EDUCATION } from '@/data/site'
import { portfolioSet } from '@/data/portfolio'

// The home page as one guided scroll. A single 3D me stays on screen (a sticky "stage") while the page scrolls:
//   hello → camera zooms into my face (about) → rewind to 2013 and level up through six jobs →
//   I step left and watch the projects stack up → I swap sides for what I do → contact + a mini game.
// One rAF loop turns scroll into a time `t` (in screen heights) and poses the character and the scenes from it.
// On phones and with reduced motion the stage unpins and every scene is laid out as a normal page (see guide.css).

const deck = portfolioSet.slice(0, 6)
const moreWork = portfolioSet.slice(6)
const linkedIn = socials.find((s) => s.label === 'LinkedIn')

const imgOf = (i) => `/images/journey/level/stage-${i + 1}.webp`
const actOf = (i) => `/images/journey/level/stage-${i + 1}-act.webp`
const ACT_MS = 4000
// Where the body sits in each level image: [left, right, width] in px of a 740px-tall image
const BOX = [[115, 312, 321], [26, 242, 297], [67, 340, 463], [38, 278, 301], [30, 299, 308], [120, 450, 572]]
const yearOf = (l) => l.date.match(/\d{4}/)?.[0] ?? ''
const deckImage = (p) => (p.image?.startsWith('/') ? p.image : p.cover)

// Timeline, in screen heights of scrolling
const T = {
  face: [1.0, 2.0], // zoomed on my face
  levels: [2.6, 7.6], // six levels across these
  work: [8.0, 12.4],
  services: [13.0, 15.6],
  end: 16.4,
}
// Character poses: face position on screen (fractions of the viewport) and height in screen heights
const POSES = [
  [0, { fx: 0.5, fy: 0.37, h: 1.25, o: 1 }],
  [0.2, { fx: 0.5, fy: 0.37, h: 1.25, o: 1 }],
  [T.face[0], { fx: 0.3, fy: 0.46, h: 2.6, o: 1 }],
  [T.face[1], { fx: 0.3, fy: 0.46, h: 2.6, o: 1 }],
  [T.levels[0] - 0.1, { fx: 0.5, fy: 0.5, h: 0.6, o: 0 }],
  [T.work[0] - 0.4, { fx: 0.22, fy: 0.52, h: 1.0, o: 0 }],
  [T.work[0], { fx: 0.21, fy: 0.47, h: 1.15, o: 1 }],
  [T.work[1], { fx: 0.21, fy: 0.47, h: 1.15, o: 1 }],
  [T.services[0], { fx: 0.79, fy: 0.47, h: 1.15, o: 1 }],
  [T.end, { fx: 0.79, fy: 0.47, h: 1.15, o: 1 }],
]
const ease = (x) => x * x * (3 - 2 * x)
const clamp01 = (x) => Math.max(0, Math.min(1, x))
const lerp = (a, b, k) => a + (b - a) * k
function poseAt(t) {
  let i = 0
  while (i < POSES.length - 2 && t > POSES[i + 1][0]) i++
  const [t0, a] = POSES[i]
  const [t1, b] = POSES[i + 1]
  const k = ease(clamp01((t - t0) / (t1 - t0 || 1)))
  return { fx: lerp(a.fx, b.fx, k), fy: lerp(a.fy, b.fy, k), h: lerp(a.h, b.h, k), o: lerp(a.o, b.o, k) }
}
// 0 → 1 → 0 over [in0, in1] … [out0, out1]
const fade = (t, in0, in1, out0, out1) =>
  Math.min(clamp01((t - in0) / (in1 - in0)), out0 === undefined ? 1 : 1 - clamp01((t - out0) / (out1 - out0)))
const stepOf = (t, [a, b], n) => Math.max(0, Math.min(n - 1, Math.floor(((t - a) / (b - a)) * n)))

function useLevelActs() {
  const blobs = useRef({})
  const [act, setAct] = useState({ i: -1, url: null })
  const play = useCallback((i) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    if (!blobs.current[i]) blobs.current[i] = fetch(actOf(i)).then((r) => (r.ok ? r.blob() : null)).catch(() => null)
    blobs.current[i].then((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      setAct({ i, url })
      setTimeout(() => {
        setAct((a) => (a.url === url ? { i: -1, url: null } : a))
        URL.revokeObjectURL(url)
      }, ACT_MS)
    })
  }, [])
  return [act, play]
}

function Deck({ items, active, side, render }) {
  return (
    <ol className={`gd-deck gd-deck--${side}`}>
      {items.map((it, i) => {
        const d = active - i
        const state = d < 0 ? 'is-next' : d === 0 ? 'is-on' : 'is-past'
        return (
          <li key={i} className={`gd-deck__card ${state}`} style={{ '--d': Math.min(d, 3) }} aria-current={d === 0 ? 'true' : undefined}>
            {render(it, i)}
          </li>
        )
      })}
    </ol>
  )
}

export default function GuideSite() {
  const trackRef = useRef(null)
  const meRef = useRef(null)
  const zoomRef = useRef(null)
  const gazeRef = useRef(null)
  const sceneRefs = useRef({})
  const [lv, setLv] = useState(0)
  const [work, setWork] = useState(0)
  const [svc, setSvc] = useState(0)
  const [act, playAct] = useLevelActs()

  useEffect(() => {
    const track = trackRef.current
    const me = meRef.current
    const zoom = zoomRef.current
    const photo = me.querySelector('.gd-me__photo')
    const mq = window.matchMedia('(max-width: 899px), (prefers-reduced-motion: reduce)')
    let raf = 0
    let top = 0
    let vh = window.innerHeight
    let vw = window.innerWidth
    const last = { lv: -1, work: -1, svc: -1 }

    const measure = () => {
      vh = window.innerHeight
      vw = document.documentElement.clientWidth
      top = track.getBoundingClientRect().top + window.scrollY
    }

    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (mq.matches) {
        gazeRef.current = null
        return
      }
      const t = Math.max(0, (window.scrollY - top) / vh)

      // the character: height h screen heights, face anchored at (fx, fy)
      const p = poseAt(t)
      const H = vh // the element is one screen tall; scale does the rest
      const Wd = H * (1081 / 1455)
      const x = p.fx * vw - 0.476 * Wd
      const y = p.fy * vh - 0.175 * H
      me.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${p.h.toFixed(4)})`
      me.style.opacity = p.o.toFixed(3)
      me.style.visibility = p.o < 0.01 ? 'hidden' : 'visible'
      // close up, a 4x picture of the head takes over from the canvas so the face stays sharp
      const z = clamp01((p.h - 1.7) / 0.9)
      zoom.style.opacity = z.toFixed(3)
      zoom.style.visibility = z < 0.01 ? 'hidden' : 'visible'
      // and the animated picture underneath fades out, or both show (a double outline)
      if (photo) photo.style.opacity = (1 - z).toFixed(3)

      // scenes
      const s = sceneRefs.current
      const set = (k, o) => {
        if (!s[k]) return
        s[k].style.opacity = o.toFixed(3)
        s[k].style.visibility = o < 0.01 ? 'hidden' : 'visible'
        s[k].style.transform = `translate3d(0, ${((1 - o) * 24).toFixed(1)}px, 0)`
      }
      set('hello', 1 - clamp01((t - 0.15) / 0.45))
      set('face', fade(t, T.face[0] - 0.25, T.face[0] + 0.1, T.face[1], T.face[1] + 0.3))
      set('levels', fade(t, T.levels[0] - 0.3, T.levels[0], T.levels[1] - 0.05, T.levels[1] + 0.3))
      set('work', fade(t, T.work[0] - 0.3, T.work[0], T.work[1], T.work[1] + 0.35))
      set('services', fade(t, T.services[0] - 0.3, T.services[0]))

      const nLv = stepOf(t, T.levels, levels.length)
      const nWork = stepOf(t, T.work, deck.length)
      const nSvc = stepOf(t, T.services, services.length)
      if (nLv !== last.lv) {
        if (last.lv !== -1 && t > T.levels[0] - 0.1 && t < T.levels[1]) playAct(nLv)
        last.lv = nLv
        setLv(nLv)
      }
      if (nWork !== last.work) setWork((last.work = nWork))
      if (nSvc !== last.svc) setSvc((last.svc = nSvc))

      // where he looks: at the panel, at the cards, or (in the hello scene) at you
      if (t < 0.6) gazeRef.current = null
      else if (t < T.levels[0]) gazeRef.current = { look: 0.2, lookY: 0, smile: 0.35 } // a glance only: the close-up picture faces you
      else if (t < T.services[0] - 0.3) gazeRef.current = { look: 0.85, lookY: 0.05, smile: 0.25 + 0.35 * (nWork === 0) }
      else gazeRef.current = { look: -0.85, lookY: 0.05, smile: 0.3 }
    }

    measure()
    window.addEventListener('resize', measure)
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', measure)
      ro.disconnect()
    }
  }, [playAct])

  const ref = (k) => (el) => (sceneRefs.current[k] = el)
  const L = levels[lv]
  const box = BOX[lv]

  return (
    <div className="gd" id="top">
      <header className="gd-header">
        <a href="#top" className="gd-logo" aria-label="I am Lahiru, back to top">
          iam<span>lahiru.</span>
        </a>
        <nav className="gd-nav" aria-label="Main">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
        </nav>
        <a href="#contact" className="gd-btn gd-btn--ghost gd-btn--sm">Say hello</a>
      </header>

      <div className="gd-track" ref={trackRef} style={{ '--end': T.end }}>
        {/* scroll targets for the nav, placed at each scene's moment */}
        <span className="gd-anchor" id="about" style={{ '--at': T.face[0] }} />
        <span className="gd-anchor" id="experience" style={{ '--at': T.levels[0] }} />
        <span className="gd-anchor" id="work" style={{ '--at': T.work[0] }} />
        <span className="gd-anchor" id="services" style={{ '--at': T.services[0] }} />

        <div className="gd-stage">
          <div className="gd-grain" aria-hidden="true" />
          <p className="gd-side" aria-hidden="true">UI/UX ENGINEER · DESIGN × CODE · SINCE 2013</p>

          <div className="gd-me" ref={meRef}>
            <CharacterRig className="gd-me__photo" alt="Lahiru Chathuranga as a 3D character" gazeRef={gazeRef} maxScale={1.3} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img ref={zoomRef} className="gd-me__zoom" src="/images/lahiru-hero-3d-face@4x.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          </div>

          <section className="gd-scene gd-hello" ref={ref('hello')} aria-labelledby="hello-title">
            <p className="gd-note gd-hello__note" aria-hidden="true">psst… scroll, I’ll show you around ↓</p>
            <div className="gd-hello__text">
              <h1 id="hello-title">Hey, I&apos;m <span className="gd-accent">Lahiru.</span></h1>
              <p>I design the product, then I build it. Figma to React, since 2013.</p>
              <span className="gd-scroll" aria-hidden="true">SCROLL</span>
            </div>
          </section>

          <section className="gd-scene gd-face" ref={ref('face')} aria-labelledby="face-title">
            <p className="gd-note">a closer look…</p>
            <h2 id="face-title">13 years, one face.</h2>
            <p className="gd-lead">
              I&apos;m a UI/UX engineer from Sri Lanka. I talk to users, design in Figma, and build the real thing in
              React and Next.js, with AI as my pair-programmer. Nothing gets lost between design and code, because it
              never changes hands.
            </p>
            <dl className="gd-facts">
              <div><dt>Now</dt><dd>Hadamithuru · freelance</dd></div>
              <div><dt>Since</dt><dd>2013 · six roles</dd></div>
              <div><dt>Studied</dt><dd>{EDUCATION}</dd></div>
            </dl>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="gd-btn gd-btn--ghost">Download CV</a>
          </section>

          <section className="gd-scene gd-levels" ref={ref('levels')} aria-labelledby="levels-title">
            <p className="gd-levels__year" aria-hidden="true">{yearOf(L)}</p>
            <div className="gd-levels__floor" aria-hidden="true" />
            <div className="gd-levels__hero" style={{ '--cx': (box[0] + box[1]) / 2 / box[2], '--ar': box[2] / 740 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={lv} src={act.i === lv && act.url ? act.url : imgOf(lv)} alt={`Lahiru in ${yearOf(L)}, ${L.role}`} />
            </div>
            <p className="gd-note gd-levels__note" aria-hidden="true">
              {lv === 0 ? 'me, 2013 — level 1 ↓' : lv === levels.length - 1 ? 'and that’s me now ↓' : 'level up! ↓'}
            </p>

            <div className="gd-levels__info">
              <p className="gd-kicker">EXPERIENCE · LEVEL SELECT</p>
              <span className="gd-lv">LV {lv + 1}</span>
              <h2 id="levels-title" key={`r${lv}`}>{L.role}</h2>
              <p className="gd-levels__org">{L.org} · {L.date}</p>
              <p className="gd-levels__quote">“{L.line}”</p>
            </div>

            <div className="gd-levels__unlocks">
              <p className="gd-kicker">UNLOCKED AT THIS LEVEL</p>
              <ul key={`u${lv}`}>
                {L.unlocks.map((u, i) => (
                  <li key={u} style={{ '--i': i }}><span><b>+</b> {u}</span>{lv > 0 && <em>NEW</em>}</li>
                ))}
              </ul>
              <p className="gd-xp"><span>XP 2013 → {yearOf(L)}</span><span>{lv + 1} / {levels.length}</span></p>
              <div className="gd-xp__bar"><span style={{ width: `${((lv + 1) / levels.length) * 100}%` }} /></div>
            </div>

            <ol className="gd-lineup" aria-label="All six levels">
              {levels.map((l, i) => (
                <li key={i} className={i < lv ? 'is-past' : i === lv ? 'is-on' : 'is-locked'}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imgOf(i)} alt="" />
                  <span>{yearOf(l)}</span>
                </li>
              ))}
            </ol>

            {/* phones / reduced motion: every level as a card */}
            <ol className="gd-levels__list">
              {levels.map((l, i) => (
                <li key={i} className="gd-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imgOf(i)} alt={`Lahiru in ${yearOf(l)}`} loading="lazy" />
                  <div>
                    <span className="gd-lv">LV {i + 1} · {yearOf(l)}</span>
                    <h3>{l.role}</h3>
                    <p className="gd-levels__org">{l.org} · {l.date}</p>
                    <p>{l.line}</p>
                    <p className="gd-levels__chips">{l.unlocks.map((u) => <span key={u}>+ {u}</span>)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="gd-scene gd-work" ref={ref('work')} aria-labelledby="work-title">
            <div className="gd-work__head">
              <h2 id="work-title">Selected work</h2>
              <p className="gd-count">{String(work + 1).padStart(2, '0')} / {String(deck.length).padStart(2, '0')}</p>
            </div>
            <p className="gd-note gd-work__note" aria-hidden="true">{work === 0 ? 'my favourite one →' : 'built this too →'}</p>
            <Deck
              items={deck}
              active={work}
              side="right"
              render={(p) => (
                <Link href={`/work/${p.slug}`} className="gd-proj">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={deckImage(p)} alt="" loading="lazy" />
                  <span className="gd-proj__shade" />
                  <span className="gd-proj__name">{p.title}</span>
                  <span className="gd-proj__cta">VIEW CASE STUDY ↗</span>
                  <span className="gd-proj__meta">{p.category}{p.year ? <><br /><span>{p.year}</span></> : null}</span>
                </Link>
              )}
            />
            <p className="gd-work__sum" key={work}>{deck[work].summary || deck[work].subTitle}</p>
          </section>

          <section className="gd-scene gd-services" ref={ref('services')} aria-labelledby="services-title">
            <div className="gd-services__head">
              <h2 id="services-title">What I do</h2>
              <p className="gd-count">{String(svc + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</p>
            </div>
            <Deck
              items={services}
              active={svc}
              side="left"
              render={(s, i) => (
                <div className="gd-svc">
                  <div className="gd-svc__body">
                    <span className="gd-svc__num">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <a href="#contact" className="gd-btn gd-btn--ink gd-btn--sm">LET&apos;S TALK →</a>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt="" loading="lazy" />
                </div>
              )}
            />
            <ul className="gd-chips" aria-hidden="true">
              {services.map((s, i) => <li key={s.title} className={i === svc ? 'is-on' : ''}>{s.title}</li>)}
            </ul>
          </section>
        </div>
      </div>

      {moreWork.length > 0 && (
        <section className="gd-more" aria-labelledby="more-title">
          <h2 id="more-title">More work</h2>
          <ul>
            {moreWork.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.cover} alt="" loading="lazy" />
                  <span>{p.title}</span>
                  <small>{p.category}</small>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="gd-contact" id="contact" aria-labelledby="contact-title">
        <div className="gd-contact__head">
          <p className="gd-note">so…</p>
          <h2 id="contact-title">Got an idea?<br />Let&apos;s build it.</h2>
        </div>
        <div className="gd-contact__row">
          <BugSquash />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="gd-contact__me" src="/images/lahiru-hero-3d.webp" alt="" aria-hidden="true" />
          <section className="gd-card gd-hello-card" aria-label="Get in touch">
            <p className="gd-kicker">GET IN TOUCH</p>
            <a href={`mailto:${EMAIL}`} className="gd-mail">{EMAIL}</a>
            <p>Open to UI/UX, frontend and design-engineering roles, and freelance products.</p>
            <div className="gd-row">
              <a href={`mailto:${EMAIL}`} className="gd-btn gd-btn--blue">Say hello</a>
              {linkedIn && <a href={linkedIn.href} target="_blank" rel="noopener noreferrer" className="gd-btn gd-btn--ghost">LinkedIn ↗</a>}
            </div>
          </section>
        </div>
      </section>

      <footer className="gd-footer">
        <span>© {new Date().getFullYear()} Lahiru Chathuranga</span>
        <span className="gd-footer__links">
          {socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
        </span>
      </footer>
    </div>
  )
}
