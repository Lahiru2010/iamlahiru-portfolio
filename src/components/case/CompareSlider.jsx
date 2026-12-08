'use client'

import { useRef, useState } from 'react'

// Before / after slider. Drag the handle, or use the range input (keyboard friendly).
// Both images must have the same aspect ratio. Tall images scroll inside the frame.
export default function CompareSlider({ before, after, beforeLabel = 'Before', afterLabel = 'After' }) {
  const [pct, setPct] = useState(50)
  const frameRef = useRef(null)
  const dragging = useRef(false)

  const setFromX = (clientX) => {
    const r = frameRef.current.getBoundingClientRect()
    setPct(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }

  const onDown = (e) => {
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    setFromX(e.clientX)
  }
  const onMove = (e) => dragging.current && setFromX(e.clientX)
  const onUp = () => (dragging.current = false)

  return (
    <div className="cs-compare">
      <div className="cs-compare__frame" ref={frameRef}>
        <div className="cs-compare__scroll" data-lenis-prevent tabIndex={0} aria-label="Scroll to see the whole page">
          <div className="cs-compare__stack">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="cs-compare__img" src={after} alt={afterLabel} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="cs-compare__img cs-compare__before"
              src={before}
              alt={beforeLabel}
              style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
            />
          </div>
        </div>

        <div className="cs-compare__line" style={{ left: `${pct}%` }} aria-hidden="true">
          <span
            className="cs-compare__knob"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <svg width="22" height="22" viewBox="0 0 22 22">
              <path d="M8 6l-5 5 5 5M14 6l5 5-5 5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>

        <span className="cs-compare__tag cs-compare__tag--before">{beforeLabel}</span>
        <span className="cs-compare__tag cs-compare__tag--after">{afterLabel}</span>
      </div>

      <label className="cs-compare__range">
        <span>Drag to compare</span>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={Math.round(pct)}
          onChange={(e) => setPct(Number(e.target.value))}
          aria-valuetext={`${Math.round(pct)}% ${beforeLabel}`}
        />
      </label>
    </div>
  )
}
