import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'

import birthdayConfig from '../config/birthday.config'

const TYPING_SPEED = 38
const PAUSE_BETWEEN_PARAGRAPHS = 520

const MessageScene = memo(function MessageScene({
  show,
  onNext,
}) {
  const messages = useMemo(
    () =>
      birthdayConfig.message.content
        .trim()
        .split(/\n\s*\n/)
        .map(text => text.trim())
        .filter(Boolean),
    []
  )

  const [inView, setInView] = useState(false)
  const [typedParagraphs, setTypedParagraphs] = useState([])
  const [currentTyping, setCurrentTyping] = useState('')
  const [currentParaIndex, setCurrentParaIndex] = useState(0)
  const [showPrompt, setShowPrompt] = useState(false)
  const [allDone, setAllDone] = useState(false)
  const sectionRef = useRef(null)
  const intervalRef = useRef(null)
  const charIndexRef = useRef(0)
  const buttonRef = useRef(null)

  // Only start typewriter once section scrolls into view
  useEffect(() => {
    if (!show) return
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [show])

  // Reset state when show changes
  useEffect(() => {
    if (!show) {
      setTypedParagraphs([])
      setCurrentTyping('')
      setCurrentParaIndex(0)
      setShowPrompt(false)
      setAllDone(false)
      setInView(false)
      charIndexRef.current = 0
    }
  }, [show])

  // Typewriter engine — gated behind inView
  useEffect(() => {
    if (!show || !inView) return
    if (currentParaIndex >= messages.length) {
      // All paragraphs typed
      const timer = setTimeout(() => setAllDone(true), 1200)
      return () => clearTimeout(timer)
    }

    const currentMsg = messages[currentParaIndex]

    // Small pause before starting next paragraph
    const startDelay =
      currentParaIndex === 0 ? 900 : PAUSE_BETWEEN_PARAGRAPHS

    const timeout = setTimeout(() => {
      charIndexRef.current = 0

      intervalRef.current = setInterval(() => {
        charIndexRef.current++
        const chunk = currentMsg.slice(0, charIndexRef.current)
        setCurrentTyping(chunk)

        if (charIndexRef.current >= currentMsg.length) {
          clearInterval(intervalRef.current)
          intervalRef.current = null

          // Paragraph done — move to completed and advance
          setTypedParagraphs(prev => [...prev, currentMsg])
          setCurrentTyping('')
          setCurrentParaIndex(prev => prev + 1)
        }
      }, TYPING_SPEED)
    }, startDelay)

    return () => {
      clearTimeout(timeout)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [show, inView, currentParaIndex, messages])

  // Auto-scroll to button once typing finishes
  useEffect(() => {
    if (!allDone) return
    const timer = setTimeout(() => {
      buttonRef.current?.scrollIntoView({ block: 'nearest' })
    }, 400)
    return () => clearTimeout(timer)
  }, [allDone])

  const handleOpenPrompt = useCallback(() => {
    setShowPrompt(true)
  }, [])

  const handleClosePrompt = useCallback(() => {
    setShowPrompt(false)
    onNext()
  }, [onNext])

  if (!show) return null

  return (
    <section ref={sectionRef} className="relative flex min-h-dvh items-center justify-center overflow-x-hidden bg-[#050816]/90 py-12 text-white">
      {/* Ambient Glow — CSS animated gradient */}
      <div
        className="gpu-layer absolute right-0 top-0 h-[280px] w-[280px] glow-message"
        style={{ animation: 'glow-breathe 10s ease-in-out infinite' }}
      />

      <div className="container-custom relative z-20 -translate-y-3 md:translate-y-0">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-6 text-[12px] uppercase tracking-[0.28em] sm:text-sm sm:tracking-[0.3em] text-yellow-300"
        >
          A Little Message ✨
        </motion.p>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: 0.3,
          }}
          className="text-center heading-font mb-9 md:mb-12 text-4xl leading-relaxed sm:text-5xl md:text-5xl"
        >
          {birthdayConfig.message.title}
        </motion.h2>

        {/* Messages — typewriter style */}
        <div className="mx-auto w-full max-w-2xl space-y-7 text-left">
          {/* Completed paragraphs */}
          {typedParagraphs.map((para, i) => {
            const isLast = para === 'You did well.'
            return (
              <motion.p
                key={`done-${i}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className={`
                  leading-[1.9]
                  text-[16px]
                  sm:text-[17px]
                  md:text-lg
                  ${
                    isLast
                      ? 'heading-font mt-2 text-xl text-yellow-200 md:text-xl'
                      : 'text-slate-300'
                  }
                `}
              >
                {para}
              </motion.p>
            )
          })}

          {/* Currently typing paragraph */}
          {currentTyping && (
            <p
              className="leading-[1.9] text-[16px] sm:text-[17px] md:text-lg text-slate-300"
            >
              {currentTyping}
              <span
                className="ml-0.5 inline-block w-[2px] h-[1.1em] bg-yellow-300/60 align-text-bottom"
                style={{ animation: 'cursor-blink 0.7s step-end infinite' }}
              />
            </p>
          )}

          {/* Pending paragraphs (not started yet) — hidden */}
          {currentParaIndex < messages.length &&
            currentParaIndex + 1 < messages.length &&
            messages.slice(currentParaIndex + 1).map((_, i) => (
              <p key={`pending-${i}`} className="invisible leading-[1.9]">
                &nbsp;
              </p>
            ))}
        </div>

        {/* Navigation Button — appears after all messages shown */}
        {allDone && (
          <motion.div
            ref={buttonRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="mt-12 md:mt-16 text-center"
          >
            <button
              onClick={handleOpenPrompt}
              className="flex items-center justify-center gap-2 mx-auto text-sm tracking-[0.3em] text-yellow-300/70 transition-all duration-500 hover:-translate-y-[2px] hover:text-yellow-300 active:scale-[0.98]"
            >
              <span
                className="gpu-layer inline-block"
                style={{ animation: 'bounce-arrow 1.8s ease-in-out infinite' }}
              >
                ↓
              </span>
              <span>One last thing</span>
            </button>
          </motion.div>
        )}
      </div>

      {/* Gentle Ending Invitation */}
      {showPrompt && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="
            absolute
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-[#050816]/60
            backdrop-blur-[4px]
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
              y: 10,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              ease: 'easeOut',
            }}
            className="
              flex
              max-w-sm
              flex-col
              items-center
              text-center
              px-8
            "
          >
            {/* Floating Sparkle — CSS animated */}
            <div
              className="gpu-layer text-2xl text-yellow-300/75"
              style={{ animation: 'float-gentle 5s ease-in-out infinite' }}
            >
              ✦
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 1,
                delay: 0.2,
              }}
              className="
                mt-6
                text-[11px]
                uppercase
                tracking-[0.45em]
                text-yellow-300/60
              "
            >
              before we finish
            </motion.p>

            {/* Main Message */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 1,
                delay: 0.5,
              }}
              className="
                mt-4
                text-sm
                leading-[1.9]
                text-slate-300
                md:text-base
              "
            >
              There&apos;s one more thing I want to say.
            </motion.p>

            {/* CTA */}
            <motion.button
              onClick={handleClosePrompt}
              whileHover={{
                y: -2,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="
                mt-10
                text-sm
                tracking-[0.25em]
                text-yellow-300/70
                transition-all
                duration-500
                hover:text-yellow-300
              "
            >
              okay ✨
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
})

export default MessageScene
