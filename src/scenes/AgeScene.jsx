import { memo } from 'react'
import { motion } from 'framer-motion'

import birthdayConfig from '../config/birthday.config'
import { calculateAge } from '../utils/calculateAge'
import SceneDivider from '../components/ui/SceneDivider'
import CapricornConstellation from '../components/ui/CapricornConstellation'

const AgeScene = memo(function AgeScene({ show, onNext }) {
  if (!show) return null

  const age = calculateAge(
    birthdayConfig.person.birthDate
  )

  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#050816]/90 text-white">
      {/* Soft Glow — gradient based, no blur */}
      <div className="absolute bottom-0 left-1/2 h-[250px] w-[250px] -translate-x-1/2 glow-soft" />

      <div className="container-custom relative z-20 text-center -translate-y-4 md:translate-y-0">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-6 text-[12px] uppercase tracking-[0.28em] sm:text-sm sm:tracking-[0.3em] text-slate-400"
        >
          Today you turn
        </motion.p>

        <div className="relative mx-auto w-fit">
          <CapricornConstellation />

          <motion.h1
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="heading-font text-[7rem] sm:text-[8rem] md:text-[10rem] text-yellow-300 gpu-layer"
            style={{
              animation: 'pulse-subtle 8s 1s ease-in-out infinite',
            }}
          >
            {age}
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.5,
          }}
          className="mt-3 md:mt-6 text-lg text-slate-300"
        >
          years old ✨
        </motion.p>

        <div className="mt-4 md:mt-6">
          <SceneDivider />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.8,
          }}
          className="mt-5 text-[14px] md:text-sm italic text-slate-500"
        >
          And somehow,
          you made it here ✨
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12 md:mt-16"
        >
          <button
            onClick={onNext}
            className="flex items-center justify-center gap-2 mx-auto text-[13px] sm:text-sm tracking-[0.3em] text-yellow-300/70 transition-all duration-500 hover:-translate-y-[2px] hover:text-yellow-300 active:scale-[0.98]"
          >
            <span
              className="gpu-layer inline-block"
              style={{ animation: 'bounce-arrow 1.8s ease-in-out infinite' }}
            >
              ↓
            </span>
            <span>Something for you</span>
          </button>
        </motion.div>
      </div>
    </section>
  )
})

export default AgeScene
