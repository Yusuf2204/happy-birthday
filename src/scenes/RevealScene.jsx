import { motion } from 'framer-motion'
import birthdayConfig from '../config/birthday.config'

export default function RevealScene({
  show,
  onNext,
}) {
  if (!show) return null

  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#050816]/85 backdrop-blur-[2px] text-white">
      {/* Ambient Glow */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-300/10 blur-3xl"
      />

      <div className="container-custom relative z-20 text-center">
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-5 text-sm uppercase tracking-[0.4em] text-yellow-300"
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
          className="heading-font text-4xl leading-tight md:text-6xl"
        >
          Happy Birthday
        </motion.h1>

        {/* Name Reveal */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            delay: 0.8,
          }}
          className="heading-font mt-4 text-5xl text-yellow-300 md:text-7xl"
        >
          {birthdayConfig.person.name} ✨
        </motion.h2>

        {/* Supporting Message */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            delay: 1.4,
          }}
          className="mx-auto mt-8 max-w-md text-sm leading-relaxed text-slate-300 md:text-base"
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
          className="mx-auto mt-16 flex items-center justify-center gap-2 text-sm tracking-[0.3em] text-yellow-300/70 transition hover:text-yellow-300"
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