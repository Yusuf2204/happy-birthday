import { memo } from 'react'

const FloatingSparkle = memo(function FloatingSparkle({
  className = '',
}) {
  return (
    <span
      className={`
        gpu-layer
        absolute
        text-yellow-300/40
        text-sm
        pointer-events-none
        select-none
        ${className}
      `}
      style={{
        animation: 'sparkle-float 5s ease-in-out infinite',
      }}
    >
      ✦
    </span>
  )
})

export default FloatingSparkle
