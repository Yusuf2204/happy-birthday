import { motion } from 'framer-motion'

const stars = Array.from(
  { length: 45 },
  (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 5 + 4,
    delay: Math.random() * 5,
  })
)

export default function GalaxyBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Main Ambient Glow */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.22, 0.35, 0.22],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute left-1/2 top-1/3 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-yellow-300/15 blur-[120px]"
      />

      {/* Top Glow */}
      <motion.div
        animate={{
          x: [-20, 20, -20],
          opacity: [0.1, 0.18, 0.1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute right-0 top-0 h-[240px] w-[240px] rounded-full bg-indigo-500/15 blur-[100px]"
      />

      {/* Bottom Glow */}
      <motion.div
        animate={{
          x: [20, -20, 20],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-0 left-0 h-[220px] w-[220px] rounded-full bg-yellow-300/15 blur-[100px]"
      />

      {/* Tiny Stars */}
      {stars.map((star) => (
        <motion.span
          key={star.id}
          animate={{
            opacity: [0.15, 0.8, 0.15],
            scale: [1, 1.3, 1],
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