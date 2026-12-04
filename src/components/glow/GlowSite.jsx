'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import BrainCanvas from './BrainCanvas'
import {
  EMAIL,
  RESUME_URL,
  socials,
  navLinks,
  devSkills,
  creativeSkills,
  aiCards,
  featuredWork,
  experience,
  process,
} from '@/data/site'
import { portfolioSet } from '@/data/portfolio'

const linkedIn = socials.find((s) => s.label === 'LinkedIn')

/* ---------- small pieces ---------- */

function AiIcon({ name }) {
  const common = { width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none', strokeWidth: 1.6, 'aria-hidden': true }
  if (name === 'prototype')
    return (
      <svg {...common} stroke="#67E8F9">
        <path d="M4 5h16v11H4zM8 20h8M12 16v4" />
        <path d="M8 10l2 2-2 2M13 14h3" />
      </svg>
    )
  if (name === 'code')
    return (
      <svg {...common} stroke="#A78BFA">
        <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
      </svg>
    )
  return (
    <svg {...common} stroke="#F4F3FF">
      <path d="M12 3l2.2 5.3L19.5 10l-5.3 2.2L12 17.5l-2.2-5.3L4.5 10l5.3-1.7z" />
      <path d="M18 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
    </svg>
  )
}

function WorkArt({ kind }) {
  if (kind === 'hadamithuru')
    return (
      <div className="work-art work-art--pink" aria-hidden="true">
        <div className="work-art__browser">
          <div className="work-art__bar" />
          <div className="work-art__tile" style={{ background: '#FBCFE8' }} />
          <div className="work-art__tile" style={{ background: '#F9A8D4' }} />
          <div className="work-art__tile" style={{ background: '#FBCFE8' }} />
        </div>
      </div>
    )
  return (
    <div className="work-art work-art--cyan" aria-hidden="true">
      <div className="work-art__phone" style={{ height: 250 }}>
        <div className="work-art__avatar" />
        <div className="work-art__line" style={{ width: '70%' }} />
        <div className="work-art__block" style={{ height: 70, background: '#E0E7FF' }} />
      </div>
      <div className="work-art__phone" style={{ height: 210 }}>
        <div className="work-art__block" style={{ height: 60, background: '#A5B4FC' }} />
        <div className="work-art__line" style={{ width: '80%' }} />
      </div>
    </div>
  )
}

/* ---------- sections ---------- */

function Header() {
  return (
    <header className="g-header">
      <nav className="glass g-nav" aria-label="Main">
        <a href="#top" className="g-logo">LC</a>
        <span className="nav-links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </span>
        <a href="#contact" className="btn btn--light btn--sm">Contact</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="orb hero-orb" />
      <div className="ring hero-ring" />
      <div className="ring2 hero-ring2" />
      <div className="hero-far">
        <span className="glass chip-f" style={{ left: '31%', top: '9%' }}>React</span>
        <span className="glass chip-f" style={{ right: '31%', top: '13%' }}>Figma</span>
        <span className="glass chip-f" style={{ right: '29%', bottom: '20%' }}>✦ AI workflow</span>
      </div>
      <div className="hero-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/lahiru-hero.webp" alt="Lahiru Chathuranga" width={700} height={1210} fetchPriority="high" />
      </div>
      <div className="side-h side-h--left">
        <p className="eyebrow eyebrow--cyan">LEFT BRAIN</p>
        <h1 className="h1g">Half<br />developer.</h1>
        <p className="side-sub">React · Next.js · Vue · AI</p>
      </div>
      <div className="side-h side-h--right">
        <p className="eyebrow eyebrow--violet">RIGHT BRAIN</p>
        <p className="h1g h1g--violet">Half<br />designer.</p>
        <p className="side-sub">Figma · UX · Design systems</p>
      </div>
    </section>
  )
}

function Intro() {
  return (
    <section className="intro">
      <p className="intro-text">
        I&apos;m Lahiru Chathuranga — a UI/UX engineer who designs in Figma, builds in React, Next.js and Vue,
        and works side by side with AI to ship faster. Since 2013.
      </p>
      <div className="btn-row">
        <a href="#work" className="btn btn--grad">View projects</a>
        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn glass">Download CV</a>
      </div>
    </section>
  )
}

function Skills() {
  const [side, setSide] = useState(null)
  const hoverRef = useRef(null)
  const tiltRef = useRef(0)

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const s = e.clientX - r.left < r.width / 2 ? 'L' : 'R'
    hoverRef.current = s
    tiltRef.current = (e.clientY - r.top) / r.height - 0.5
    if (s !== side) setSide(s)
  }
  const onLeave = () => {
    hoverRef.current = null
    tiltRef.current = 0
    setSide(null)
  }

  return (
    <section id="skills" className="g-section g-section--wide">
      <div className="sec-head">
        <p className="kicker">Skills</p>
        <h2 className="h2g">Two halves, one brain.</h2>
        <p className="sec-lead">
          Hover a hemisphere. The pulses running between them are AI — the bridge I use on both sides to go from
          idea to shipped product faster.
        </p>
      </div>
      <div className="tri">
        <article className={`glass hemi hemi--dev${side === 'L' ? ' is-active' : ''}`}>
          <p className="eyebrow eyebrow--cyan">LEFT HEMISPHERE</p>
          <h3 className="hemi-title">Development</h3>
          <p className="muted">Fast, accessible frontends from reusable components — and the APIs and data behind them.</p>
          <ul className="pills pills--cyan">
            {devSkills.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </article>

        <div className="brain" onMouseMove={onMove} onMouseLeave={onLeave}>
          <div className="brain-glow" aria-hidden="true" />
          <BrainCanvas hoverRef={hoverRef} tiltRef={tiltRef} />
          <p className="brain-legend">
            <span className="c-cyan">DEV</span> · <span className="ai-badge">AI</span> · <span className="c-violet">CREATIVE</span>
          </p>
        </div>

        <article className={`glass hemi hemi--cre${side === 'R' ? ' is-active' : ''}`}>
          <p className="eyebrow eyebrow--violet">RIGHT HEMISPHERE</p>
          <h3 className="hemi-title">Creative</h3>
          <p className="muted">Research, flows and interfaces that feel simple — designed so developers can build them as drawn.</p>
          <ul className="pills pills--violet">
            {creativeSkills.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </article>
      </div>
    </section>
  )
}

function AiSection() {
  return (
    <section id="ai" className="g-section">
      <div className="sec-head">
        <p className="kicker">AI in my workflow</p>
        <h2 className="h2g">
          Human taste. <span className="grad-text">AI speed.</span>
        </h2>
      </div>
      <div className="grid-auto grid-auto--280">
        {aiCards.map((c) => (
          <div key={c.title} className="glass card ai-card">
            <AiIcon name={c.icon} />
            <h3>{c.title}</h3>
            <p className="muted">{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Work() {
  const [showAll, setShowAll] = useState(false)
  return (
    <section id="work" className="g-section">
      <div className="work-head">
        <div>
          <p className="kicker kicker--left">Selected work</p>
          <h2 className="h2g">Designed and built.</h2>
        </div>
        <button
          type="button"
          className="btn btn--md glass"
          aria-expanded={showAll}
          aria-controls="all-projects"
          onClick={() => setShowAll((v) => !v)}
        >
          {showAll ? 'Show less ↑' : 'All projects →'}
        </button>
      </div>

      <div className="two">
        {featuredWork.map((w) => {
          const Tag = w.href ? 'a' : 'div'
          return (
            <Tag key={w.key} className="glass card work-card" {...(w.href ? { href: w.href, target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <WorkArt kind={w.key} />
              <div>
                <h3 className="work-title">{w.title}</h3>
                <p className="muted work-text">{w.text}</p>
              </div>
              <p className="work-tags">
                {w.tags.map((t, i) => (
                  <span key={t}>
                    {i > 0 && <span aria-hidden="true">· </span>}
                    {t}
                  </span>
                ))}
              </p>
            </Tag>
          )
        })}
      </div>

      {showAll && (
        <div id="all-projects" className="all-projects">
          {portfolioSet.map((p) => {
            const Tag = p.referenceLink ? 'a' : 'div'
            return (
              <Tag
                key={p.name}
                className="glass card project-card"
                {...(p.referenceLink ? { href: p.referenceLink, target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.cover} alt="" loading="lazy" width={585} height={352} />
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p className="muted">{p.subTitle}</p>
                </div>
              </Tag>
            )
          })}
        </div>
      )}
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="g-section g-section--narrow">
      <p className="kicker">Experience</p>
      <h2 className="h2g center mb-40">Since 2013.</h2>
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.role + e.org + e.date} className={`glass tl-item tl-item--${e.tone}`}>
            <span className="tl-dot" aria-hidden="true" />
            <p className="tl-date">{e.date}</p>
            <h3 className="tl-role">{e.role}</h3>
            <p className="muted">{e.org}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="g-section">
      <h2 className="h2g center mb-36">How I work.</h2>
      <div className="grid-auto grid-auto--240">
        {process.map((s) => (
          <div key={s.n} className="glass card step">
            <p className={`step-n step-n--${s.tone}`}>{s.n}</p>
            <h3>{s.title}</h3>
            <p className="muted">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="g-section g-section--contact">
      <div className="glass contact-box">
        <div className="orb contact-orb" />
        <div className="contact-inner">
          <h2 className="h2g h2g--xl">
            Let&apos;s build something<br />people enjoy using.
          </h2>
          <p className="contact-lead">Open to UI/UX, frontend and design-engineering roles and freelance projects.</p>
          <div className="btn-row">
            <a href={`mailto:${EMAIL}`} className="btn btn--light btn--lg">{EMAIL}</a>
            <a href={linkedIn.href} target="_blank" rel="noopener noreferrer" className="btn btn--lg glass">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="g-footer">
      <span>© {new Date().getFullYear()} Lahiru Chathuranga</span>
      <span className="footer-links">
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
        ))}
      </span>
    </footer>
  )
}

/* ---------- page ---------- */

export default function GlowSite() {
  const rootRef = useRef(null)
  const frame = useRef(0)

  // Mouse parallax for the hero: writes CSS variables instead of React state.
  const onMove = useCallback((e) => {
    const root = rootRef.current
    if (!root) return
    const r = root.getBoundingClientRect()
    const y = e.clientY - r.top
    if (y > 900) return
    const mx = ((e.clientX - r.left) / r.width) * 2 - 1
    const my = (y / 900) * 2 - 1
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      root.style.setProperty('--mx', mx.toFixed(3))
      root.style.setProperty('--my', my.toFixed(3))
    })
  }, [])

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  return (
    <div ref={rootRef} className="glow-site" onMouseMove={onMove}>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Skills />
        <AiSection />
        <Work />
        <Experience />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
