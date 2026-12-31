import { motion, useReducedMotion } from 'motion/react'

const ease = [0.16, 1, 0.3, 1] as const

export function HeroLine() {
  const reduce = useReducedMotion()
  return (
    <svg className="hero-canvas" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <motion.path
          d="M-40 640 C 220 640, 300 300, 560 300 S 900 520, 1240 210"
          fill="none"
          stroke="#E4693B" strokeOpacity=".38"
          strokeWidth="1"
          initial={reduce ? undefined : { pathLength: 0 }}
          animate={reduce ? undefined : { pathLength: 1 }}
          transition={{ duration: 2.6, ease, delay: 0.3 }}
        />
        <motion.circle
          r="3"
          fill="#E4693B"
          initial={reduce ? undefined : { opacity: 0 }}
          animate={reduce ? undefined : { opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.6, ease, delay: 0.3, times: [0, 0.2, 0.8, 1] }}
        >
          {!reduce && (
            <animateMotion
              dur="2.6s"
              begin="0.3s"
              fill="freeze"
              path="M-40 640 C 220 640, 300 300, 560 300 S 900 520, 1240 210"
            />
          )}
        </motion.circle>
      </svg>
  )
}
