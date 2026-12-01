import { useState, useEffect, useRef } from 'react'

const PHRASES = [
  'Aspiring Software Developer',
  'CSE Undergraduate',
  'Problem Solver',
  'Hackathon Enthusiast',
  'Lifelong Learner',
]

const TYPING_SPEED  = 80
const DELETING_SPEED = 45
const PAUSE_AFTER_TYPE   = 2000
const PAUSE_AFTER_DELETE = 500

export function useTypewriter() {
  const [display, setDisplay] = useState('')
  // Use refs so the timeout callback always reads the latest values without
  // being listed as dependencies (avoids stale-closure issues).
  const phraseIdx  = useRef(0)
  const charIdx    = useRef(0)
  const isDeleting = useRef(false)
  const timerRef   = useRef(null)

  useEffect(() => {
    function tick() {
      const current = PHRASES[phraseIdx.current]

      if (!isDeleting.current) {
        // Typing
        charIdx.current += 1
        setDisplay(current.slice(0, charIdx.current))

        if (charIdx.current === current.length) {
          // Finished typing — pause then start deleting
          isDeleting.current = true
          timerRef.current = setTimeout(tick, PAUSE_AFTER_TYPE)
        } else {
          timerRef.current = setTimeout(tick, TYPING_SPEED)
        }
      } else {
        // Deleting
        charIdx.current -= 1
        setDisplay(current.slice(0, charIdx.current))

        if (charIdx.current === 0) {
          // Finished deleting — advance phrase and pause
          isDeleting.current = false
          phraseIdx.current = (phraseIdx.current + 1) % PHRASES.length
          timerRef.current = setTimeout(tick, PAUSE_AFTER_DELETE)
        } else {
          timerRef.current = setTimeout(tick, DELETING_SPEED)
        }
      }
    }

    // Kick off after a short initial delay
    timerRef.current = setTimeout(tick, 600)

    return () => clearTimeout(timerRef.current)
  }, []) // runs once on mount

  return display
}
