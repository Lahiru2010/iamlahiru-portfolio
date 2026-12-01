'use client'

import { cloneElement, useState } from 'react'
import { createPortal } from 'react-dom'

// Replaces floating-vue's v-tooltip. Wrap a single element:
// <Tooltip text="Vue.js"><div className="skill-icon vue" /></Tooltip>
export default function Tooltip({ text, children }) {
  const [pos, setPos] = useState(null)

  const show = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setPos({ left: r.left + r.width / 2, top: r.top })
  }
  const hide = () => setPos(null)

  const child = cloneElement(children, {
    onMouseEnter: show,
    onMouseLeave: hide,
    onFocus: show,
    onBlur: hide,
    'aria-label': text,
  })

  return (
    <>
      {child}
      {pos &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="iml-tooltip" style={{ left: pos.left, top: pos.top }} role="tooltip">
            <div className="iml-tooltip-inner">{text}</div>
          </div>,
          document.body,
        )}
    </>
  )
}
