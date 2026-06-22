import { memo } from 'react'

const SceneDivider = memo(function SceneDivider() {
  return (
    <div className="my-6 flex items-center justify-center gap-3 opacity-60">
      <div className="h-px w-8 bg-yellow-300/15" />

      <div className="text-[10px] text-yellow-300/40">
        ✦
      </div>

      <div className="h-px w-8 bg-yellow-300/15" />
    </div>
  )
})

export default SceneDivider
