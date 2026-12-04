'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import TopBar from './TopBar'
import LeftPanel from './LeftPanel'
import Canvas from './Canvas'
import CodeView from './CodeView'
import Inspector from './Inspector'
import { portfolioSet, slugOf } from '@/data/portfolio'


export default function Workspace() {
  const [mode, setMode] = useState('design') // 'design' | 'code'
  const [active, setActive] = useState('home') // section in view
  const [selected, setSelected] = useState(null) // index of selected project, or null = you
  const [isMobile, setIsMobile] = useState(false)
  const scrollingTo = useRef(null)

  // Mobile layout (< 992px): side panels hidden, inspector becomes a bottom sheet
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 991.98px)')
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // Esc clears the selection
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setSelected(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const goTo = useCallback(
    (id) => {
      setActive(id)
      if (mode !== 'design') return
      const el = document.getElementById(`frame-${id}`)
      if (!el) return
      scrollingTo.current = id
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setTimeout(() => (scrollingTo.current = null), 800)
    },
    [mode],
  )

  const selectProject = useCallback((index) => {
    setSelected(index)
    if (index !== null) {
      document.getElementById(`project-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [])

  // Coming back from a case study (/?p=<slug>): open the Case studies section with that project selected
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('p')
    const i = portfolioSet.findIndex((p) => slugOf(p) === slug)
    if (i === -1) return
    setActive('work')
    setSelected(i)
    requestAnimationFrame(() =>
      document.getElementById(`project-${i}`)?.scrollIntoView({ behavior: 'instant', block: 'center' }),
    )
    window.history.replaceState(null, '', '/')
  }, [])

  const onSectionInView = useCallback((id) => {
    if (!scrollingTo.current) setActive(id)
  }, [])

  const project = selected !== null ? portfolioSet[selected] : null

  return (
    <div className={`ws ws--${mode}`}>
      <TopBar mode={mode} onModeChange={setMode} active={active} onNavigate={goTo} />

      <div className="ws-body">
        <LeftPanel
          mode={mode}
          active={active}
          selected={selected}
          onNavigate={goTo}
          onSelectProject={(i) => {
            goTo('work')
            selectProject(i)
          }}
        />

        <main className="ws-main" aria-live="polite">
          {mode === 'design' ? (
            <Canvas
              selected={selected}
              onSelectProject={selectProject}
              onSectionInView={onSectionInView}
              onNavigate={goTo}
            />
          ) : (
            <CodeView active={active} onOpen={setActive} />
          )}
        </main>

        {!isMobile && (
          <aside className="ws-inspector" aria-label="Inspector">
            <Inspector project={project} onClear={() => setSelected(null)} />
          </aside>
        )}
      </div>

      {isMobile && project && (
        <div className="ws-sheet-backdrop" onClick={() => setSelected(null)}>
          <div
            className="ws-sheet"
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ws-sheet__grip" aria-hidden="true" />
            <Inspector project={project} onClear={() => setSelected(null)} />
          </div>
        </div>
      )}

    </div>
  )
}
