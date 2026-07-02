import { memo, useMemo } from 'react'

const STAR_COUNT = 18

const GalaxyBackground = memo(function GalaxyBackground() {
  const stars = useMemo(
    () =>
      Array.from({ length: STAR_COUNT }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 13) % 100}%`,
        top: `${(i * 53 + 7) % 100}%`,
        size: (i % 3) * 0.7 + 1.5,
        duration: (i % 5) * 2 + 10,
        delay: (i * 1.7) % 6,
        moveX: (i % 7) * 2 - 6,
        moveY: (i % 5) * 2.4 - 6,
      })),
    []
  )

  const shootingStars = useMemo(
    () => [
      { id: 'ss1', top: '8%', right: '12%', delay: '0s', duration: '9s' },
      { id: 'ss2', top: '22%', right: '35%', delay: '6s', duration: '11s' },
      { id: 'ss3', top: '45%', right: '5%', delay: '13s', duration: '8s' },
      { id: 'ss4', top: '60%', right: '28%', delay: '4s', duration: '12s' },
    ],
    []
  )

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

      {/* Shooting Stars */}
      {shootingStars.map((ss) => (
        <span
          key={ss.id}
          className="gpu-layer absolute h-[1.5px] w-[110px] rounded-full"
          style={{
            top: ss.top,
            right: ss.right,
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,215,0,0.7) 40%, rgba(255,255,255,0.9) 60%, transparent 100%)',
            animation: `shooting-star ${ss.duration} ease-out infinite`,
            animationDelay: ss.delay,
          }}
        />
      ))}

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
