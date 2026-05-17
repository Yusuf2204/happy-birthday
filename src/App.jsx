import { useState } from 'react'

import CoverScene from './scenes/CoverScene'

export default function App() {
  const [opened, setOpened] = useState(false)

  return (
    <main>
      {!opened ? (
        <CoverScene onOpen={() => setOpened(true)} />
      ) : (
        <div className="flex min-h-screen items-center justify-center text-center text-white">
          <h1 className="heading-font text-5xl">
            Next Scene Coming Soon ✨
          </h1>
        </div>
      )}
    </main>
  )
}