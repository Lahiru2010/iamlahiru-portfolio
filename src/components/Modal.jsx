'use client'

import { useEffect, useRef, useState } from 'react'
import Tooltip from './Tooltip'

export default function Modal({ selectedPortfolioItem: item, onClose }) {
  const [isOverlayOpen, setIsOverlayOpen] = useState(false)
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [isPopupOpenBefore, setIsPopupOpenBefore] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const timers = useRef([])

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  // Open animation (overlay first, then the popup)
  useEffect(() => {
    later(() => setIsOverlayOpen(true), 100)
    later(() => {
      setIsPopupOpen(true)
      setIsPopupOpenBefore(true)
    }, 200)
    const t = timers.current
    return () => t.forEach(clearTimeout)
  }, [])

  const closeModal = () => {
    setIsPopupOpenBefore(false) // plays slide-down-fade-out
    later(() => setIsPopupOpen(false), 300)
    later(() => setIsClosing(true), 310) // overlay fades out
    later(() => onClose(), 520)
  }

  // Close with the Esc key
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeModal()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!isOverlayOpen) return <div className="iml-modal" />

  return (
    <div className="iml-modal">
      <div
        className={`iml-modal-overlay fx-fade-in ${isClosing ? 'is-closing' : ''}`}
        onClick={(e) => e.target === e.currentTarget && closeModal()}
      >
        <div className="iml-modal-close" onClick={closeModal} role="button" aria-label="Close"></div>
        <div className="iml-image-preloader" style={{ opacity: isImageLoaded ? 0 : 1 }}></div>

        {isPopupOpen && (
          <div
            className={`iml-modal-container ${isImageLoaded ? 'slide-up-fade-in' : ''} ${
              !isPopupOpenBefore ? 'slide-down-fade-out' : ''
            }`}
          >
            <div className="iml-modal-image-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="iml-image"
                src={item.image}
                alt={item.name}
                onLoad={() => setIsImageLoaded(true)}
                onError={() => setIsImageLoaded(true)}
              />
            </div>
            <div className="iml-modal-decription">
              <div className="iml-modal-title">{item.name}</div>
              <div className="iml-modal-description">
                <p>{item.description}</p>
              </div>

              <div className="iml-section">
                <div className="iml-section-title">Primary colours</div>
                <div className="iml-section-content">
                  <div className="iml-item-line colors">
                    {item.primaryColors.map((color) => (
                      <div className="iml-item" key={color} style={{ backgroundColor: color }}></div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="iml-section">
                <div className="iml-section-title">Technologies used</div>
                {item.designTech.length > 0 && (
                  <div>
                    <div className="iml-section-sub-title">For design</div>
                    <div className="iml-section-content">
                      <div className="iml-item-line tech-design">
                        {item.designTech.map((t) => (
                          <Tooltip text={t.label} key={t.label}>
                            <div className={`iml-item ${t.icon}`}></div>
                          </Tooltip>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {item.devTech.length > 0 && (
                  <div>
                    <div className="iml-section-sub-title">For front-end development</div>
                    <div className="iml-section-content">
                      <div className="iml-item-line tech-develop">
                        {item.devTech.map((t) => (
                          <Tooltip text={t.label} key={t.label}>
                            <div className={`iml-item ${t.icon}`}></div>
                          </Tooltip>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="iml-section">
                <div className="iml-section-title">Reference Link</div>
                <div className="iml-section-content">
                  {item.referenceLink ? (
                    <a className="iml-link" href={item.referenceLink} target="_blank" rel="noopener noreferrer">
                      {item.referenceLink}
                    </a>
                  ) : (
                    <span className="iml-link not"> Not available </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
