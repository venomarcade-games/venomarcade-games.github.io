import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const SIZE = 4
// Each word is a swipe through neighbouring cells, as [row, column].
const WORDS = [
  ['REEF', [[3, 0], [3, 1], [3, 2], [3, 3]]],
  ['WHALE', [[1, 0], [2, 0], [2, 1], [2, 2], [2, 3]]],
  ['OCTOPUS', [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [1, 2], [1, 1]]],
]
const STEP = 0.13 // seconds per letter
const TILES = []
let clock = 0.6
for (const [word, path] of WORDS) {
  const done = clock + word.length * STEP + 0.25
  path.forEach(([row, col], i) => TILES.push({ letter: word[i], row, col, swiped: clock + i * STEP, lifted: done + i * 0.05 }))
  clock = done + 0.75
}
const FOUND = clock - 0.2

// A board that solves itself, every time it scrolls into view.
export default function WordBoard() {
  const ref = useRef(null)
  const play = useInView(ref, { amount: 0.5 }) ? 'solve' : 'full'
  return (
    <div className="wordboard" ref={ref} aria-hidden="true">
      <motion.div
        className="wordboard-frame"
        initial={false}
        animate={play}
        variants={{
          full: { scale: 1, rotate: 0, transition: { duration: 0 } },
          solve: { scale: [1, 1.09, 1], rotate: [0, -3, 3, 0], transition: { duration: 0.7, delay: FOUND } },
        }}
      >
        <img src="images/word-picture.webp" alt="" width="560" height="560" loading="lazy" />
        {TILES.map(({ row, col, lifted }) => ( // hides its piece of the picture until the tile is gone
          <motion.u
            key={`${row}${col}`}
            style={{ left: `${(col * 100) / SIZE}%`, top: `${(row * 100) / SIZE}%` }}
            initial={false}
            animate={play}
            variants={{ full: { opacity: 1, transition: { duration: 0 } }, solve: { opacity: 0, transition: { duration: 0.35, delay: lifted + 0.1 } } }}
          />
        ))}
        {TILES.map(({ letter, row, col, swiped, lifted }) => (
          <motion.span
            key={`${row}${col}`}
            className="tile"
            style={{ left: `${(col * 100) / SIZE}%`, top: `${(row * 100) / SIZE}%` }}
            initial={false}
            animate={play}
            variants={{
              full: { y: 0, rotate: 0, scale: 1, opacity: 1, transition: { duration: 0 } },
              solve: {
                y: -150, rotate: col < 2 ? -40 : 40, scale: 1.25, opacity: 0,
                transition: { duration: 0.6, delay: lifted, ease: 'easeIn' },
              },
            }}
          >
            <motion.i
              variants={{ full: { opacity: 0, transition: { duration: 0 } }, solve: { opacity: 1, transition: { duration: 0.1, delay: swiped } } }}
            />
            <b>{letter}</b>
          </motion.span>
        ))}
      </motion.div>
    </div>
  )
}
