import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

import birthdayConfig from '../config/birthday.config'
import SceneDivider from '../components/ui/SceneDivider'

export default function MessageScene({
  show,
  onNext,
}) {
  if (!show) return null

  const messages =
    birthdayConfig.message.content
      .trim()
      .split(/\n\s*\n/)
      .map(text => text.trim())

  const [showPrompt, setShowPrompt] = useState(false)

  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-x-hidden bg-[#050816]/90 py-12 text-white">
      {/* Ambient Glow */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute right-0 top-0 h-[280px] w-[280px] rounded-full bg-yellow-300/5 blur-3xl"
      />

      <div className="container-custom relative z-20 -translate-y-3 md:translate-y-0">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-6 text-[12px] uppercase tracking-[0.28em] sm:text-sm sm:tracking-[0.3em] text-yellow-300"
        >
          A Little Message ✨
        </motion.p>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.3,
          }}
          className="text-center heading-font mb-9 md:mb-12 text-4xl leading-relaxed sm:text-5xl md:text-5xl"
        >
          {birthdayConfig.message.title}
        </motion.h2>

        {/* Stagger Message */}
        <div className="mx-auto w-full max-w-2xl space-y-7 text-left">
          {messages.map((line, index) => {
            const isLast =
              line.trim() === 'You did well.'

            return (
              <motion.p
                key={index}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 1.2,
                  delay: 0.8 + index * 0.9,
                }}
                onAnimationComplete={() => {
                  if (isLast) {
                    setTimeout(() => {
                      setShowPrompt(true)
                    }, 2500)
                  }
                }}
                className={`
                  leading-[1.9]
                  text-[16px]
                  sm:text-[17px]
                  md:text-lg
                  ${
                    isLast
                      ? 'heading-font mt-2 text-xl text-yellow-200 md:text-xl'
                      : 'text-slate-300'
                  }
                `}
              >
                {line}
              </motion.p>
            )
          })}
        </div>
      </div>

      {/* Gentle Ending Invitation */}
      {showPrompt && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="
            absolute
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-[#050816]/60
            backdrop-blur-[4px]
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
              y: 10,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              ease: 'easeOut',
            }}
            className="
              flex
              max-w-sm
              flex-col
              items-center
              text-center
              px-8
            "
          >
            {/* Floating Sparkle */}
            <motion.div
              animate={{
                y: [0, -4, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="text-2xl text-yellow-300/75"
            >
              ✦
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 1,
                delay: 0.2,
              }}
              className="
                mt-6
                text-[11px]
                uppercase
                tracking-[0.45em]
                text-yellow-300/60
              "
            >
              before we finish
            </motion.p>

            {/* Main Message */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 1,
                delay: 0.5,
              }}
              className="
                mt-4
                text-sm
                leading-[1.9]
                text-slate-300
                md:text-base
              "
            >
              I kept one last thing for you.
            </motion.p>

            {/* CTA */}
            <motion.button
              onClick={() => {
                setShowPrompt(false)
                onNext()
              }}
              whileHover={{
                y: -2,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="
                mt-10
                text-sm
                tracking-[0.25em]
                text-yellow-300/70
                transition-all
                duration-500
                hover:text-yellow-300
              "
            >
              okay ✨
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}