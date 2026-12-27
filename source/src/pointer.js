import { useEffect } from 'react'
import { useMotionValue, useReducedMotion, useSpring } from 'motion/react'

const spring = { stiffness: 120, damping: 16 }

// Where the pointer is in the window, from -1 to 1, smoothed. Stays 0 for
// visitors who asked their device for less motion.
export function usePointer() {
  const still = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  useEffect(() => {
    if (still) return
    const move = (e) => {
      x.set((e.clientX / window.innerWidth) * 2 - 1)
      y.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [still, x, y])
  return [useSpring(x, spring), useSpring(y, spring)]
}
