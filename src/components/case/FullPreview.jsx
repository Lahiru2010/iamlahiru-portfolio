'use client'

import { useState } from 'react'

// Shown when a project has no before/after pair: the full design in a scrolling frame.
export default function FullPreview({ src, fallback, alt }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="cs-compare">
      <div className="cs-compare__frame">
        <div className="cs-compare__scroll" data-lenis-prevent tabIndex={0} aria-label="Scroll to see the whole design">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="cs-compare__img"
            src={failed || !src ? fallback : src}
            alt={alt}
            onError={() => setFailed(true)}
          />
        </div>
      </div>
    </div>
  )
}
