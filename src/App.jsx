import {
  useEffect,
  useRef,
  useState,
} from 'react'

import birthdayConfig from './config/birthday.config'

import GalaxyBackground from './components/effects/GalaxyBackground'
import useBackgroundMusic from './hooks/useBackgroundMusic'
import MusicToggle from './components/ui/MusicToggle'

import CoverScene from './scenes/CoverScene'
import RevealScene from './scenes/RevealScene'
import AgeScene from './scenes/AgeScene'
import MessageScene from './scenes/MessageScene'
import EndingScene from './scenes/EndingScene'

export default function App() {
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    document.title =
      birthdayConfig.site.title

    const metaDescription =
      document.querySelector(
        'meta[name="description"]'
      )

    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        birthdayConfig.site.description
      )
    }
  }, [])

  const {
    playMusic,
    toggleMute,
    isMuted,
  } = useBackgroundMusic()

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

    playMusic()

    requestAnimationFrame(() => {
      scrollToSection(revealRef)
    })
  }

  return (
    <main className="relative z-10">
      <GalaxyBackground />

      {opened && (
        <MusicToggle
          isMuted={isMuted}
          onToggle={toggleMute}
        />
      )}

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