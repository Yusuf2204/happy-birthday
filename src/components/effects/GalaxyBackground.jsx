import { memo, useEffect, useMemo, useRef } from 'react'

const DEPTH_LAYERS = [
  { id: 'far', count: 16, multiplier: 0.015, sizeMin: 1.0, sizeMax: 1.6, opacity: 0.35 },
  { id: 'mid', count: 12, multiplier: 0.035, sizeMin: 1.5, sizeMax: 2.4, opacity: 0.55 },
  { id: 'near', count: 8, multiplier: 0.06, sizeMin: 2.0, sizeMax: 3.1, opacity: 0.8 },
]

const GalaxyBackground = memo(function GalaxyBackground() {
  const containerRef = useRef(null)

  const starLayers = useMemo(
    () =>
      DEPTH_LAYERS.map((layer, layerIdx) => ({
        ...layer,
        stars: Array.from({ length: layer.count }, (_, i) => {
          const seed = layerIdx * 31 + i
          return {
            id: `${layer.id}-${i}`,
            left: `${(seed * 37 + 13) % 100}%`,
            top: `${(seed * 53 + 7) % 100}%`,
            size: layer.sizeMin + ((seed % 4) / 3) * (layer.sizeMax - layer.sizeMin),
            duration: (seed % 5) * 2 + 9,
            delay: (seed * 1.7) % 6,
            moveX: (seed % 7) * 2 - 6,
            moveY: (seed % 5) * 2.4 - 6,
          }
        }),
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

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let targetScroll = window.scrollY || 0
    let currentScroll = targetScroll
    let rafId = null

    const updateVars = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08
      currentScroll += (targetScroll - currentScroll) * 0.1

      el.style.setProperty('--parallax-x', `${currentX.toFixed(2)}px`)
      el.style.setProperty('--parallax-y', `${currentY.toFixed(2)}px`)
      el.style.setProperty('--scroll-y', `${currentScroll.toFixed(2)}px`)

      const settled =
        Math.abs(targetX - currentX) < 0.05 &&
        Math.abs(targetY - currentY) < 0.05 &&
        Math.abs(targetScroll - currentScroll) < 0.1

      if (!settled) {
        rafId = requestAnimationFrame(updateVars)
      } else {
        rafId = null
      }
    }

    const scheduleFrame = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateVars)
      }
    }

    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      targetX = -nx * 180
      targetY = -ny * 140
      scheduleFrame()
    }

    const onScroll = () => {
      targetScroll = window.scrollY || 0
      scheduleFrame()
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        '--parallax-x': '0px',
        '--parallax-y': '0px',
        '--scroll-y': '0px',
      }}
    >
      {/* Main Ambient Glow */}
      <div
        className="gpu-layer absolute left-1/2 top-1/3 h-[340px] w-[340px] -translate-x-1/2 glow-soft"
        style={{ animation: 'glow-breathe 14s ease-in-out infinite' }}
      />

      {/* Top Accent Glow */}
      <div
        className="gpu-layer absolute right-0 top-0 h-[240px] w-[240px] glow-indigo"
        style={{ animation: 'glow-drift 18s ease-in-out infinite' }}
      />

      {/* Shooting Stars with glowing head */}
      {shootingStars.map((ss) => (
        <span
          key={ss.id}
          className="gpu-layer absolute h-[1.5px] w-[120px] rounded-full"
          style={{
            top: ss.top,
            right: ss.right,
            background:
              'linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(255,215,0,0.75) 18%, rgba(255,215,0,0.2) 55%, transparent 100%)',
            animation: `shooting-star ${ss.duration} ease-out infinite`,
            animationDelay: ss.delay,
          }}
        >
          <span
            className="absolute left-0 top-1/2 h-[4px] w-[4px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-100"
            style={{
              boxShadow: '0 0 8px 2px rgba(255, 224, 102, 0.7)',
            }}
          />
        </span>
      ))}

      {/* 3D Parallax Star Depth Layers */}
      {starLayers.map((layer) => (
        <div
          key={layer.id}
          className="gpu-layer absolute inset-[-5%]"
          style={{
            opacity: layer.opacity,
            transform: `translate3d(calc(var(--parallax-x) * ${layer.multiplier}), calc(var(--parallax-y) * ${layer.multiplier} - var(--scroll-y) * ${layer.multiplier * 0.4}), 0)`,
          }}
        >
          {layer.stars.map((star) => (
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
      ))}
    </div>
  )
})

export default GalaxyBackground
