'use client'

import { useState } from 'react'

const NAV_ITEMS = [
  { page: 1, label: 'Home', target: 'home' },
  { page: 2, label: 'About', target: 'about' },
  { page: 3, label: 'Portfolio', target: 'portfolio' },
  { page: 4, label: 'Contact', target: 'contact' },
]

export default function Header({ isScrollDark, activePage, onNavigate }) {
  // Bootstrap's collapse JS is replaced with a simple React state toggle.
  const [isOpen, setIsOpen] = useState(false)

  const go = (e, target) => {
    e.preventDefault()
    setIsOpen(false)
    onNavigate(target)
  }

  return (
    <div className="header">
      <nav
        className={`navbar navbar-expand-lg navbar-light bg-light fixed-top ${
          isScrollDark ? 'navbar-scrolled' : ''
        }`}
      >
        <div className="container-fluid">
          <a className="navbar-brand" href="/">
            <div className="logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo.png" alt="iamlahiru logo" />
            </div>
          </a>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="navbarSupportedContent"
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
            onClick={() => setIsOpen((v) => !v)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              {NAV_ITEMS.map((item) => (
                <li className="nav-item" key={item.page}>
                  <a
                    href={`#${item.target}`}
                    className={`nav-link ${activePage === item.page ? 'active' : ''}`}
                    aria-current={activePage === item.page ? 'page' : undefined}
                    onClick={(e) => go(e, item.target)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </div>
  )
}
