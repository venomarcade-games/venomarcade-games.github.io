import { Col, Container, Row } from 'react-bootstrap'
import Knockdown from './Knockdown.jsx'
import { Reveal, StoreButton } from './Layout.jsx'
import WordBoard from './WordBoard.jsx'
import { games } from './games.js'

const DEMOS = {
  word: [WordBoard, 'Swipe a word and its tiles lift away. Clear them all to find the picture.'],
  capy: [Knockdown, 'Knock the red blocks down and let the happy ones stay.'],
}

export default function GamePage({ game }) {
  const [Demo, caption] = DEMOS[game.id] ?? []
  const [logoW, logoH] = game.logo.size
  return (
    <main>
      <section className="game-hero" style={{ background: game.tint }}>
        <Container>
          <Row className="align-items-center gy-5">
            <Col lg={5}>
              <h1><img src={game.logo.src} alt={game.name} width={logoW} height={logoH} /></h1>
              <p className="lead">{game.text}</p>
              <StoreButton game={game} />
              <dl>
                <div><dt>Genre</dt><dd>{game.genre}</dd></div>
                <div><dt>Platform</dt><dd>Android</dd></div>
                <div><dt>Price</dt><dd>{game.price}</dd></div>
              </dl>
            </Col>
            <Col lg={{ span: 6, offset: 1 }}>
              <div className="screens">
                {game.screens.map((s, i) => <img key={s} src={s} alt={`${game.name}, screenshot ${i + 1}`} width="540" height="960" />)}
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <section className="principles">
        <Container>
          <Row className="gy-4 gx-lg-5">
            {game.features.map(([title, text]) => <Col key={title} md={4}><h2>{title}</h2><p>{text}</p></Col>)}
          </Row>
        </Container>
      </section>
      {Demo && (
        <section className="demo">
          <Container>
            <div className="demo-box" style={{ background: game.tint }}>
              <div><h2>How it plays</h2><p className="lead">{caption}</p></div>
              <Demo />
            </div>
          </Container>
        </section>
      )}
      <section className="games others">
        <Container>
          <Reveal className="section-head"><h2>More from us</h2></Reveal>
          <Row className="g-4 justify-content-center">
            {games.filter((g) => g !== game).map((g) => (
              <Col key={g.id} md={6} lg={5}>
                <a className="mini" href={`${g.page}.html`}>
                  <img src={g.icon} alt="" width="84" height="84" loading="lazy" />
                  <span><b>{g.name}</b>{g.line}</span>
                </a>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </main>
  )
}
