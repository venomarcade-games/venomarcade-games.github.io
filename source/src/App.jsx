import { MotionConfig } from 'motion/react'
import GamePage from './GamePage.jsx'
import Home from './Home.jsx'
import { Footer, Header } from './Layout.jsx'
import { games } from './games.js'

/** page: 'home', or the page name of a game. */
export default function App({ page = 'home' }) {
  const game = games.find((g) => g.page === page)
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" />
      <Header home={!game} />
      {game ? <GamePage game={game} /> : <Home />}
      <Footer home={!game} />
    </MotionConfig>
  )
}
