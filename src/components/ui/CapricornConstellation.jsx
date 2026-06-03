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

export default function CapricornConstellation() {
  return (
    <motion.svg
      viewBox="0 0 240 240"
      className="
        absolute
        left-1/2
        top-1/2
        -z-10
        h-[230px]
        w-[230px]
        -translate-x-1/2
        -translate-y-1/2
        text-yellow-300/30
      "
      animate={{
        opacity: [0.2, 0.3, 0.2],
        y: [0, -2, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Lines */}
      <path
        d="
          M45 120
          L75 105
          L130 108
          L190 80
          L175 120
          L150 160
          L125 190
          L95 170
          L75 105
        "
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Stars */}
      {stars.map(([cx, cy], index) => (
        <circle
          key={index}
          cx={cx}
          cy={cy}
          r="2.8"
          fill="currentColor"
        />
      ))}
    </motion.svg>
  )
}