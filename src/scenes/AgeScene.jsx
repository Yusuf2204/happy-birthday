import { memo, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'

import birthdayConfig from '../config/birthday.config'
import { calculateAge } from '../utils/calculateAge'
import SceneDivider from '../components/ui/SceneDivider'
import CapricornConstellation from '../components/ui/CapricornConstellation'

const COUNT_DURATION = 1800

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

const AgeScene = memo(function AgeScene({ show, onNext }) {
  const targetAge = useMemo(
    () => calculateAge(birthdayConfig.person.birthDate),
    []
  )
  const [displayAge, setDisplayAge] = useState(0)
  const [counting, setCounting] = useState(false)
  const rafRef = useRef(null)
  const startRef = useRef(null)

  // Pre-compute mini burst particles positions once
  const miniBurst = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
        const angle = (i / 10) * 360
        const rad = (angle * Math.PI) / 180
        const dist = 30 + (i * 17) % 50
        return {
          id: i,
          x: Math.cos(rad) * dist,
          y: Math.sin(rad) * dist,
        }
      }),
    []
  )

  useEffect(() => {
    if (!show) return

    // Small delay before count starts
    const entryTimer = setTimeout(() => {
      setCounting(true)
      startRef.current = performance.now()

      const tick = (now) => {
        const elapsed = now - startRef.current
        const progress = Math.min(elapsed / COUNT_DURATION, 1)
        const eased = easeOutCubic(progress)
        const current = Math.round(eased * targetAge)

        setDisplayAge(current)

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick)
        }
      }

      rafRef.current = requestAnimationFrame(tick)
    }, 600)

    return () => {
      clearTimeout(entryTimer)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [show, targetAge])

  if (!show) return null

  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#050816]/90 text-white">
      {/* Soft Glow — gradient based, no blur */}
      <div className="absolute bottom-0 left-1/2 h-[250px] w-[250px] -translate-x-1/2 glow-soft" />

      <div className="container-custom relative z-20 text-center -translate-y-4 md:translate-y-0">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-6 text-[12px] uppercase tracking-[0.28em] sm:text-sm sm:tracking-[0.3em] text-slate-400"
        >
          Today you turn
        </motion.p>

        <div className="relative mx-auto w-fit">
          <CapricornConstellation />

          <motion.h1
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="heading-font text-[7rem] sm:text-[8rem] md:text-[10rem] text-yellow-300 gpu-layer"
            style={{
              animation: counting
                ? 'none'
                : 'pulse-subtle 8s 1s ease-in-out infinite',
            }}
          >
            {displayAge}
          </motion.h1>

          {/* Bounce indicator on count finish */}
          {displayAge === targetAge && counting && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0, 1, 0.7, 0], scale: [0.6, 1.2, 0.9, 1] }}
              transition={{ duration: 1.6, ease: 'easeOut' }}
              className="pointer-events-none absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-300/30 gpu-will-change"
            />
          )}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.5,
          }}
          className="mt-3 md:mt-6 text-lg text-slate-300"
        >
          years old ✨
        </motion.p>

        {/* Meaningful tagline — appears when count finishes */}
        {displayAge === targetAge && counting && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="mt-1 text-[13px] md:text-sm italic text-yellow-200/60"
          >
            and every one of them mattered ✨
          </motion.p>
        )}

        {/* Stardust mini burst — appears when count finishes */}
        {displayAge === targetAge && counting && (
          <div className="pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2">
            {miniBurst.map((p) => (
              <span
                key={p.id}
                className="absolute rounded-full bg-yellow-300/60 gpu-layer gpu-will-change"
                style={{
                  width: '3px',
                  height: '3px',
                  '--pb-x': `${p.x}px`,
                  '--pb-y': `${p.y}px`,
                  animation: `particle-burst 1s ease-out ${p.id * 0.04}s forwards`,
                }}
              />
            ))}
          </div>
        )}

        <div className="mt-4 md:mt-6">
          <SceneDivider />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.8,
          }}
          className="mt-5 text-[14px] md:text-sm italic text-slate-500"
        >
          And somehow,
          you made it here ✨
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12 md:mt-16"
        >
          <button
            onClick={onNext}
            className="flex items-center justify-center gap-2 mx-auto text-[13px] sm:text-sm tracking-[0.3em] text-yellow-300/70 transition-all duration-500 hover:-translate-y-[2px] hover:text-yellow-300 active:scale-[0.98]"
          >
            <span
              className="gpu-layer inline-block"
              style={{ animation: 'bounce-arrow 1.8s ease-in-out infinite' }}
            >
              ↓
            </span>
            <span>Something for you</span>
          </button>
        </motion.div>
      </div>
    </section>
  )
})

export default AgeScene
