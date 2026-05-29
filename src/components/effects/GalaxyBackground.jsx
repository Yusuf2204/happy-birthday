import { motion } from 'framer-motion'

const stars = Array.from(
  { length: 18 },
  (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 2 + 1.5,
    duration:
      Math.random() * 8 + 10,
    delay: Math.random() * 6,
    moveX:
      Math.random() * 12 - 6,
    moveY:
      Math.random() * 12 - 6,
  })
)

export default function GalaxyBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Main Ambient Glow */}
      <motion.div
        animate={{
          scale: [1, 1.04, 1],
          opacity: [0.12, 0.18, 0.12],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          left-1/2
          top-1/3
          h-[320px]
          w-[320px]
          -translate-x-1/2
          rounded-full
          bg-yellow-300/10
          blur-[120px]
        "
      />

      {/* Top Accent Glow */}
      <motion.div
        animate={{
          x: [-10, 10, -10],
          opacity: [0.05, 0.08, 0.05],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          right-0
          top-0
          h-[220px]
          w-[220px]
          rounded-full
          bg-indigo-500/10
          blur-[100px]
        "
      />

      {/* Floating Stars */}
      {stars.map((star) => (
        <motion.span
          key={star.id}
          animate={{
            opacity: [0.08, 0.22, 0.08],
            x: [0, star.moveX, 0],
            y: [0, star.moveY, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-yellow-100"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
        />
      ))}
    </div>
  )
}