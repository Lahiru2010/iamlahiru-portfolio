'use client'

import { SECTIONS } from './sections'
import { portfolioSet } from '@/data/portfolio'

const LAYERS = {
  home: [
    { icon: '#', name: 'Hero', depth: 0 },
    { icon: 'T', name: 'Headline', depth: 1 },
    { icon: '▢', name: 'Portrait', depth: 1 },
    { icon: '◯', name: 'Comment', depth: 1 },
  ],
  about: [
    { icon: '#', name: 'About', depth: 0 },
    { icon: 'T', name: 'Bio', depth: 1 },
    { icon: '▤', name: 'Skills', depth: 1 },
    { icon: '▤', name: 'Journey', depth: 1 },
  ],
  contact: [
    { icon: '#', name: 'Contact', depth: 0 },
    { icon: '▭', name: 'Form', depth: 1 },
    { icon: '↗', name: 'Links', depth: 1 },
  ],
}

export default function LeftPanel({ mode, active, selected, onNavigate, onSelectProject }) {
  if (mode === 'code') {
    return (
      <aside className="ws-left" aria-label="Explorer">
        <p className="ws-left__title">Explorer</p>
        <p className="ws-file ws-file--dir">▾ src</p>
        <p className="ws-file ws-file--dir" style={{ paddingLeft: 30 }}>▾ components</p>
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`ws-file ${active === s.id ? 'is-active' : ''}`}
            style={{ paddingLeft: 46 }}
            onClick={() => onNavigate(s.id)}
          >
            {s.file}
          </button>
        ))}
        <p className="ws-file ws-file--dim" style={{ paddingLeft: 30 }}>▸ data</p>
        <p className="ws-file ws-file--dim" style={{ paddingLeft: 30 }}>globals.scss</p>
      </aside>
    )
  }

  return (
    <aside className="ws-left" aria-label="Pages and layers">
      <p className="ws-left__title">Pages</p>
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          type="button"
          className={`ws-page ${active === s.id ? 'is-active' : ''}`}
          aria-current={active === s.id ? 'page' : undefined}
          onClick={() => onNavigate(s.id)}
        >
          {s.label}
        </button>
      ))}

      <p className="ws-left__title ws-left__title--gap">Layers</p>
      {active === 'work' ? (
        <>
          <p className="ws-layer"><span>#</span>Case studies</p>
          {portfolioSet.map((p, i) => (
            <button
              key={p.name}
              type="button"
              className={`ws-layer ws-layer--child ${selected === i ? 'is-active' : ''}`}
              onClick={() => onSelectProject(i)}
            >
              <span>▢</span>
              {p.title}
            </button>
          ))}
        </>
      ) : (
        LAYERS[active].map((l) => (
          <p key={l.name} className={`ws-layer ${l.depth ? 'ws-layer--child' : ''}`}>
            <span>{l.icon}</span>
            {l.name}
          </p>
        ))
      )}
    </aside>
  )
}
