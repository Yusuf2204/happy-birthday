import { memo, useEffect, useRef } from 'react'

const MAX_PARTICLES = 35
const SPAWN_INTERVAL_MS = 28
const PARTICLE_LIFETIME_MS = 720
const COLORS = [
  '255, 215, 0',   // warm gold
  '254, 240, 138', // soft yellow
  '255, 251, 235', // warm starlight white
]

function drawFourPointStar(ctx, x, y, radius) {
  const inner = radius * 0.32
  ctx.beginPath()
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? radius : inner
    const angle = (i * Math.PI) / 4
    const px = x + Math.cos(angle) * r
    const py = y + Math.sin(angle) * r
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
  ctx.fill()
}

const StardustTrail = memo(function StardustTrail() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const particles = []
    let lastSpawn = 0
    let rafId = null

    const spawn = (x, y) => {
      const now = performance.now()
      if (now - lastSpawn < SPAWN_INTERVAL_MS) return
      lastSpawn = now

      if (particles.length >= MAX_PARTICLES) {
        particles.shift()
      }

      const angle = Math.random() * Math.PI * 2
      const speed = 0.15 + Math.random() * 0.35

      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.28, // slight upward drift
        size: 1 + Math.random() * 1.5,
        isStar: Math.random() < 0.25,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        born: now,
      })

      if (!rafId) {
        rafId = requestAnimationFrame(render)
      }
    }

    const render = (now) => {
      ctx.clearRect(0, 0, width, height)

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        const age = now - p.born
        if (age >= PARTICLE_LIFETIME_MS) {
          particles.splice(i, 1)
          continue
        }

        const progress = age / PARTICLE_LIFETIME_MS
        const alpha = (1 - progress) * (1 - progress) * 0.75

        p.x += p.vx
        p.y += p.vy

        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`
        if (p.isStar) {
          drawFourPointStar(ctx, p.x, p.y, p.size * 1.8 * (1 - progress * 0.4))
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size * (1 - progress * 0.35), 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (particles.length > 0) {
        rafId = requestAnimationFrame(render)
      } else {
        rafId = null
      }
    }

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return
      spawn(e.clientX, e.clientY)
    }

    const onTouchMove = (e) => {
      const touch = e.touches?.[0]
      if (touch) spawn(touch.clientX, touch.clientY)
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('touchmove', onTouchMove)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  )
})

export default StardustTrail
