import Link from 'next/link'
import CompareSlider from './CompareSlider'
import FullPreview from './FullPreview'
import { portfolioSet } from '@/data/portfolio'
import { EMAIL, socials } from '@/data/site'

const ICON_FILE = { jq: 'jquery' }
const techIcon = (icon) => `/images/techs/portfolio/${ICON_FILE[icon] || icon}.png`
const pad = (n) => String(n).padStart(2, '0')

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CaseHeader() {
  return (
    <header className="g-header">
      <nav className="glass g-nav cs-nav" aria-label="Main">
        <Link href="/" className="g-logo" aria-label="Lahiru Chathuranga, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="g-logo-img" src="/images/logo.png" alt="" width={160} height={182} />
        </Link>
        <Link href="/#work" className="cs-nav__back">
          ← All work
        </Link>
        <a href={`mailto:${EMAIL}`} className="btn btn--light btn--sm">
          Contact
        </a>
      </nav>
    </header>
  )
}

function Tool({ t }) {
  return (
    <li>
      {t.icon && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={techIcon(t.icon)} alt="" width="18" height="18" />
      )}
      {t.label}
    </li>
  )
}

export default function CaseStudy({ index }) {
  const p = portfolioSet[index]
  const total = portfolioSet.length
  const prev = portfolioSet[(index - 1 + total) % total]
  const next = portfolioSet[(index + 1) % total]
  const cs = p.caseStudy || {}
  const tools = [...(p.designTech || []), ...(p.devTech || [])]
  const live = p.live || p.referenceLink
  const accent = p.accent || '#8B5CF6'

  const blocks = [
    cs.problem && { title: 'The problem', text: cs.problem },
    (cs.role || p.role) && { title: 'What I did', text: cs.role || p.role },
    cs.outcome && { title: 'Outcome', text: cs.outcome },
  ].filter(Boolean)
  const hasStory = Boolean(cs.process || cs.features)

  return (
    <div className="glow-site cs-page" style={{ '--cs-accent': accent }}>
      <div className="cs-bg" aria-hidden="true" />
      <CaseHeader />

      <main>
        {/* ---------- hero ---------- */}
        <section className="cs-hero">
          <p className="kicker kicker--left">
            Case study {pad(index + 1)} · {p.category}
          </p>
          <h1 className="cs-title">{p.title}</h1>
          <p className="cs-lead">{p.summary || p.subTitle}</p>

          <dl className="cs-facts">
            <div>
              <dt>Role</dt>
              <dd>{p.role || 'UI/UX design & front-end'}</dd>
            </div>
            {p.year && (
              <div>
                <dt>Year</dt>
                <dd>{p.year}</dd>
              </div>
            )}
            <div>
              <dt>Type</dt>
              <dd>{p.category}</dd>
            </div>
          </dl>

          <div className="cs-cta">
            {live && (
              <a href={live} target="_blank" rel="noopener noreferrer" className="btn btn--grad">
                Visit live site&nbsp;<ExternalIcon />
              </a>
            )}
            {p.prototype && (
              <a href={p.prototype} target="_blank" rel="noopener noreferrer" className="btn btn--grad">
                Open prototype&nbsp;<ExternalIcon />
              </a>
            )}
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`About ${p.title}`)}`} className="btn glass">
              Ask me about it
            </a>
          </div>
        </section>

        {/* ---------- main visual ---------- */}
        <section className="cs-visual">
          {p.compare ? (
            <CompareSlider {...p.compare} />
          ) : (
            <FullPreview src={p.image || p.cover} fallback={p.cover} alt={`${p.title} — ${p.subTitle}`} />
          )}
        </section>

        {/* ---------- overview ---------- */}
        <section className="cs-section">
          <div className="cs-overview">
            <div className="cs-overview__text">
              <h2 className="cs-h2">Overview</h2>
              <p className="cs-body">{p.description}</p>
            </div>
            <aside className="glass cs-side">
              {tools.length > 0 && (
                <div>
                  <h3>Tools</h3>
                  <ul className="cs-tools">
                    {tools.map((t) => <Tool key={t.label} t={t} />)}
                  </ul>
                </div>
              )}
              {p.primaryColors?.length > 0 && (
                <div>
                  <h3>Colours</h3>
                  <ul className="cs-colors">
                    {p.primaryColors.map((c) => (
                      <li key={c}>
                        <span style={{ background: c }} />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>

          <div className="cs-blocks">
            {blocks.map((b) => (
              <div key={b.title} className="glass cs-block">
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- goals ---------- */}
        {cs.goals && (
          <section className="cs-section">
            <h2 className="cs-h2">Goals</h2>
            <ul className="cs-goals">
              {cs.goals.map((g, i) => (
                <li key={g} className="glass">
                  <span className="cs-num">{pad(i + 1)}</span>
                  {g}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ---------- process ---------- */}
        {cs.process && (
          <section className="cs-section">
            <h2 className="cs-h2">How I approached it</h2>
            <ol className="cs-process">
              {cs.process.map((s, i) => (
                <li key={s.title}>
                  <span className="cs-process__dot">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* ---------- features ---------- */}
        {cs.features && (
          <section className="cs-section">
            <h2 className="cs-h2">Key design decisions</h2>
            <div className="cs-features">
              {cs.features.map((f, i) => (
                <article key={f.title} className={`cs-feature${i % 2 ? ' cs-feature--flip' : ''}`}>
                  <div className={`glass cs-feature__media${f.phone ? ' cs-feature__media--phone' : ''}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={f.image} alt={f.title} loading="lazy" />
                  </div>
                  <div className="cs-feature__text">
                    <span className="cs-num">{pad(i + 1)}</span>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ---------- live prototype ---------- */}
        {p.prototype && (
          <section className="cs-section">
            <div className="cs-proto">
              <div className="cs-proto__text">
                <h2 className="cs-h2">Try the prototype</h2>
                <p className="cs-body">
                  Every input works — sign in, then try the NIC-based date-of-birth autofill, the searchable dropdowns and the range sliders.
                  Sample data only.
                </p>
                <a href={p.prototype} target="_blank" rel="noopener noreferrer" className="btn glass btn--md">
                  Open full screen&nbsp;<ExternalIcon />
                </a>
              </div>
              <div className="cs-phone">
                <iframe src={p.prototype} title={`${p.title} interactive prototype`} loading="lazy" />
              </div>
            </div>
          </section>
        )}

        {!hasStory && live && (
          <section className="cs-section cs-section--tight">
            <p className="cs-note">
              Want the full story behind this project? <a href={`mailto:${EMAIL}`}>Email me</a> — happy to walk you through it.
            </p>
          </section>
        )}

        {/* ---------- prev / next ---------- */}
        <nav className="cs-section cs-pager" aria-label="More case studies">
          <Link href={`/work/${prev.slug}`} className="glass card cs-pager__item">
            <span>← Previous</span>
            <strong>{prev.title}</strong>
          </Link>
          <Link href={`/work/${next.slug}`} className="glass card cs-pager__item cs-pager__item--next">
            <span>Next →</span>
            <strong>{next.title}</strong>
          </Link>
        </nav>

        <section className="cs-section cs-section--tight">
          <div className="glass cs-end">
            <h2 className="h2g">Have a product like this in mind?</h2>
            <div className="btn-row">
              <a href={`mailto:${EMAIL}`} className="btn btn--light btn--lg">{EMAIL}</a>
              <Link href="/#work" className="btn glass btn--lg">See more work</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="g-footer">
        <span>© {new Date().getFullYear()} Lahiru Chathuranga</span>
        <span className="footer-links">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          ))}
        </span>
      </footer>
    </div>
  )
}
