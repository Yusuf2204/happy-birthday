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

  useEffect(() => {
    if (!show) return

    const timer = setTimeout(() => {
      setShowPrompt(true)
    }, 6500)

    return () => clearTimeout(timer)
  }, [show])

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

      <div className="container-custom relative z-20">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-6 text-sm uppercase tracking-[0.3em] text-yellow-300"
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
          className="text-center heading-font mb-12 text-3xl leading-relaxed md:text-5xl"
        >
          {birthdayConfig.message.title}
        </motion.h2>

        {/* Stagger Message */}
        <div className="mx-auto w-full max-w-xl space-y-7 text-left">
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
                className={`
                  leading-[2]
                  text-[15px]
                  md:text-lg
                  ${
                    isLast
                      ? 'heading-font mt-2 text-lg text-yellow-200 md:text-xl'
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
            bg-black/40
            backdrop-blur-[3px]
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              y: 12,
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
              flex-col
              items-center
              text-center
            "
          >
            <motion.div
              animate={{
                y: [0, -4, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="text-yellow-300/70"
            >
              ✦
            </motion.div>

            <p className="mt-5 text-[11px] uppercase tracking-[0.35em] text-yellow-300/70">
              one last thing
            </p>

            <motion.button
              onClick={() => {
                setShowPrompt(false)
                onNext()
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="
                mt-6
                text-sm
                text-slate-300
                transition
                hover:text-white
              "
            >
              continue
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}