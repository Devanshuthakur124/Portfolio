import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personalInfo } from '../data/personalInfo'

export default function BootScreen({ onComplete }) {
  const [percent, setPercent] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    let val = 0
    const step = setInterval(() => {
      val += 8
      if (val >= 100) {
        setPercent(100)
        clearInterval(step)
        setTimeout(() => {
          setVisible(false)
          setTimeout(() => onComplete?.(), 300)
        }, 180)
      } else {
        setPercent(val)
      }
    }, 45)

    return () => clearInterval(step)
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="boot"
          id="boot"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
        >
          <div className="boot-ui">
            <div className="boot-line">
              <span className="px-font">{personalInfo.initials}</span>
              <span>/ portfolio {personalInfo.version}</span>
            </div>

            <div className="boot-count">
              <span>{String(percent).padStart(2, '0')}</span>
              <small>%</small>
            </div>

            <div className="boot-bar">
              <i style={{ width: `${percent}%` }} />
            </div>

            <div className="boot-line dim">
              <span>sys://loading ai_ml_&_fullstack_workspace...</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
