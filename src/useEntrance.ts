import { useEffect, useState } from 'react'
import { useReducedMotion, type MotionProps } from 'motion/react'

export function useEntrance() {
  const reduceMotion = useReducedMotion()
  const [started, setStarted] = useState(false)

  // Start on a renderable frame so the first layout doesn't consume the entrance.
  useEffect(() => {
    if (reduceMotion) return
    const frame = requestAnimationFrame(() => setStarted(true))
    return () => cancelAnimationFrame(frame)
  }, [reduceMotion])

  return function entrance(
    offset: { x: number } | { y: number },
    duration: number,
    delay = 0,
  ): MotionProps {
    if (reduceMotion) return {}

    return {
      initial: { opacity: 0, ...offset },
      animate: started ? { opacity: 1, x: 0, y: 0 } : undefined,
      transition: { type: 'tween', duration, delay, ease: [0.22, 1, 0.36, 1] },
    }
  }
}
