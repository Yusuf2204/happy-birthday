import { motion } from 'framer-motion'
import birthdayConfig from '../config/birthday.config'
import FloatingSparkle from '../components/ui/FloatingSparkle'

export default function RevealScene({
  show,
  onNext,
}) {
  if (!show) return null

  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#050816]/90 text-white">
      {/* Warm Ambient Glow */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.08, 0.14, 0.08],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          left-1/2
          top-[42%]
          h-[260px]
          w-[260px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-yellow-300/10
          blur-[90px]
        "
      />

      {/* Soft Galaxy Accent */}
      <motion.div
        animate={{
          x: [-10, 10, -10],
          opacity: [0.03, 0.06, 0.03],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          right-[8%]
          top-[18%]
          h-[180px]
          w-[180px]
          rounded-full
          bg-indigo-400/10
          blur-[100px]
        "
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

        {/* Name Reveal */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          animate={{
            scale: [1, 1.01, 1],
          }}
          viewport={{ once: true }}
          transition={{
            opacity: {
              duration: 1.2,
              delay: 0.8,
            },
            y: {
              duration: 1.2,
              delay: 0.8,
            },
            scale: {
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
          className="heading-font mt-4 text-6xl text-yellow-300 sm:text-7xl md:text-7xl"
        >
          {birthdayConfig.person.name} ✨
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
            delay: 1.4,
          }}
          className="mx-auto mt-8 max-w-md text-[15px] leading-relaxed text-slate-300 md:text-base"
        >
          May happiness, peace, and beautiful moments
          always surround you.
        </motion.p>

        {/* Continue */}
        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 2.2,
          }}
          onClick={onNext}
          className="mx-auto mt-12 md:mt-16 flex items-center justify-center gap-2 text-sm tracking-[0.3em] text-yellow-300/70 transition-all duration-500 hover:-translate-y-[2px] hover:text-yellow-300 active:scale-[0.98]"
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
          <span>A little more</span>
        </motion.button>
      </div>
    </section>
  )
}