import { Button, Col, Container, Row } from 'react-bootstrap'
import { motion } from 'motion/react'
import Contact from './Contact.jsx'
import { Reveal, StoreButton } from './Layout.jsx'
import { games } from './games.js'

// The studio's characters standing together: [picture, width, height, class]
const CAST = [
  ['word-octopus', 520, 450, 'octopus'],
  ['sweet-mascot', 480, 610, 'cupcake'],
  ['capy-capy', 620, 985, 'capy'],
  ['word-penguin', 460, 491, 'penguin'],
  ['capy-chick', 360, 289, 'chick'],
]

function Hero() {
  return (
    <section className="hero">
      <Container>
        <h1>Small games, made with care.</h1>
        <p>We are an independent studio making casual puzzle games for mobile.</p>
        <Button href="#games">See our games</Button>
      </Container>
      <div className="cast" aria-hidden="true">
        {CAST.map(([name, w, h, cls], i) => (
          <motion.img
            key={name}
            className={cls}
            src={`images/${name}.webp`}
            alt=""
            width={w}
            height={h}
            initial={{ y: 24 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 * i, ease: 'easeOut' }}
          />
        ))}
      </div>
    </section>
  )
}

const Card = ({ game }) => (
  <article className="game-card">
    <a href={`${game.page}.html`} aria-label={game.name} tabIndex={-1}>
      <img src={game.art} alt="" width="1024" height="500" loading="lazy" />
    </a>
    <div className="card-body">
      <h3><a href={`${game.page}.html`}>{game.name}</a></h3>
      <p>{game.line}</p>
      <div className="card-end">
        <StoreButton game={game} short size="sm" />
        <a className="more" href={`${game.page}.html`}>Learn more<span className="visually-hidden"> about {game.name}</span></a>
      </div>
    </div>
  </article>
)

const PRINCIPLES = [
  ['Easy to start', 'You learn our games by playing them. One finger is all you need.'],
  ['Short levels', 'A level fits a bus ride or a coffee break, and you can stop whenever you like.'],
  ['No sign-up', 'Download and play. No account is needed, and your progress is saved on your phone.'],
]

export default function Home() {
  return (
    <main>
      <Hero />
      <section id="about" className="about">
        <Container>
          <Row className="align-items-center gy-5">
            <Col lg={5}>
              <Reveal className="about-art"><img src="images/logo-mark.webp" alt="The VenomArcade mascot: a smiling letter V with a game controller" width="830" height="552" loading="lazy" /></Reveal>
            </Col>
            <Col lg={{ span: 6, offset: 1 }}>
              <Reveal>
                <h2>About us</h2>
                <p className="lead">VenomArcade Games is a small independent studio. We make puzzle games with cheerful art and clear rules.</p>
                <p className="lead">Sweet Tiles is out now on Google Play, and two more games are on the way.</p>
                <Button href="#contact">Get in touch</Button>
              </Reveal>
            </Col>
          </Row>
        </Container>
      </section>
      <section id="games" className="games">
        <Container>
          <Reveal className="section-head">
            <h2>Our games</h2>
            <p className="lead">Free to download on Android.</p>
          </Reveal>
          <Row className="g-4">
            {games.map((g, i) => <Col key={g.id} lg={4} md={6}><Reveal delay={i * 0.08} className="h-100"><Card game={g} /></Reveal></Col>)}
          </Row>
        </Container>
      </section>
      <section className="principles">
        <Container>
          <Reveal className="section-head"><h2>How we make games</h2></Reveal>
          <Row className="gy-4 gx-lg-5">
            {PRINCIPLES.map(([title, text]) => <Col key={title} md={4}><h3>{title}</h3><p>{text}</p></Col>)}
          </Row>
        </Container>
      </section>
      <Contact />
    </main>
  )
}
