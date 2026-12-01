'use client'

import { useEffect, useState } from 'react'
import Tooltip from './Tooltip'

export default function SkillItem({ skill, index }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), index * 150)
    return () => clearTimeout(t)
  }, [index])

  if (!isVisible) return null
  return (
    <Tooltip text={skill.tooltip}>
      <div className={`skill-icon fx-fade-in ${skill.class}`} tabIndex={0} />
    </Tooltip>
  )
}
