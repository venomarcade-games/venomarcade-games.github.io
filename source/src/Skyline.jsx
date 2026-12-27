// Arcade bricks that drop in and pile up into the skyline under the hero.
const HEIGHTS = [1, 2, 1, 3, 2, 1, 1, 2, 4, 2, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 2, 3, 4, 2, 1]
const COLUMNS = 56 // enough for a window 2,688 pixels wide
const colour = (c, r) => ['y', '', 'b', '', '', 'r', '', '', 'g', '', ''][(c * 7 + r * 5) % 11]

export default function Skyline() {
  return (
    <div className="skyline" aria-hidden="true">
      {Array.from({ length: COLUMNS }, (_, c) => (
        <div key={c}>
          {Array.from({ length: HEIGHTS[c % HEIGHTS.length] }, (_, r) => (
            <i key={r} className={colour(c, r)} style={{ animationDelay: `${(0.25 + ((c * 13) % 17) * 0.05 + r * 0.22).toFixed(2)}s` }} />
          ))}
        </div>
      ))}
    </div>
  )
}
