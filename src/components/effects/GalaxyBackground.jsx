import { memo } from 'react'

const stars = Array.from(
  { length: 18 },
  (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 2 + 1.5,
    duration: Math.random() * 8 + 10,
    delay: Math.random() * 6,
    moveX: Math.random() * 12 - 6,
    moveY: Math.random() * 12 - 6,
  })
)

const GalaxyBackground = memo(function GalaxyBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Main Ambient Glow */}
      <div
        className="gpu-layer absolute left-1/2 top-1/3 h-[320px] w-[320px] -translate-x-1/2 glow-soft"
        style={{ animation: 'glow-breathe 14s ease-in-out infinite' }}
      />

      {/* Top Accent Glow */}
      <div
        className="gpu-layer absolute right-0 top-0 h-[220px] w-[220px] glow-indigo"
        style={{ animation: 'glow-drift 18s ease-in-out infinite' }}
      />

      {/* Floating Stars */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="gpu-layer absolute rounded-full bg-yellow-100"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animation: 'star-float',
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'ease-in-out',
            '--star-mx': `${star.moveX}px`,
            '--star-my': `${star.moveY}px`,
          }}
        />
      ))}
    </div>
  )
})

export default GalaxyBackground
