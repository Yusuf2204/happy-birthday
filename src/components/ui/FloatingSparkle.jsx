import { motion } from 'framer-motion'

export default function FloatingSparkle({
  className = '',
}) {
  return (
    <motion.span
      animate={{
        y: [0, -4, 0],
        opacity: [0.2, 0.5, 0.2],
        rotate: [0, 8, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={`
        absolute
        text-yellow-300/40
        text-sm
        pointer-events-none
        select-none
        ${className}
      `}
    >
      ✦
    </motion.span>
  )
}