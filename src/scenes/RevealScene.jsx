import { memo, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import birthdayConfig from '../config/birthday.config'
import FloatingSparkle from '../components/ui/FloatingSparkle'

const LETTER_DELAY = 180

const RevealScene = memo(function RevealScene({
  show,
  onNext,
}) {
  const name = birthdayConfig.person.name
  const [inView, setInView] = useState(false)
  const [visibleCount, setVisibleCount] = useState(0)
  const sectionRef = useRef(null)

  useEffect(() => {
    if (!show) return
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [show])

  useEffect(() => {
    if (!show || !inView) return

    const timers = []
    for (let i = 0; i < name.length; i++) {
      timers.push(
        setTimeout(() => setVisibleCount(i + 1), 650 + i * LETTER_DELAY)
      )
    }
    return () => timers.forEach(clearTimeout)
  }, [show, inView, name.length])

  if (!show) return null

  const allRevealed = visibleCount >= name.length

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-transparent text-white"
    >
      {/* Warm Ambient Glow — CSS animated, gradient-based */}
      <div
        className="gpu-layer absolute left-1/2 top-[42%] h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 glow-soft"
        style={{ animation: 'glow-breathe 14s ease-in-out infinite' }}
      />

      {/* Soft Galaxy Accent */}
      <div
        className="gpu-layer absolute right-[8%] top-[18%] h-[180px] w-[180px] glow-indigo"
        style={{ animation: 'glow-drift 18s ease-in-out infinite' }}
      />

      <div className="container-custom relative z-20 text-center -translate-y-4 md:translate-y-0">
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-5 text-[12px] uppercase tracking-[0.28em] sm:text-sm sm:tracking-[0.4em] text-yellow-300"
        >
          Today is your special day ✨
        </motion.p>

        {/* Birthday Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            delay: 0.2,
          }}
          className="heading-font text-5xl leading-tight sm:text-6xl md:text-6xl"
        >
          Happy Birthday
        </motion.h1>

        {/* Name Reveal — letter by letter with golden shimmer on completion */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            delay: 0.6,
          }}
          className="heading-font mt-4 text-6xl text-yellow-300 sm:text-7xl md:text-7xl gpu-layer"
          style={{
            animation: 'pulse-subtle-sm 8s 2s ease-in-out infinite',
          }}
        >
          {[...name].map((letter, i) => {
            const isRevealed = i < visibleCount
            return (
              <span key={i} className="relative inline-block">
                <span
                  className={`inline-block gpu-layer ${allRevealed ? 'text-gold-shimmer' : ''}`}
                  style={{
                    opacity: isRevealed ? 1 : 0,
                    transform: isRevealed
                      ? 'translateY(0) scale(1)'
                      : 'translateY(12px) scale(0.92)',
                    transition:
                      'opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {letter}
                </span>
                {/* Sparkle on reveal */}
                {isRevealed && (
                  <span
                    className="gpu-layer pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 text-xs text-yellow-200/75"
                    style={{
                      animation: 'sparkle-float 2.6s ease-in-out forwards',
                    }}
                  >
                    ✦
                  </span>
                )}
              </span>
            )
          })}
          {' '}
          <span
            className="inline-block transition-opacity duration-500"
            style={{ opacity: allRevealed ? 1 : 0 }}
          >
            ✨
          </span>
        </motion.h2>

        <FloatingSparkle className="left-[62%] top-[38%]" />
        <FloatingSparkle className="left-[34%] top-[48%]" />

        {/* Supporting Message */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            delay: 1.2 + name.length * 0.18,
          }}
          className="mx-auto mt-8 max-w-md text-[15px] leading-relaxed text-slate-300 md:text-base"
        >
          May happiness, peace, and beautiful moments
          always surround you.
        </motion.p>

        {/* Continue */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 2 + name.length * 0.18 }}
          className="mx-auto mt-12 md:mt-16"
        >
          <button
            onClick={onNext}
            className="flex items-center justify-center gap-2 mx-auto text-sm tracking-[0.3em] text-yellow-300/70 transition-all duration-500 hover:-translate-y-[2px] hover:text-yellow-300 active:scale-[0.98]"
          >
            <span
              className="gpu-layer inline-block"
              style={{ animation: 'bounce-arrow 1.8s ease-in-out infinite' }}
            >
              ↓
            </span>
            <span>A little more</span>
          </button>
        </motion.div>
      </div>
    </section>
  )
})

export default RevealScene
