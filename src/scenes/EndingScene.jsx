import { memo, useMemo } from 'react'
import { motion } from 'framer-motion'

import birthdayConfig from '../config/birthday.config'
import FloatingSparkle from '../components/ui/FloatingSparkle'

const STARDUST_COUNT = 28

const EndingScene = memo(function EndingScene({ show }) {
  const stardust = useMemo(
    () =>
      Array.from({ length: STARDUST_COUNT }, (_, i) => ({
        id: i,
        left: `${(i * 29 + 11) % 100}%`,
        size: 1.2 + (i % 4) * 0.6,
        duration: 7 + (i % 8) * 1.2,
        delay: (i * 1.8) % 7,
        drift: (i % 5) * 8 - 16,
        opacity: 0.25 + (i % 3) * 0.15,
      })),
    []
  )

  if (!show) return null

  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#050816]/85 pb-10 text-white">
      {/* Glow Background — gradient based */}
      <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 glow-soft" />

      {/* Falling stardust */}
      {stardust.map((s) => (
        <span
          key={s.id}
          className="gpu-layer pointer-events-none absolute top-0 rounded-full bg-yellow-200"
          style={{
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: 0,
            '--sd-drift': `${s.drift}px`,
            animation: `stardust-fall ${s.duration}s ease-in ${s.delay}s infinite`,
          }}
        />
      ))}

      <div className="container-custom relative z-20 text-center -translate-y-3 md:translate-y-0">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
          }}
          className="mb-6 text-[12px] uppercase tracking-[0.28em] sm:text-sm sm:tracking-[0.3em] text-yellow-300"
        >
          Before you go ✨
        </motion.p>

        <div
          className="gpu-layer"
          style={{ animation: 'float-gentle 6s ease-in-out infinite' }}
        >
          <motion.h1
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1.2,
              delay: 0.3,
            }}
            className="heading-font text-5xl leading-relaxed sm:text-6xl md:text-6xl gpu-layer"
            style={{
              animation: 'pulse-subtle-sm 9s 1.5s ease-in-out infinite',
            }}
          >
            {birthdayConfig.ui.endingText}
          </motion.h1>
        </div>

        {birthdayConfig.quote?.enabled && (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              delay: 1,
            }}
            className="mx-auto mt-10 md:mt-12 max-w-xl"
        >
            <p className="mb-4 text-[11px] sm:text-xs uppercase tracking-[0.3em] text-yellow-300/70">
              {birthdayConfig.quote.source}
            </p>

            <p className="text-[15px] leading-[2.1] text-slate-500 italic md:text-base">
              &ldquo;{birthdayConfig.quote.content.trim()}&rdquo;
            </p>
        </motion.div>
        )}

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 1,
          }}
          className="mt-8 text-[14px] sm:text-sm tracking-[0.2em] text-slate-500"
        >
          Wishing you gentle days ahead ✨
        </motion.p>

        <FloatingSparkle className="left-[70%] top-[29%]" />
        <FloatingSparkle className="left-[28%] top-[38%]" />
      </div>
    </section>
  )
})

export default EndingScene
