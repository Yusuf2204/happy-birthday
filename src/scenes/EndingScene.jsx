import { memo, useMemo, useState } from 'react'
import { motion } from 'framer-motion'

import birthdayConfig from '../config/birthday.config'
import FloatingSparkle from '../components/ui/FloatingSparkle'

const STARDUST_COUNT = 28
const WISH_SPARK_COUNT = 24

function pseudoRandom(seed) {
  const x = Math.sin(seed * 19.31 + 47.13) * 43758.5453
  return x - Math.floor(x)
}

function splitTrailingEmoji(text) {
  const match = text.match(/^(.*?)(\s*[\p{Emoji_Presentation}\u2728\u2726]+)$/u)
  if (match) {
    return { body: match[1], suffix: match[2] }
  }
  return { body: text, suffix: '' }
}

const EndingScene = memo(function EndingScene({ show }) {
  const [wishMade, setWishMade] = useState(false)

  const stardust = useMemo(
    () =>
      Array.from({ length: STARDUST_COUNT }, (_, i) => ({
        id: i,
        left: `${(i * 29 + 11) % 100}%`,
        size: 1.2 + (i % 4) * 0.6,
        duration: 7 + (i % 8) * 1.2,
        delay: (i * 1.8) % 7,
        drift: (i % 5) * 8 - 16,
      })),
    []
  )

  const wishSparks = useMemo(
    () =>
      Array.from({ length: WISH_SPARK_COUNT }, (_, i) => {
        const r1 = pseudoRandom(i + 5)
        const r2 = pseudoRandom(i + 55)
        const angle = (i / WISH_SPARK_COUNT) * 360 + (r1 * 18 - 9)
        const dist = 55 + r2 * 95
        const rad = (angle * Math.PI) / 180
        return {
          id: i,
          x: Math.cos(rad) * dist,
          y: Math.sin(rad) * dist - 24, // bias gently upward
          size: 2 + r1 * 3,
          dur: 0.9 + r2 * 0.7,
          delay: (i % 6) * 0.04,
        }
      }),
    []
  )

  const { body: endingBody, suffix: endingSuffix } = useMemo(
    () => splitTrailingEmoji(birthdayConfig.ui.endingText),
    []
  )

  if (!show) return null

  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-transparent pb-10 text-white">
      {/* Glow Background — gradient based */}
      <div
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 glow-soft transition-all duration-1000 ${
          wishMade ? 'h-[420px] w-[420px] opacity-95' : 'h-[300px] w-[300px] opacity-70'
        }`}
      />

      {/* Falling stardust */}
      {stardust.map((s) => (
        <span
          key={s.id}
          className={`gpu-layer pointer-events-none absolute top-0 rounded-full transition-colors duration-1000 ${
            wishMade ? 'bg-yellow-300 shadow-[0_0_6px_rgba(255,215,0,0.65)]' : 'bg-yellow-200'
          }`}
          style={{
            left: s.left,
            width: `${wishMade ? s.size * 1.25 : s.size}px`,
            height: `${wishMade ? s.size * 1.25 : s.size}px`,
            opacity: 0,
            '--sd-drift': `${s.drift}px`,
            animation: `stardust-fall ${wishMade ? s.duration * 0.8 : s.duration}s ease-in ${s.delay}s infinite`,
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
            <span className="text-gold-shimmer">{endingBody}</span>
            {endingSuffix}
          </motion.h1>
        </div>

        {/* Interactive "Make a Wish" Star */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-8 flex flex-col items-center justify-center"
        >
          <div className="relative flex items-center justify-center">
            {wishMade && (
              <>
                <span
                  className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 rounded-full border border-yellow-300/55 gpu-layer"
                  style={{ animation: 'ripple-expand 1.4s ease-out forwards' }}
                />
                <span
                  className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 rounded-full border border-yellow-200/30 gpu-layer"
                  style={{ animation: 'ripple-expand 1.6s ease-out 0.18s forwards' }}
                />
                {wishSparks.map((p) => (
                  <span
                    key={p.id}
                    className="pointer-events-none absolute left-1/2 top-1/2 rounded-full bg-yellow-200 gpu-layer gpu-will-change"
                    style={{
                      width: `${p.size}px`,
                      height: `${p.size}px`,
                      '--pb-x': `${p.x}px`,
                      '--pb-y': `${p.y}px`,
                      animation: `particle-burst ${p.dur}s ease-out ${p.delay}s forwards`,
                    }}
                  />
                ))}
              </>
            )}

            <motion.button
              type="button"
              onClick={() => setWishMade(true)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Tap the star to make a wish"
              className={`group relative flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-700 ${
                wishMade
                  ? 'border-yellow-300/60 bg-yellow-300/15 shadow-[0_0_24px_rgba(255,215,0,0.35)]'
                  : 'border-yellow-300/25 bg-white/[0.02] hover:border-yellow-300/50 hover:bg-yellow-300/10'
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className={`h-5 w-5 transition-colors duration-700 ${
                  wishMade ? 'text-yellow-200' : 'text-yellow-300/80 group-hover:text-yellow-200'
                }`}
                style={{
                  animation: 'star-twinkle 3.2s ease-in-out infinite',
                }}
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
              </svg>
            </motion.button>
          </div>

          <p className="mt-3 min-h-[1.5rem] text-xs tracking-[0.2em] text-yellow-200/70 transition-opacity duration-500">
            {wishMade
              ? 'May the universe hear every single one of them ✨'
              : 'Tap the star to make a wish'}
          </p>
        </motion.div>

        {birthdayConfig.quote?.enabled && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              delay: 1,
            }}
            className="mx-auto mt-9 md:mt-11 max-w-xl"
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
