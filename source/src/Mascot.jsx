import { motion, useTransform } from 'motion/react'

// The V from the logo. It leans and looks towards the pointer, and blinks.
export default function Mascot({ x, y }) {
  const rotate = useTransform(x, [-1, 1], [-8, 8])
  const eyeX = useTransform(x, [-1, 1], ['-28%', '28%'])
  const eyeY = useTransform(y, [-1, 1], ['-10%', '10%'])

  return (
    <div className="stage" aria-hidden="true">
      <motion.div
        className="disc"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 110, damping: 12, delay: 0.1 }}
      />
      <motion.div
        className="mascot"
        initial={{ y: -700, rotate: -40 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 90, damping: 11, delay: 0.35 }}
      >
        <div className="float">
          <motion.div className="lean" style={{ rotate }}>
            <img src="images/mascot.webp" alt="" width="830" height="552" fetchPriority="high" />
            <motion.span className="eye eye-l" style={{ x: eyeX, y: eyeY }}><i /></motion.span>
            <motion.span className="eye eye-r" style={{ x: eyeX, y: eyeY }}><i /></motion.span>
          </motion.div>
        </div>
      </motion.div>
      <span className="ground" />
    </div>
  )
}
