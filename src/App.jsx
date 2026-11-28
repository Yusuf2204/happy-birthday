import {
  useCallback,
  useEffect,
  useRef,
  useState,
  lazy,
  Suspense,
} from 'react'

import birthdayConfig from './config/birthday.config'

import GalaxyBackground from './components/effects/GalaxyBackground'
import StardustTrail from './components/effects/StardustTrail'
import useBackgroundMusic from './hooks/useBackgroundMusic'
import CoverScene from './scenes/CoverScene'

// Lazy-loaded — only needed after user opens the card
const MusicToggle = lazy(() => import('./components/ui/MusicToggle'))
const RevealScene = lazy(() => import('./scenes/RevealScene'))
const AgeScene = lazy(() => import('./scenes/AgeScene'))
const MessageScene = lazy(() => import('./scenes/MessageScene'))
const EndingScene = lazy(() => import('./scenes/EndingScene'))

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

  const scrollToSection = useCallback((ref) => {
    ref.current?.scrollIntoView()
  }, [])

  const handleOpen = useCallback(() => {
    setOpened(true)

    playMusic()

    requestAnimationFrame(() => {
      scrollToSection(revealRef)
    })
  }, [playMusic, scrollToSection])

  return (
    <main className="relative z-10">
      <GalaxyBackground />
      <StardustTrail />

      {opened && (
        <Suspense fallback={null}>
          <MusicToggle
            isMuted={isMuted}
            onToggle={toggleMute}
          />
        </Suspense>
      )}

      <CoverScene onOpen={handleOpen} />

      <Suspense fallback={null}>
        <div ref={revealRef}>
          <RevealScene
            show={opened}
            onNext={() => scrollToSection(ageRef)}
          />
        </div>

        <div ref={ageRef}>
          <AgeScene
            show={opened}
            onNext={() => scrollToSection(messageRef)}
          />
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
      </Suspense>
    </main>
  )
}
