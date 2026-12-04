'use client'

import { useEffect, useRef } from 'react'
import ContactForm from './ContactForm'
import { portfolioSet } from '@/data/portfolio'
import { profile, skillGroups, journey, socials, EMAIL, RESUME_URL } from '@/data/profile'

function Frame({ id, label, size, selected, className = '', children }) {
  return (
    <section id={`frame-${id}`} data-section={id} className={`ws-frame ${className}`} aria-label={label}>
      <p className="ws-frame__label">
        Frame · {label} <span>{size}</span>
      </p>
      <div className={`ws-frame__box ${selected ? 'is-selected' : ''}`}>
        {selected && (
          <>
            <span className="ws-handle ws-handle--tl" aria-hidden="true" />
            <span className="ws-handle ws-handle--tr" aria-hidden="true" />
            <span className="ws-handle ws-handle--bl" aria-hidden="true" />
            <span className="ws-handle ws-handle--br" aria-hidden="true" />
          </>
        )}
        {children}
      </div>
    </section>
  )
}

export default function Canvas({ selected, onSelectProject, onSectionInView, onNavigate }) {
  const canvasRef = useRef(null)
  const cursorRef = useRef(null)

  // Which section is in view → highlights it in the left panel
  useEffect(() => {
    const frames = canvasRef.current?.querySelectorAll('[data-section]') ?? []
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) onSectionInView(visible[0].target.dataset.section)
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: '-10% 0px -40% 0px' },
    )
    frames.forEach((f) => io.observe(f))
    return () => io.disconnect()
  }, [onSectionInView])

  // Multiplayer-style "You" cursor that follows the mouse (desktop only)
  useEffect(() => {
    const canvas = canvasRef.current
    const cursor = cursorRef.current
    if (!canvas || !cursor || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let raf = 0
    const move = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = canvas.getBoundingClientRect()
        cursor.style.transform = `translate(${e.clientX - r.left + 14}px, ${e.clientY - r.top + canvas.scrollTop + 14}px)`
        cursor.style.opacity = '1'
      })
    }
    const leave = () => (cursor.style.opacity = '0')
    canvas.addEventListener('mousemove', move)
    canvas.addEventListener('mouseleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      canvas.removeEventListener('mousemove', move)
      canvas.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <div className="ws-canvas" ref={canvasRef}>
      <div className="ws-canvas__inner">
        {/* HERO */}
        <Frame id="home" label="Hero" size="1440 × 900" selected={selected === null}>
          <div className="ws-hero">
            <div className="ws-hero__text">
              <p className="ws-eyebrow">
                {profile.role} · {profile.experience}
              </p>
              <h1>
                Hi, I&apos;m Lahiru.
                <br />I design it,
                <br />
                then I build it<span className="ws-accent">.</span>
              </h1>
              <p className="ws-hero__lead">
                Front-end engineer and product designer. Every frame on this canvas is a real project —
                click one to inspect it, or flip to <strong>Code</strong> to see how it&apos;s built.
              </p>
              <div className="ws-hero__cta">
                <button type="button" className="ws-btn ws-btn--dark" onClick={() => onNavigate('work')}>
                  See case studies
                </button>
                <a className="ws-btn ws-btn--ghost" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                  Download résumé
                </a>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ws-hero__photo" src="/images/my-self.png" alt="Lahiru Chathuranga" />
          </div>
          <div className="ws-comment">
            <span className="ws-comment__pin" aria-hidden="true">L</span>
            <span className="ws-comment__text">{profile.availability}</span>
          </div>
        </Frame>

        {/* CASE STUDIES */}
        <section id="frame-work" data-section="work" className="ws-frame" aria-label="Case studies">
          <p className="ws-frame__label">
            Section · Case studies <span>{portfolioSet.length} frames</span>
          </p>
          <div className="ws-grid">
            {portfolioSet.map((p, i) => (
              <div key={p.name} id={`project-${i}`} className="ws-pframe-wrap">
                <p className="ws-frame__label ws-frame__label--small">Frame · {p.title}</p>
                <button
                  type="button"
                  className={`ws-pframe ${selected === i ? 'is-selected' : ''}`}
                  aria-pressed={selected === i}
                  onClick={() => onSelectProject(selected === i ? null : i)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.cover} alt="" loading="lazy" />
                  {p.compare && <span className="ws-pframe__badge">Before / after</span>}
                  <span className="ws-pframe__meta">
                    <span className="ws-pframe__title">{p.title}</span>
                    <span className="ws-pframe__sub">{p.subTitle}</span>
                  </span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <Frame id="about" label="About" size="1440 × auto">
          <div className="ws-about">
            <div className="ws-about__bio">
              <p className="ws-eyebrow">About</p>
              <h2>Designing it and shipping it are the same job to me.</h2>
              <p>
                From a young age I&apos;ve been drawn to colours, forms and drawing. That turned into a love for
                UI/UX — where creativity and function meet — and a career blending design instincts with
                engineering.
              </p>
              <p>
                Since 2013 I&apos;ve designed and built products for banking, travel and trading at MillenniumIT,
                findmyfare and Creative Software — from first wireframe to production front-end.
              </p>
            </div>
            <div className="ws-about__skills">
              {skillGroups.map((g) => (
                <div key={g.title} className="ws-skillcard">
                  <p className="ws-skillcard__title">{g.title}</p>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="ws-journey">
            <p className="ws-eyebrow">Journey</p>
            <ol>
              {journey.map((j, i) => (
                <li key={i}>
                  <span className="ws-journey__year">{j.year}</span>
                  <span className="ws-journey__role">{j.role}</span>
                  <span className="ws-journey__org">{j.org}</span>
                </li>
              ))}
            </ol>
          </div>
        </Frame>

        {/* CONTACT */}
        <Frame id="contact" label="Contact" size="1440 × 720">
          <div className="ws-contact">
            <div className="ws-contact__text">
              <p className="ws-eyebrow">Contact</p>
              <h2>Have a product to design — and build?</h2>
              <p>Tell me what you&apos;re working on.</p>
              <a className="ws-contact__email" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              <ul className="ws-contact__links">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <ContactForm />
          </div>
        </Frame>

        <p className="ws-canvas__footer">© {new Date().getFullYear()} {profile.name} · Designed &amp; built by me</p>
      </div>

      <div className="ws-you" ref={cursorRef} aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 22 22">
          <path d="M3 2l15 7-6.5 2L9 18z" fill="#9745FF" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
        <span>You</span>
      </div>
    </div>
  )
}
