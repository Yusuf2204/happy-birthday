import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import birthdayConfig from '../config/birthday.config'
import FloatingSparkle from '../components/ui/FloatingSparkle'

const PARTICLE_COUNT = 24

function pseudoRandom(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

const CoverScene = memo(function CoverScene({ onOpen }) {
  const [bursting, setBursting] = useState(false)
  const [portalOut, setPortalOut] = useState(false)
  const burstTimerRef = useRef(null)
  const resetTimerRef = useRef(null)
  const burstingRef = useRef(false)

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (burstTimerRef.current) clearTimeout(burstTimerRef.current)
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
    }
  }, [])

  const particles = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, i) => {
        const r1 = pseudoRandom(i + 1)
        const r2 = pseudoRandom(i + 101)
        const r3 = pseudoRandom(i + 201)
        const angle = (i / PARTICLE_COUNT) * 360 + (r1 * 20 - 10)
        const dist = 75 + r2 * 115
        const rad = (angle * Math.PI) / 180
        return {
          id: i,
          x: Math.cos(rad) * dist,
          y: Math.sin(rad) * dist,
          size: 2 + r3 * 4.5,
          dur: 0.45 + r1 * 0.45,
          delay: r2 * 0.08,
        }
      }),
    []
  )

  const handleOpen = useCallback(() => {
    if (burstingRef.current) return
    burstingRef.current = true
    setBursting(true)
    setPortalOut(true)

    burstTimerRef.current = setTimeout(() => {
      onOpen()
    }, 650)

    // Restore cover visibility cleanly in case the user scrolls back up later
    resetTimerRef.current = setTimeout(() => {
      setPortalOut(false)
      setBursting(false)
      burstingRef.current = false
    }, 1350)
  }, [onOpen])

  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-transparent text-white">
      <motion.div
        animate={
          portalOut
            ? { scale: 1.04, opacity: 0, filter: 'blur(6px)' }
            : { scale: 1, opacity: 1, filter: 'blur(0px)' }
        }
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="container-custom text-center -translate-y-6 md:translate-y-0"
      >
        <p
          className="mb-4 text-[12px] uppercase tracking-[0.28em] sm:text-sm sm:tracking-[0.4em] text-yellow-300"
          style={{
            animation: 'fade-in 1s ease-out forwards',
          }}
        >
          For someone who means more than they know ✨
        </p>

        <h1
          className="heading-font mb-8 md:mb-10 text-6xl leading-tight sm:text-7xl md:text-7xl gpu-layer"
          style={{
            animation: 'fade-up 1s ease-out forwards, pulse-subtle 5s 1s ease-in-out infinite',
          }}
        >
          Happy Birthday
        </h1>

        <FloatingSparkle className="right-[28%] top-[40%] md:right-[32%] md:top-[42%]" />

        <span className="relative inline-block">
          {/* Dual golden portal rings */}
          {bursting && (
            <>
              <span
                className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 rounded-full border border-yellow-300/60 gpu-layer"
                style={{ animation: 'ripple-expand 0.75s ease-out forwards' }}
              />
              <span
                className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 rounded-full border border-yellow-200/35 gpu-layer"
                style={{ animation: 'ripple-expand 0.9s ease-out 0.12s forwards' }}
              />
            </>
          )}

          {/* Particle burst */}
          {bursting &&
            particles.map((p) => (
              <span
                key={p.id}
                className="pointer-events-none absolute left-1/2 top-1/2 rounded-full bg-yellow-300 gpu-layer gpu-will-change"
                style={{
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  '--pb-x': `${p.x}px`,
                  '--pb-y': `${p.y}px`,
                  animation: `particle-burst ${p.dur}s ease-out ${p.delay}s forwards`,
                }}
              />
            ))}

          <motion.button
            whileHover={{
              scale: 1.015,
              y: -2,
            }}
            whileTap={{
              scale: 0.985,
              y: 0,
            }}
            onClick={handleOpen}
            disabled={bursting}
            className="rounded-full border border-yellow-300 px-9 py-3.5 text-[13px] sm:text-sm tracking-[0.2em] text-yellow-300 transition-all duration-500 ease-out hover:bg-yellow-300 hover:text-black disabled:opacity-60 disabled:cursor-wait"
          >
            {birthdayConfig.ui.openButton}
          </motion.button>
        </span>
      </motion.div>
    </section>
  )
})

export default CoverScene
