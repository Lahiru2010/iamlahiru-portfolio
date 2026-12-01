'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Header from './Header'
import Home from './Home'
import About from './About'
import Portfolio from './Portfolio'
import Contact from './Contact'

// This replaces the Vue HomeView + the Vuex store.
// The shared state (window height, mobile flag, active page...) lives here
// and is passed down to the sections as props.
export default function HomeView() {
  const [windowHeight, setWindowHeight] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [isScrollDark, setIsScrollDark] = useState(false)
  const [activePage, setActivePage] = useState(1)

  const refs = {
    home: useRef(null),
    about: useRef(null),
    portfolio: useRef(null),
    contact: useRef(null),
  }

  const pageNumber = { home: 1, about: 2, portfolio: 3, contact: 4 }

  const scrollTo = useCallback((name) => {
    setActivePage(pageNumber[name])
    refs[name].current?.scrollIntoView({ behavior: 'smooth' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const onResize = () => {
      setWindowHeight(window.innerHeight)
      setIsMobile(window.innerWidth < 992)
    }

    const handleScroll = () => {
      const top = (name) => refs[name].current?.getBoundingClientRect().top ?? Infinity
      if (top('home') < 100) {
        setIsScrollDark(false)
        setActivePage(1)
      }
      if (top('about') < 100) {
        setIsScrollDark(true)
        setActivePage(2)
      }
      if (top('portfolio') < 100) setActivePage(3)
      if (top('contact') < 100) setActivePage(4)
    }

    onResize()
    scrollTo('home')
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', handleScroll)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <Header isScrollDark={isScrollDark} activePage={activePage} onNavigate={scrollTo} />
      <div ref={refs.home} id="home">
        <Home windowHeight={windowHeight} isMobile={isMobile} />
      </div>
      <div ref={refs.about} id="about">
        <About windowHeight={windowHeight} />
      </div>
      <div ref={refs.portfolio} id="portfolio">
        <Portfolio />
      </div>
      <div ref={refs.contact} id="contact">
        <Contact windowHeight={windowHeight} isMobile={isMobile} />
      </div>
    </>
  )
}
