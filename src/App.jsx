import { useRef, useState } from 'react'

import CoverScene from './scenes/CoverScene'
import RevealScene from './scenes/RevealScene'
import AgeScene from './scenes/AgeScene'
import MessageScene from './scenes/MessageScene'
import EndingScene from './scenes/EndingScene'

export default function App() {
  const [opened, setOpened] = useState(false)

  const revealRef = useRef(null)
  const ageRef = useRef(null)
  const messageRef = useRef(null)
  const endingRef = useRef(null)

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  const handleOpen = () => {
    setOpened(true)

    setTimeout(() => {
      scrollToSection(revealRef)
    }, 100)
  }

  return (
    <main>
      <CoverScene onOpen={handleOpen} />

      <div ref={revealRef}>
        <RevealScene
          show={opened}
          onNext={() => scrollToSection(ageRef)}
        />
      </div>

      <div ref={ageRef}>
        <AgeScene 
          show={opened} 
          onNext={() => scrollToSection(messageRef)} />
      </div>

      <div ref={messageRef}>
        <MessageScene
          show={opened}
          onNext={() => scrollToSection(endingRef)}
        />
      </div>

      <div ref={endingRef}>
        <EndingScene show={opened} />
      </div>
    </main>
  )
}