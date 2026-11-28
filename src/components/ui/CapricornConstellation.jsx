import { memo } from 'react'
import { motion } from 'framer-motion'

const stars = [
  [45, 120],
  [75, 105],
  [130, 108],
  [190, 80],
  [175, 120],
  [150, 160],
  [125, 190],
  [95, 170],
]

const CONSTELLATION_PATH =
  'M45 120 L75 105 L130 108 L190 80 L175 120 L150 160 L125 190 L95 170 L75 105'

const CapricornConstellation = memo(function CapricornConstellation({
  active = false,
  completed = false,
}) {
  return (
    <svg
      viewBox="0 0 240 240"
      className="
        pointer-events-none
        absolute
        left-1/2
        top-1/2
        -z-10
        h-[230px]
        w-[230px]
        -translate-x-1/2
        -translate-y-1/2
        text-yellow-300
      "
      style={{
        animation: 'constellation-pulse 8s ease-in-out infinite',
      }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Self-drawing constellation lines */}
      <motion.path
        d={CONSTELLATION_PATH}
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.2 }}
        animate={
          active
            ? {
                pathLength: 1,
                opacity: completed ? 0.55 : 0.35,
              }
            : { pathLength: 0, opacity: 0.2 }
        }
        transition={{
          pathLength: { duration: 2.2, ease: 'easeInOut', delay: 0.2 },
          opacity: { duration: 0.8 },
        }}
      />

      {/* Staggered star ignitions */}
      {stars.map(([cx, cy], index) => (
        <motion.circle
          key={index}
          cx={cx}
          cy={cy}
          r={completed ? 3.2 : 2.8}
          fill="currentColor"
          initial={{ opacity: 0, scale: 0.3 }}
          animate={
            active
              ? {
                  opacity: completed ? [0.65, 1, 0.75] : 0.7,
                  scale: completed ? [1, 1.3, 1] : 1,
                }
              : { opacity: 0, scale: 0.3 }
          }
          transition={{
            opacity: { duration: 0.5, delay: 0.15 + index * 0.22 },
            scale: { duration: 0.6, delay: 0.15 + index * 0.22 },
          }}
        />
      ))}
    </svg>
  )
})

export default CapricornConstellation
