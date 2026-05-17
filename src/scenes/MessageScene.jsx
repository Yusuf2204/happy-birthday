import { motion } from 'framer-motion'

import birthdayConfig from '../config/birthday.config'

export default function MessageScene({
  show,
  onNext,
}) {
  if (!show) return null

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050816] text-white">
      {/* Soft Background Glow */}
      <div className="absolute right-0 top-0 h-[250px] w-[250px] rounded-full bg-yellow-300/5 blur-3xl" />

      <div className="container-custom relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-6 text-sm uppercase tracking-[0.3em] text-yellow-300"
        >
          A Little Message ✨
        </motion.p>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.3,
          }}
          className="heading-font mb-10 text-3xl leading-relaxed md:text-5xl"
        >
          {birthdayConfig.message.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            delay: 0.8,
          }}
          className="mx-auto max-w-2xl whitespace-pre-line text-base leading-[2.2] text-slate-300 md:text-lg"
        >
          {birthdayConfig.message.content}
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 1.5,
          }}
          onClick={onNext}
          className="mx-auto mt-16 flex items-center justify-center gap-2 text-sm tracking-[0.3em] text-yellow-300/70 transition hover:text-yellow-300"
        >
          <span>↓</span>
          <span>Continue</span>
        </motion.button>
      </div>
    </section>
  )
}