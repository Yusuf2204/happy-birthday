import { memo } from 'react'
import { motion } from 'framer-motion'

const MusicToggle = memo(function MusicToggle({
  isMuted,
  onToggle,
}) {
  return (
    <motion.button
      initial={{
        opacity: 0,
        y: -8,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.8,
        ease: 'easeOut',
      }}
      whileHover={{
        scale: 1.04,
      }}
      whileTap={{
        scale: 0.96,
      }}
      onClick={onToggle}
      className="
        fixed
        right-5
        top-5
        z-50
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-full
        border
        border-white/10
        bg-white/[0.03]
        text-sm
        text-slate-300
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-yellow-300/20
        hover:bg-yellow-300/5
        hover:text-yellow-200
      "
      aria-label="Toggle music"
    >
      <motion.span
        key={isMuted ? 'muted' : 'playing'}
        initial={{
          opacity: 0,
          scale: 0.8,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.2,
        }}
      >
        {isMuted ? '✕' : '♫'}
      </motion.span>
    </motion.button>
  )
})

export default MusicToggle
