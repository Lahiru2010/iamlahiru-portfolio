'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Modal from './Modal'
import { portfolioSet } from '@/data/portfolio'

export default function Portfolio() {
  const [selected, setSelected] = useState(null)
  const [modalKey, setModalKey] = useState(0)

  const openModal = (index) => {
    setModalKey((k) => k + 1)
    setSelected(portfolioSet[index])
  }

  return (
    <div className="portfolio" style={{ position: 'relative' }}>
      <motion.div
        className="portfolio-page"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0 }}
      >
        <div className="portfolio-container">
          <div className="title-container">
            <div className="iml-sub-title">Take a look at some of my work.</div>
            <div className="iml-desc">My work spans research, design, and development.</div>
          </div>
          <div className="items-container">
            <div className="items-set">
              {portfolioSet.map((item, index) => (
                <div className="item" key={item.name}>
                  <div className="item-box-wrapper">
                    <div
                      className="item-box"
                      role="button"
                      tabIndex={0}
                      aria-label={`Open ${item.title}`}
                      onClick={() => openModal(index)}
                      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openModal(index)}
                      style={{ backgroundImage: `url(${item.cover})` }}
                    ></div>
                    <div className="main-title">{item.title}</div>
                    <div className="sub-title">{item.subTitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {selected && (
        <Modal key={modalKey} selectedPortfolioItem={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}
