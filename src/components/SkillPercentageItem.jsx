'use client'

import { useEffect, useState } from 'react'

export default function SkillPercentageItem({ skill, index }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), index * 150)
    return () => clearTimeout(t)
  }, [index])

  if (!isVisible) return null
  return (
    <div className="skill-percentage-item fx-fade-in">
      <div className="p-label">{skill.language}</div>
      <div className="p-percentage">
        <div className="p-p-background">
          <div className="p-p-fill" style={{ width: skill.percentage + '%' }}></div>
        </div>
      </div>
    </div>
  )
}
