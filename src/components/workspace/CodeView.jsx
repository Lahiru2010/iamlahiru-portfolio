'use client'

import { SECTIONS } from './sections'
import { codeFor, highlight } from './code'

export default function CodeView({ active, onOpen }) {
  const lines = codeFor(active)
  return (
    <div className="ws-code">
      <div className="ws-code__tabs" role="tablist" aria-label="Open files">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={active === s.id}
            className={active === s.id ? 'is-active' : ''}
            onClick={() => onOpen(s.id)}
          >
            {s.file}
          </button>
        ))}
      </div>
      <pre className="ws-code__body" tabIndex={0} aria-label={`${SECTIONS.find((s) => s.id === active)?.file} source`}>
        {lines.map((line, i) => (
          <div className="ws-code__line" key={i}>
            <span className="ws-code__n" aria-hidden="true">{i + 1}</span>
            <code>
              {highlight(line).map((tok, j) => (
                <span key={j} className={`tk-${tok.c}`}>
                  {tok.t}
                </span>
              ))}
              {line === '' ? ' ' : null}
            </code>
          </div>
        ))}
        <div className="ws-code__line">
          <span className="ws-code__n" aria-hidden="true">{lines.length + 1}</span>
          <code><span className="ws-code__caret" aria-hidden="true" /></code>
        </div>
      </pre>
      <p className="ws-code__hint">Switch back to <strong>Design</strong> to see this rendered.</p>
    </div>
  )
}
