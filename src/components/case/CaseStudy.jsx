import Link from 'next/link'
import CompareSlider from './CompareSlider'
import FullPreview from './FullPreview'
import { portfolioSet, slugOf } from '@/data/portfolio'
import { EMAIL } from '@/data/profile'

const ICON_FILE = { jq: 'jquery' }
const techIcon = (icon) => `/images/techs/portfolio/${ICON_FILE[icon] || icon}.png`
const pad = (n) => String(n).padStart(2, '0')

export default function CaseStudy({ index }) {
  const p = portfolioSet[index]
  const total = portfolioSet.length
  const prev = portfolioSet[(index - 1 + total) % total]
  const next = portfolioSet[(index + 1) % total]
  const cs = p.caseStudy || {}
  const tools = [...p.designTech, ...p.devTech]

  const blocks = [
    cs.problem && { title: 'Problem', text: cs.problem },
    { title: 'What I did', text: cs.role || p.description },
    cs.outcome && { title: 'Outcome', text: cs.outcome },
  ].filter(Boolean)

  return (
    <div className="cs">
      <header className="cs-top">
        <Link href={`/?p=${slugOf(p)}`} className="cs-top__back">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to workspace
        </Link>
        <span className="cs-top__count">
          {pad(index + 1)} / {pad(total)}
        </span>
        <a className="ws-btn ws-btn--accent" href={`mailto:${EMAIL}`}>
          Hire me
        </a>
      </header>

      <main className="cs-canvas">
        <div className="cs-inner">
          <p className="ws-frame__label">
            Frame · Case study <span>{pad(index + 1)}</span>
          </p>
          <article className="cs-frame">
            <div className="cs-head">
              <p className="cs-eyebrow">{p.subTitle}</p>
              <h1>{p.title}</h1>
              <p className="cs-lead">{p.description}</p>
            </div>

            {p.compare ? (
              <CompareSlider {...p.compare} />
            ) : (
              <FullPreview src={p.image} fallback={p.cover} alt={`${p.title} design`} />
            )}

            <div className="cs-blocks">
              {blocks.map((b) => (
                <div key={b.title}>
                  <h2>{b.title}</h2>
                  <p>{b.text}</p>
                </div>
              ))}
            </div>

            <div className="cs-meta">
              <div>
                <h2>Tools</h2>
                <ul className="cs-tools">
                  {tools.map((t) => (
                    <li key={t.label}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={techIcon(t.icon)} alt="" width="22" height="22" />
                      {t.label}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>Primary colours</h2>
                <ul className="cs-colors">
                  {p.primaryColors.map((c) => (
                    <li key={c}>
                      <span style={{ background: c }} />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              {p.referenceLink && (
                <div>
                  <h2>Live</h2>
                  <a className="cs-link" href={p.referenceLink} target="_blank" rel="noopener noreferrer">
                    Visit site ↗
                  </a>
                </div>
              )}
            </div>
          </article>

          <nav className="cs-pager" aria-label="More case studies">
            <Link href={`/work/${slugOf(prev)}`} className="cs-pager__item">
              <span>← Previous</span>
              <strong>{prev.title}</strong>
            </Link>
            <Link href={`/work/${slugOf(next)}`} className="cs-pager__item cs-pager__item--next">
              <span>Next →</span>
              <strong>{next.title}</strong>
            </Link>
          </nav>
        </div>
      </main>
    </div>
  )
}
