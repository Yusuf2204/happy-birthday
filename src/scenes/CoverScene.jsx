import { motion } from 'framer-motion'
import birthdayConfig from '../config/birthday.config'
import FloatingSparkle from '../components/ui/FloatingSparkle'

export default function CoverScene({ onOpen }) {
  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#050816]/90 text-white">
      <div className="container-custom text-center -translate-y-6 md:translate-y-0">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-4 text-[12px] uppercase tracking-[0.28em] sm:text-sm sm:tracking-[0.4em] text-yellow-300"
        >
          For Someone Special ✨
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 , scale: [1, 1.015, 1], }}
          transition={{
            opacity: {
              duration: 1,
            },
            y: {
              duration: 1,
            },
            scale: {
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
          className="heading-font mb-8 md:mb-10 text-6xl leading-tight sm:text-7xl md:text-7xl"
        >
          Happy Birthday
        </motion.h1>

        <FloatingSparkle className="right-[28%] top-[40%] md:right-[32%] md:top-[42%]"/>

        <motion.button
          whileHover={{
            scale: 1.015,
            y: -2,
          }}
          whileTap={{
            scale: 0.985,
            y: 0,
          }}
          onClick={onOpen}
          className="rounded-full border border-yellow-300 px-9 py-3.5 text-[13px] sm:text-sm tracking-[0.2em] text-yellow-300 transition-all duration-500 ease-out hover:bg-yellow-300 hover:text-black"
        >
          {birthdayConfig.ui.openButton}
        </motion.button>
      </div>
    </section>
  )
}