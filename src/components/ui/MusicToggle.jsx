import { motion } from 'framer-motion'

export default function MusicToggle({
  isMuted,
  onToggle,
}) {
  return (
    <motion.button
      initial={{
        opacity: 0,
        y: -10,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.8,
      }}
      onClick={onToggle}
      className="
        fixed
        right-5
        top-5
        z-50
        flex
        h-12
        w-12
        items-center
        justify-center
        rounded-full
        border
        border-yellow-300/20
        bg-black/20
        text-xl
        backdrop-blur-md
        transition
        hover:border-yellow-300/50
      "
    >
      {isMuted ? '🔇' : '🔊'}
    </motion.button>
  )
}