'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import SkillPercentageItem from './SkillPercentageItem'
import SkillItem from './SkillItem'
import { skillsPercentage, toolSkills, RESUME_URL } from '@/data/about'

export default function About({ windowHeight }) {
  const [isSkillPercentageVisible, setIsSkillPercentageVisible] = useState(true)
  const [isSkillIconsVisible, setIsSkillIconsVisible] = useState(true)
  const skillPercentageRef = useRef(null)
  const iconSkillRef = useRef(null)
  const windowHeightRef = useRef(windowHeight)
  windowHeightRef.current = windowHeight

  // Re-play the skill animations each time those blocks scroll into view (same as the Vue version)
  useEffect(() => {
    const handleScroll = () => {
      const h = windowHeightRef.current
      const pTop = skillPercentageRef.current?.getBoundingClientRect().top
      const iTop = iconSkillRef.current?.getBoundingClientRect().top
      if (pTop !== undefined) setIsSkillPercentageVisible(pTop < h && pTop > 100)
      if (iTop !== undefined) setIsSkillIconsVisible(iTop < h && iTop > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="about">
      <motion.div
        className="about-page"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="about-container">
          <div className="about-section">
            <div className="about-details-container">
              <div className="iml-section">
                <div className="iml-section-inner">
                  <div className="iml-section-left">
                    <div className="iml-sub-title">Want to know a little about me?</div>
                    <div className="para-content">
                      <p>
                        From a young age, I&apos;ve been captivated by the world of creative arts,
                        drawn to the colors, forms, and designs that spark imagination and bring
                        ideas to life. This early passion naturally evolved into a love for UI/UX
                        design—a field where creativity and functionality meet. I always dreamed of
                        a career where I could blend my artistic instincts with my technical skills,
                        designing interfaces that are both beautiful and seamlessly functional.
                      </p>
                      <p>
                        Since entering the IT field in 2014, I’ve dedicated over nine years to
                        refining my skills in front-end development and UI/UX design. With a
                        deep-rooted passion for both design and coding, I find joy in creating
                        seamless, impactful digital experiences that feel intuitive and engaging.
                        This blend of creativity and technical expertise has become my signature,
                        guiding me as I continue to craft user-centered solutions that reflect my
                        vision and dedication.
                      </p>
                    </div>
                    <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn-resume">
                      My Resume
                    </a>
                  </div>
                  <div className="iml-section-right">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/my-self.png" alt="Lahiru Chathuranga" />
                    <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn-resume">
                      My Resume
                    </a>
                  </div>
                </div>
              </div>

              <div className="iml-section skill-percentage-section" ref={skillPercentageRef}>
                {isSkillPercentageVisible && (
                  <div className="iml-section-left">
                    <div className="iml-sub-title">My expertise</div>
                    <div className="skill-percentage-container">
                      <div>
                        {skillsPercentage.map((skill, index) => (
                          <SkillPercentageItem key={skill.language} skill={skill} index={index} />
                        ))}
                      </div>
                      <div className="clearfix"></div>
                    </div>
                  </div>
                )}
              </div>

              <div className="iml-section skill-icon-section" ref={iconSkillRef}>
                {isSkillIconsVisible && (
                  <div className="iml-section-left">
                    <div className="iml-sub-title">Tools behind my pixel magic.</div>
                    <div className="para-content">
                      <div className="skill-icons-container">
                        <div className="skill-icon-row">
                          {toolSkills.map((skill, index) => (
                            <SkillItem key={skill.class} skill={skill} index={index} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="journey-container">
            <div className="iml-sub-title">A journey defined by growth.</div>
            <div className="jurney-set">
              <div className="journey-set-row first">
                <div className="journey-item up width-45">
                  <div className="journey-item-content">
                    <div className="item-right">
                      <div className="item-icon baby"></div>
                      <div className="item-details">
                        <div className="item-main-title">Hello World</div>
                        <div className="item-sub-title">Earth smells good!</div>
                      </div>
                    </div>
                    <div className="item-left">
                      <div className="item-year">1989</div>
                    </div>
                  </div>
                  <div className="journey-item-line"></div>
                </div>
  
                <div className="journey-item down">
                  <div className="journey-item-line"></div>
                  <div className="journey-item-content">
                    <div className="item-left content-order-0">
                      <div className="item-year">2008</div>
                    </div>
                    <div className="item-right content-order-1">
                      <div className="item-icon school"></div>
                      <div className="item-details">
                        <div className="item-main-title">Left School</div>
                        <div className="item-sub-title">Nalanda College</div>
                      </div>
                    </div>
                  </div>
                </div>
  
                <div className="journey-item up width-14">
                  <div className="journey-item-content">
                    <div className="item-right">
                      <div className="item-icon graduate"></div>
                      <div className="item-details">
                        <div className="item-main-title">Graduated</div>
                        <div className="item-sub-title">
                          Sri Lanka Institute of Information Technology
                        </div>
                      </div>
                    </div>
                    <div className="item-left">
                      <div className="item-year">2013</div>
                    </div>
                  </div>
                  <div className="journey-item-line"></div>
                </div>
  
                <div className="journey-item down">
                  <div className="journey-item-line"></div>
                  <div className="journey-item-content">
                    <div className="item-left content-order-0">
                      <div className="item-year">2013</div>
                    </div>
                    <div className="item-right content-order-1">
                      <div className="item-icon employee"></div>
                      <div className="item-details">
                        <div className="item-main-title">UI/UX Engineer</div>
                        <div className="item-sub-title">BPO Connect</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="journey-set-row">
                <div className="journey-item up item-order-4 width-30">
                  <div className="journey-item-content">
                    <div className="item-right">
                      <div className="item-icon employee"></div>
                      <div className="item-details">
                        <div className="item-main-title">Software Engineer</div>
                        <div className="item-sub-title">MillenniumIT</div>
                      </div>
                    </div>
                    <div className="item-left">
                      <div className="item-year">2014</div>
                    </div>
                  </div>
                  <div className="journey-item-line"></div>
                </div>
  
                <div className="journey-item down item-order-3 width-36">
                  <div className="journey-item-line"></div>
                  <div className="journey-item-content">
                    <div className="item-left content-order-0">
                      <div className="item-year">2017</div>
                    </div>
                    <div className="item-right content-order-1">
                      <div className="item-icon employee"></div>
                      <div className="item-details">
                        <div className="item-main-title">Senior UI/UX Engineer</div>
                        <div className="item-sub-title">findmyfare</div>
                      </div>
                    </div>
                  </div>
                </div>
  
                <div className="journey-item up item-order-2 width-15">
                  <div className="journey-item-content">
                    <div className="item-right">
                      <div className="item-icon employee"></div>
                      <div className="item-details">
                        <div className="item-main-title">Senior UI/UX Engineer</div>
                        <div className="item-sub-title">Creative Software</div>
                      </div>
                    </div>
                    <div className="item-left">
                      <div className="item-year">2018</div>
                    </div>
                  </div>
                  <div className="journey-item-line"></div>
                </div>
  
                <div className="journey-item down item-order-1">
                  <div className="journey-item-line last"></div>
                  <div className="journey-item-content">
                    <div className="item-left content-order-0">
                      <div className="item-year">2021</div>
                    </div>
                    <div className="item-right content-order-1">
                      <div className="item-icon employee"></div>
                      <div className="item-details">
                        <div className="item-main-title">Associate Lead UI/UX Engineer</div>
                        <div className="item-sub-title">Creative Software</div>
                        <div className="item-sub-label">Current Position</div>
                      </div>
                    </div>
                  </div>
                </div>
  
                <div className="journey-item down item-order-0 width-80p">
                  <div className="journey-item-line last-item"></div>
                  <div className="journey-item-content">
                    <div className="item-left"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
