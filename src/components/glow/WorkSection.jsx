'use client'

import { useState } from 'react'
import Link from 'next/link'
import { portfolioSet } from '@/data/portfolio'

// How many non-featured projects show before "All projects" is clicked.
const VISIBLE_MORE = 3

const featured = portfolioSet.filter((p) => p.featured)
const others = portfolioSet.filter((p) => !p.featured)

function liveUrl(p) {
  return p.live || p.referenceLink || null
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* Big card (Hadamithuru = wide, ProfileFlow = tall) */
function FeaturedCard({ p, index }) {
  const live = liveUrl(p)
  return (
    <article
      className={`glass card wk-card wk-card--feat${index === 0 ? ' wk-card--wide' : ' wk-card--tall'}`}
      style={{ '--wk-accent': p.accent || '#8B5CF6' }}
    >
      <div className="wk-media">
        <div className="wk-media__glow" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.cover} alt={`${p.title} — ${p.subTitle}`} loading="lazy" />
      </div>

      <div className="wk-body">
        <p className="wk-meta">
          <span>{p.category}</span>
          {p.year && <span>{p.year}</span>}
        </p>
        <h3 className="work-title">
          <Link href={`/work/${p.slug}`} className="wk-stretch">
            {p.title}
          </Link>
        </h3>
        <p className="muted wk-text">{p.summary || p.subTitle}</p>
        <div className="wk-foot">
          <ul className="wk-tags">
            {p.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <span className="wk-actions">
            {live && (
              <a href={live} target="_blank" rel="noopener noreferrer" className="wk-live">
                Live site <ExternalIcon />
              </a>
            )}
            {p.prototype && (
              <a href={p.prototype} target="_blank" rel="noopener noreferrer" className="wk-live">
                Prototype <ExternalIcon />
              </a>
            )}
            <span className="wk-go" aria-hidden="true">
              Case study <Arrow />
            </span>
          </span>
        </div>
      </div>
    </article>
  )
}

/* Small card for client / older projects */
function ProjectCard({ p }) {
  const live = liveUrl(p)
  return (
    <article className="glass card wk-card wk-card--small">
      <div className="wk-thumb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.cover} alt={`${p.title} cover`} loading="lazy" width={585} height={352} />
      </div>
      <div className="wk-body wk-body--small">
        <p className="wk-meta">
          <span>{p.category}</span>
        </p>
        <h3 className="wk-small-title">
          <Link href={`/work/${p.slug}`} className="wk-stretch">
            {p.title}
          </Link>
        </h3>
        <p className="muted wk-small-text">{p.subTitle}</p>
        <div className="wk-foot wk-foot--small">
          <span className="wk-go" aria-hidden="true">
            View <Arrow />
          </span>
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer" className="wk-live">
              Live <ExternalIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function WorkSection() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? others : others.slice(0, VISIBLE_MORE)
  const hiddenCount = others.length - VISIBLE_MORE

  return (
    <section id="work" className="g-section g-section--wide">
      <div className="work-head">
        <div>
          <p className="kicker kicker--left">Selected work</p>
          <h2 className="h2g">
            Designed <span className="grad-text">and</span> built.
          </h2>
        </div>
        <p className="wk-intro muted">
          Products I designed and coded myself, plus client and earlier work since 2013. Open any card for the full story.
        </p>
      </div>

      <div className="wk-bento">
        {featured.map((p, i) => (
          <FeaturedCard key={p.slug} p={p} index={i} />
        ))}
      </div>

      <div className="wk-sub">
        <p className="wk-sub__label">Client &amp; earlier work</p>
        <span className="wk-sub__line" aria-hidden="true" />
      </div>

      <div id="all-projects" className="wk-grid">
        {visible.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>

      {hiddenCount > 0 && (
        <div className="wk-more">
          <button
            type="button"
            className="btn btn--md glass"
            aria-expanded={showAll}
            aria-controls="all-projects"
            onClick={() => setShowAll((v) => !v)}
          >
            {showAll ? 'Show fewer ↑' : `All projects (+${hiddenCount}) ↓`}
          </button>
        </div>
      )}
    </section>
  )
}
