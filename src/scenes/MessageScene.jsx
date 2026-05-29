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

  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#050816]/90 text-white">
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

        {/* Continue */}
        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay:
              1.8 + messages.length * 0.9,
          }}
          onClick={onNext}
          className="mx-auto mt-20 md:mt-24 flex items-center justify-center gap-2 text-sm tracking-[0.3em] text-yellow-300/70 transition-all duration-500 hover:-translate-y-[2px] hover:text-yellow-300 active:scale-[0.98]"
        >
        <motion.span
          animate={{
            y: [0, 4, 0],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          ↓
        </motion.span>
          <span>One Last Thing</span>
        </motion.button>
      </div>
    </section>
  )
}