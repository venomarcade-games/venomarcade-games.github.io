import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

// [picture, column, row, sideways, spin]: the red blocks fly off, the happy ones stay.
const BLOCKS = [
  ['teal', 0, 0], ['green', 1, 0], ['yellow', 2, 0],
  ['red', 0, 1, 260, 300], ['red', 1, 1, 420, 420], ['red', 2, 1, 560, 500],
  ['red', 0.5, 2, 330, -380], ['red', 1.5, 2, 640, 640],
]
const HIT = 0.75 // seconds until the chick arrives

// The chick flies into a tower, every time the tower scrolls into view.
export default function Knockdown() {
  const ref = useRef(null)
  const play = useInView(ref, { amount: 0.6 }) ? 'hit' : 'stand'
  return (
    <div className="knockdown" ref={ref} aria-hidden="true">
      <div className="tower">
        {BLOCKS.map(([pic, col, row, dx, spin], i) => (
          <motion.img
            key={i}
            src={`images/capy-${pic}.webp`}
            alt=""
            width="240"
            height="206"
            style={{ left: `${col * 31}%`, bottom: `${row * 29}%` }}
            initial={false}
            animate={play}
            variants={dx ? {
              stand: { x: 0, y: 0, rotate: 0, opacity: 1, transition: { duration: 0 } },
              hit: {
                x: [0, dx * 0.55, dx], y: [0, -130 - row * 40, 420], rotate: [0, spin / 2, spin], opacity: [1, 1, 0],
                transition: { duration: 1.25, delay: HIT + i * 0.02, times: [0, 0.42, 1], ease: ['easeOut', 'easeIn'], opacity: { duration: 0.2, delay: HIT + 1.05 } },
              },
            } : {
              stand: { y: 0, rotate: 0, transition: { duration: 0 } },
              hit: {
                y: [0, 0, -34, 0, -20, 0], rotate: [0, 7, -5, 4, 0, 0],
                transition: { duration: 1.6, delay: HIT + i * 0.09, times: [0, 0.2, 0.45, 0.65, 0.82, 1] },
              },
            }}
          />
        ))}
        <motion.img
          className="flyer"
          src="images/capy-chick.webp"
          alt=""
          width="360"
          height="289"
          initial={false}
          animate={play}
          variants={{
            stand: { x: -900, y: '50%', rotate: -30, transition: { duration: 0 } },
            hit: {
              x: [-900, 0, -110], y: ['50%', '-15%', '94%'], rotate: [-30, 20, -14],
              transition: { duration: HIT + 0.65, times: [0, 0.54, 1], ease: ['linear', 'easeOut'] },
            },
          }}
        />
      </div>
    </div>
  )
}
