'use client'

import { useEffect, useRef, useState } from 'react'

export default function Lightbox({ project, onClose }) {
  const [state, setState] = useState('loading') // loading | ready | error
  const closeRef = useRef(null)
  const isPrototype = Boolean(project.prototype)

  useEffect(() => {
    closeRef.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => (document.body.style.overflow = prev)
  }, [])

  return (
    <div className="ws-lightbox" role="dialog" aria-modal="true" aria-label={`${project.title} preview`} onClick={onClose}>
      <div className="ws-lightbox__bar" onClick={(e) => e.stopPropagation()}>
        <span>{project.name}</span>
        <span className="ws-lightbox__actions">
          {isPrototype && (
            <a className="ws-lightbox__link" href={project.prototype} target="_blank" rel="noopener noreferrer">
              New tab ↗
            </a>
          )}
          <button ref={closeRef} type="button" className="ws-icon-btn" onClick={onClose} aria-label="Close preview">
            <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </span>
      </div>
      <div
        className={`ws-lightbox__scroll ${isPrototype ? 'ws-lightbox__scroll--proto' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        {state === 'loading' && <div className="ws-spinner" aria-label="Loading" />}
        {state === 'error' && <p className="ws-lightbox__error">Preview image isn&apos;t available right now.</p>}
        {isPrototype ? (
          <iframe
            className="ws-lightbox__phone"
            src={project.prototype}
            title={`${project.title} live prototype`}
            onLoad={() => setState('ready')}
            style={{ visibility: state === 'ready' ? 'visible' : 'hidden' }}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={project.name}
            onLoad={() => setState('ready')}
            onError={() => setState('error')}
            style={{ display: state === 'ready' ? 'block' : 'none' }}
          />
        )}
      </div>
    </div>
  )
}
