'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import CountUp from './CountUp'
import Typewriter from './Typewriter'

const TITLE_PART_1 = 'Hi. I am '
const TITLE_PART_2 = ' Lahiru'
const SKILLS = [
  'JavaScript',
  'HTML5',
  'CSS',
  'SCSS',
  'Vue.js',
  'Angular',
  'React',
  'Bootstrap',
  'Tailwind',
  'Photoshop',
  'Illustrator',
]

const percent = (n) => n.toFixed(0) + '%'

export default function Home({ windowHeight, isMobile }) {
  const [isPageFullyLoaded, setIsPageFullyLoaded] = useState(false)
  const [part1Count, setPart1Count] = useState(0)
  const [part2Count, setPart2Count] = useState(0)
  const [isShowSubTitle, setIsShowSubTitle] = useState(false)
  const [isShowRemainingContentBefore, setIsShowRemainingContentBefore] = useState(false)
  const [isShowRemainingContent, setIsShowRemainingContent] = useState(false)
  const [isVisibleBrainContainer, setIsVisibleBrainContainer] = useState(true)

  const brainSectionRef = useRef(null)
  const windowHeightRef = useRef(windowHeight)
  windowHeightRef.current = windowHeight

  // Wait for the whole page (images etc.) to load, like window.onload in the Vue version
  useEffect(() => {
    if (document.readyState === 'complete') {
      setIsPageFullyLoaded(true)
      return
    }
    const onLoad = () => setIsPageFullyLoaded(true)
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  // Intro animation timeline (letter by letter title, then subtitle, then the brain section)
  useEffect(() => {
    const timers = []
    for (let i = 0; i < TITLE_PART_1.length; i++) {
      timers.push(setTimeout(() => setPart1Count(i + 1), 200 * i))
    }
    for (let i = 0; i < TITLE_PART_2.length; i++) {
      timers.push(setTimeout(() => setPart2Count(i + 1), 1700 + 100 * i))
    }
    timers.push(setTimeout(() => setIsShowSubTitle(true), 3000))
    timers.push(setTimeout(() => setIsShowRemainingContentBefore(true), 5000))
    timers.push(setTimeout(() => setIsShowRemainingContent(true), 5500))
    return () => timers.forEach(clearTimeout)
  }, [])

  // Hide the brain block on mobile when it's scrolled out of view
  useEffect(() => {
    const handleScroll = () => {
      if (!brainSectionRef.current) return
      const top = brainSectionRef.current.getBoundingClientRect().top
      setIsVisibleBrainContainer(top < windowHeightRef.current && top > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const small = isShowRemainingContentBefore ? 'small' : ''

  return (
    <div className="home" style={!isMobile && windowHeight ? { height: windowHeight + 'px' } : undefined}>
      <div className={`home-container ${isShowRemainingContent ? 'expand' : ''}`}>
        {isPageFullyLoaded && (
          <div className={`main-title-box fx-fade-in ${small}`}>
            <div>
              <div className={`main-title ${small}`}>
                <div className="text">
                  <span>
                    {TITLE_PART_1.slice(0, part1Count)
                      .split('')
                      .map((ch, i) => (
                        <span key={i} className="fx-fade-in">
                          {ch}
                        </span>
                      ))}
                  </span>
                </div>
                <div className="highlight">
                  <span>
                    {TITLE_PART_2.slice(0, part2Count)
                      .split('')
                      .map((ch, i) => (
                        <span key={i} className="fx-fade-in">
                          {ch}
                        </span>
                      ))}
                  </span>
                </div>
              </div>
              <div>
                {isShowSubTitle && (
                  <div className={`sub-title fx-slide-fade-in ${small}`}>
                    I craft seamless experiences through creativity and code.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div ref={brainSectionRef}>
          {isShowRemainingContent && (
            <>
              <div className={`brain-container ${!isVisibleBrainContainer ? 'hide-brain-container' : ''}`}>
                <motion.div
                  className="desc-item left"
                  initial={{ opacity: 0, x: -100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.5 }}
                >
                  <div className="desc-title">&lt;developer&gt;</div>
                  <div className="desc-subtitle">
                    Front end developer who writes clean,
                    <br />
                    elegant and efficient code.
                  </div>
                  <div className="desc-percentage">
                    <CountUp from={0} to={55} duration={3} delay={300} format={percent} />
                  </div>
                </motion.div>

                <div className="brain-image">
                  <motion.img
                    className="brain-img"
                    src="/images/brain.png"
                    alt="Brain"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  />
                </div>

                <motion.div
                  className="desc-item right"
                  initial={{ opacity: 0, x: 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.5 }}
                >
                  <div className="desc-title">designer</div>
                  <div className="desc-subtitle">
                    Product designer specialising in <br />
                    UI design and design systems.
                  </div>
                  <div className="desc-percentage">
                    <CountUp from={0} to={45} duration={3} delay={300} format={percent} />
                  </div>
                </motion.div>
              </div>

              <motion.div
                className="skills"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 1.2 }}
              >
                <span>I love </span>
                <span className="skill-type">
                  <div className="skill-set">
                    <div className="skill">
                      <Typewriter strings={SKILLS} loop />
                    </div>
                  </div>
                </span>
              </motion.div>

              <motion.div
                className="social-icons"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 1.5 }}
              >
                <a className="social-icon in" href="https://www.linkedin.com/in/lahirucb/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"></a>
                <a className="social-icon fb" href="https://www.facebook.com/LahiruCB/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"></a>
                <a className="social-icon email" href="mailto:lahiru.cntr@gmail.com" aria-label="Email"></a>
                <a className="social-icon dribble" href="https://dribbble.com/Lahiru191" target="_blank" rel="noopener noreferrer" aria-label="Dribbble"></a>
                <a className="social-icon be" href="https://www.behance.net/LahiruChathuranga" target="_blank" rel="noopener noreferrer" aria-label="Behance"></a>
              </motion.div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
