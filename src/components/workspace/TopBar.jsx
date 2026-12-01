'use client'

import { SECTIONS } from './sections'
import { RESUME_URL } from '@/data/profile'

export default function TopBar({ mode, onModeChange, active, onNavigate }) {
  return (
    <header className="ws-top">
      <div className="ws-top__row">
        <a className="ws-top__brand" href="/" aria-label="iamlahiru — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.png" alt="" width="28" height="28" />
          <span className="ws-top__path">iamlahiru /</span>
          <span className="ws-top__file">portfolio</span>
        </a>

        <div className="ws-toggle" role="group" aria-label="View mode">
          <button type="button" aria-pressed={mode === 'design'} onClick={() => onModeChange('design')}>
            Design
          </button>
          <button type="button" aria-pressed={mode === 'code'} onClick={() => onModeChange('code')}>
            Code
          </button>
        </div>

        <div className="ws-top__actions">
          <a className="ws-top__resume" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            Résumé.pdf
          </a>
          <button type="button" className="ws-btn ws-btn--accent" onClick={() => onNavigate('contact')}>
            Hire me
          </button>
        </div>
      </div>

      {/* Mobile replacement for the left panel */}
      <nav className="ws-tabs" aria-label="Pages">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={active === s.id ? 'is-active' : ''}
            aria-current={active === s.id ? 'page' : undefined}
            onClick={() => onNavigate(s.id)}
          >
            {mode === 'code' ? s.file : s.label}
          </button>
        ))}
      </nav>
    </header>
  )
}
