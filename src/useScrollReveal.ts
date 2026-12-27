import { useReducedMotion, type MotionProps, type Target } from 'motion/react'

export function useScrollReveal() {
  const reduceMotion = useReducedMotion()

  return function reveal(duration: number, initial: Target, delay = 0): MotionProps {
    if (reduceMotion) return {}

    return {
      initial,
      whileInView: { opacity: 1, y: 0, scaleX: 1, scale: 1 },
      viewport: { once: true },
      transition: { type: 'tween', duration, delay, ease: [0.22, 1, 0.36, 1] },
    }
  }
}
