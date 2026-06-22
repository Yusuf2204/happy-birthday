import { memo } from 'react'
import { motion } from 'framer-motion'
import birthdayConfig from '../config/birthday.config'
import FloatingSparkle from '../components/ui/FloatingSparkle'

const CoverScene = memo(function CoverScene({ onOpen }) {
  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#050816]/90 text-white">
      <div className="container-custom text-center -translate-y-6 md:translate-y-0">
        <p
          className="mb-4 text-[12px] uppercase tracking-[0.28em] sm:text-sm sm:tracking-[0.4em] text-yellow-300"
          style={{
            animation: 'fade-in 1s ease-out forwards',
          }}
        >
          For Someone Special ✨
        </p>

        <h1
          className="heading-font mb-8 md:mb-10 text-6xl leading-tight sm:text-7xl md:text-7xl gpu-layer"
          style={{
            animation: 'fade-up 1s ease-out forwards, pulse-subtle 5s 1s ease-in-out infinite',
          }}
        >
          Happy Birthday
        </h1>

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
})

export default CoverScene
