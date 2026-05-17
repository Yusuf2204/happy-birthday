import { motion } from 'framer-motion'
import birthdayConfig from '../config/birthday.config'

export default function RevealScene({ show, onNext, ...props }) {
  if (!show) return null

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050816] text-white">
      {/* Glow Background */}
      <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-300/10 blur-3xl" />

      <div className="container-custom relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-4 text-sm uppercase tracking-[0.4em] text-yellow-300"
        >
          Today is your special day ✨
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="heading-font mb-6 text-5xl leading-tight md:text-7xl"
        >
          Happy Birthday <br />
          {birthdayConfig.person.name} 🎂
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mx-auto max-w-md text-sm leading-relaxed text-slate-300 md:text-base"
        >
          May happiness, peace, and beautiful moments always surround you.
        </motion.p>

        <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{
                duration: 1,
                delay: 1.2,
            }}
            onClick={onNext}
            className="mt-16 flex items-center justify-center gap-2 mx-auto text-sm tracking-[0.3em] text-yellow-300/70 transition hover:text-yellow-300"
            >
            <span>↓</span>
            <span>Continue</span>
        </motion.button>
      </div>
    </section>
  )
}