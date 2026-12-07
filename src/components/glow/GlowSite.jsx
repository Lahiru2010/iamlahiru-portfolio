'use client'

import { useRef, useState } from 'react'
import BrainCanvas from './BrainCanvas'
import HeroSplit from './HeroSplit'
import ExperienceLevels from './ExperienceLevels'
import LogoBubbles from './LogoBubbles'
import {
  EMAIL,
  RESUME_URL,
  socials,
  navLinks,
  devSkills,
  creativeSkills,
  aiCards,
  process,
} from '@/data/site'
import WorkSection from './WorkSection'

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

function Header() {
  return (
    <header className="g-header">
      <nav className="glass g-nav" aria-label="Main">
        <a href="#top" className="g-logo" aria-label="Lahiru Chathuranga, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="g-logo-img" src="/images/logo.png" alt="" width={160} height={182} />
        </a>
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

function Intro() {
  return (
    <section className="intro">
      <LogoBubbles className="intro-logo" />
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
  return (
    <div className="glow-site">
      <Header />
      <main>
        <HeroSplit />
        <Intro />
        <Skills />
        <AiSection />
        <WorkSection />
        <ExperienceLevels />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
