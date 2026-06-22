import { useCallback, useEffect, useRef, useState } from 'react'

import birthdayConfig from '../config/birthday.config'

export default function useBackgroundMusic() {
  const audioRef = useRef(null)

  const [isMuted, setIsMuted] =
    useState(false)

  useEffect(() => {
    if (!birthdayConfig.music.enabled)
      return

    const audio = new Audio(
      birthdayConfig.music.file
    )

    audio.loop = true
    audio.volume =
      birthdayConfig.music.volume

    audioRef.current = audio

    return () => {
      audio.pause()
      audio.currentTime = 0
    }
    // Run once on mount — config values are static
  }, [])

  const playMusic = useCallback(async () => {
    try {
      const audio = audioRef.current

      if (!audio) return

      audio.volume = 0
      await audio.play()

      const targetVolume =
        birthdayConfig.music.volume

      let currentVolume = 0

      const fade = setInterval(() => {
        currentVolume += 0.01

        if (
          currentVolume >= targetVolume
        ) {
          audio.volume = targetVolume
          clearInterval(fade)
        } else {
          audio.volume = currentVolume
        }
      }, 120)
    } catch (error) {
      console.log(
        'Music autoplay blocked:',
        error
      )
    }
  }, [])

  const toggleMute = useCallback(() => {
    if (!audioRef.current) return

    const nextMuted = !isMuted

    audioRef.current.muted = nextMuted
    setIsMuted(nextMuted)
  }, [isMuted])

  return {
    playMusic,
    toggleMute,
    isMuted,
  }
}
