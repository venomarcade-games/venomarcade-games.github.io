import { useEffect, useRef, useState } from 'react'
import { Button, Col, Container, Nav, Navbar, Row } from 'react-bootstrap'
import { MotionConfig, motion, useScroll, useSpring, useTransform } from 'motion/react'
import Contact from './Contact.jsx'
import Knockdown from './Knockdown.jsx'
import Mascot from './Mascot.jsx'
import Skyline from './Skyline.jsx'
import WordBoard from './WordBoard.jsx'
import { games } from './games.js'
import { EMAIL } from './mailto.js'
import { usePointer } from './pointer.js'

const pop = { type: 'spring', stiffness: 160, damping: 15 }
const rise = (delay = 0) => ({
  initial: { y: 50, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true, amount: 0.2 },
  transition: { ...pop, delay },
})

const Brand = () => (
  <>
    <img src="images/venomarcade-icon.png" alt="" width="44" height="44" />
    <span>VenomArcade <small>Games</small></span>
  </>
)

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 })
  return (
    <Navbar as="header" expand="md" sticky="top" expanded={open} onToggle={setOpen} className={scrolled || open ? 'scrolled' : ''}>
      <Container>
        <Navbar.Brand href="#top"><Brand /></Navbar.Brand>
        <Navbar.Toggle aria-controls="menu" label="Menu" />
        <Navbar.Collapse id="menu">
          <Nav className="ms-auto" onClick={() => setOpen(false)}>
            <Nav.Link href="#games">Games</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
      <motion.div className="progress-line" style={{ scaleX }} aria-hidden="true" />
    </Navbar>
  )
}

// [picture, left %, top %, width, depth]: a higher depth moves more
const FLOATERS = [
  ['treat-donut', 51, 12, 78, 34], ['capy-red', 91, 58, 104, -46], ['treat-cupcake', 45, 66, 84, -30],
  ['capy-chick', 88, 10, 96, 52], ['treat-lollipop', 3, 8, 66, 40], ['capy-teal', 30, 78, 70, -24],
]

function Floater({ item: [pic, left, top, width, depth], x, y, i }) {
  const mx = useTransform(x, (v) => v * depth)
  const my = useTransform(y, (v) => v * depth)
  return (
    <motion.div className={`floater floater-${i}`} style={{ left: `${left}%`, top: `${top}%`, width, x: mx, y: my }}>
      <motion.img
        src={`images/${pic}.webp`}
        alt=""
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 130, damping: 11, delay: 0.9 + i * 0.1 }}
      />
    </motion.div>
  )
}

const Word = ({ children, i }) => (
  <motion.span
    className="word"
    initial={{ y: -420, rotate: i % 2 ? 24 : -24 }}
    animate={{ y: 0, rotate: 0 }}
    transition={{ type: 'spring', stiffness: 150, damping: 14, delay: 0.1 + i * 0.09 }}
  >
    {children}
  </motion.span>
)

function Hero() {
  const [x, y] = usePointer()
  return (
    <section className="hero">
      <div className="floaters" aria-hidden="true">
        {FLOATERS.map((item, i) => <Floater key={item[0]} item={item} x={x} y={y} i={i} />)}
      </div>
      <Container>
        <Row className="align-items-center gy-4">
          <Col lg={6}>
            <h1>
              <Word i={0}>Small</Word> <Word i={1}>games,</Word><br />
              <em><Word i={2}>made</Word> <Word i={3}>with</Word> <Word i={4}>care.</Word></em>
            </h1>
            <motion.p className="lead" initial={{ x: -80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ ...pop, delay: 0.6 }}>
              We're an independent studio making casual mobile games that are easy to pick up and hard to put down.
            </motion.p>
            <motion.div className="actions" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ ...pop, delay: 0.75 }}>
              <Button href="#games">See our games</Button>
              <Button href="#contact" variant="secondary">Say hello</Button>
            </motion.div>
          </Col>
          <Col lg={6}><Mascot x={x} y={y} /></Col>
        </Row>
      </Container>
      <Skyline />
    </section>
  )
}

const BAND = [['Tap', 'treat-cupcake'], ['Match', 'treat-macaron'], ['Swipe', 'word-octopus'], ['Aim', 'capy-chick'], ['Smash', 'capy-red']]

function Band() {
  return (
    <div className="band" aria-hidden="true">
      <div>
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <span key={n}>{BAND.map(([word, pic]) => <b key={word}>{word}<img src={`images/${pic}.webp`} alt="" /></b>)}</span>
        ))}
      </div>
    </div>
  )
}

// Things drifting behind a game: [left %, seconds, delay, width], and a picture for each.
const DRIFT = [
  [4, 13, -2, 62], [15, 17, -9, 48], [27, 15, -5, 54], [39, 19, -14, 50], [50, 14, -11, 60],
  [62, 18, -3, 46], [74, 16, -8, 52], [86, 13, -6, 62], [95, 18, -15, 46],
]
const DRIFTING = {
  sweet: ['treat-cupcake', 'treat-donut', 'treat-macaron', 'treat-lollipop', 'treat-croissant', 'treat-cookie', 'treat-icecream', 'treat-donut', 'treat-cupcake'],
  word: ['word-balloon', 'word-tile', 'word-rocket', 'word-tile', 'word-balloon', 'word-tile', 'word-balloon', 'word-tile', 'word-rocket'],
}

function Game({ game, flip }) {
  const phones = useRef(null)
  const [px, py] = usePointer()
  const { scrollYProgress } = useScroll({ target: phones, offset: ['start end', 'center center'] })
  const open = useSpring(scrollYProgress, { stiffness: 110, damping: 20 })
  // closed: a stack lying back; open: standing, fanned out
  const lie = useTransform(open, [0, 1], [48, 0])
  const size = useTransform(open, [0, 1], [0.72, 1])
  const leftX = useTransform(open, [0, 1], ['62%', '0%'])
  const rightX = useTransform(open, [0, 1], ['-62%', '0%'])
  const leftTurn = useTransform(open, [0, 1], [-70, 20])
  const rightTurn = useTransform(open, [0, 1], [70, -20])
  const tiltY = useTransform(px, [-1, 1], [-14, 14])
  const tiltX = useTransform(py, [-1, 1], [9, -9])
  const [logoW, logoH] = game.logoSize
  const [friendW, friendH] = game.friend.size

  return (
    <article id={game.id} className={`game game-${game.id}`}>
      {DRIFTING[game.id] && (
        <div className="rain" aria-hidden="true">
          {DRIFT.map(([left, time, delay, width], i) => (
            <img key={i} src={`images/${DRIFTING[game.id][i]}.webp`} alt="" loading="lazy" style={{ left: `${left}%`, width, animationDuration: `${time}s`, animationDelay: `${delay}s` }} />
          ))}
        </div>
      )}
      <Container>
        <Row className="align-items-center gy-5">
          <Col lg={5} className={flip ? 'order-lg-2 offset-lg-1' : ''}>
            <motion.h3
              initial={{ scale: 0.3, rotate: -14, opacity: 0 }}
              whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: 'spring', stiffness: 170, damping: 10 }}
            >
              <img src={game.logo} alt={game.name} width={logoW} height={logoH} loading="lazy" />
            </motion.h3>
            <motion.p className="lead" {...rise(0.05)}>{game.text}</motion.p>
            <ul>{game.points.map((p, i) => <motion.li key={p} {...rise(0.1 + i * 0.08)}>{p}</motion.li>)}</ul>
            <motion.div {...rise(0.3)}>
              {game.store
                ? <Button href={game.store}>Get it on Google Play</Button>
                : <span className="soon">Coming soon to Google Play</span>}
            </motion.div>
          </Col>
          <Col lg={flip ? 6 : { span: 6, offset: 1 }}>
            <motion.div className="phones" ref={phones} initial="away" whileInView="here" viewport={{ once: true, amount: 0.45 }}>
              <motion.div className="tilt" style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1100 }}>
                <motion.div className="phone phone-l" style={{ x: leftX, rotateX: lie, rotateY: leftTurn, scale: size, transformPerspective: 1100 }}>
                  <img src={game.screens[0]} alt="" loading="lazy" />
                </motion.div>
                <motion.div className="phone phone-r" style={{ x: rightX, rotateX: lie, rotateY: rightTurn, scale: size, transformPerspective: 1100 }}>
                  <img src={game.screens[2]} alt="" loading="lazy" />
                </motion.div>
                <motion.div className="phone phone-m" style={{ rotateX: lie, scale: size, transformPerspective: 1100 }}>
                  <img src={game.screens[1]} alt={`${game.name} on a phone`} loading="lazy" />
                </motion.div>
              </motion.div>
              <motion.div
                className="friend"
                variants={{ away: { y: 260, scale: 0.4, rotate: 30, opacity: 0 }, here: { y: 0, scale: 1, rotate: 0, opacity: 1 } }}
                transition={{ type: 'spring', stiffness: 150, damping: 11 }}
              >
                <motion.img
                  src={game.friend.src}
                  alt=""
                  width={friendW}
                  height={friendH}
                  loading="lazy"
                  whileHover={{ y: [0, -40, 0], rotate: [0, -8, 8, 0] }}
                  transition={{ duration: 0.6 }}
                />
              </motion.div>
            </motion.div>
          </Col>
        </Row>
      </Container>
      {game.id === 'word' && <WordBoard />}
      {game.id === 'capy' && <Knockdown />}
    </article>
  )
}

const promises = [
  ['One finger is enough', 'Tap a treat, swipe a word, or pull back and let go. You learn the rest while you play.'],
  ['Short levels', 'They fit a bus ride or a coffee break, and you can stop whenever you like.'],
  ['No account needed', 'Our games are free to download and supported by ads. Your progress is saved on your phone.'],
]

function About() {
  return (
    <section id="about" className="about">
      <Container>
        <Row className="gy-5">
          <Col lg={5}>
            <motion.h2 {...rise()}>Easy to start, every time</motion.h2>
            <motion.p className="lead" {...rise(0.08)}>
              VenomArcade Games is a small independent studio. We like cheerful art, clear rules, and puzzles that make you think just enough.
            </motion.p>
          </Col>
          <Col lg={{ span: 6, offset: 1 }}>
            <dl>
              {promises.map(([title, text], i) => (
                <motion.div
                  key={title}
                  initial={{ x: 160, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ ...pop, delay: i * 0.1 }}
                >
                  <dt>{title}</dt>
                  <dd>{text}</dd>
                </motion.div>
              ))}
            </dl>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <Container>
        <Row className="gy-4">
          <Col md={6}>
            <a className="navbar-brand" href="#top"><Brand /></a>
            <p>Small games, made with care.</p>
          </Col>
          <Col xs={6} md={3}>
            <h2>Games</h2>
            <ul>{games.map((g) => <li key={g.id}><a href={`#${g.id}`}>{g.name}</a></li>)}</ul>
          </Col>
          <Col xs={6} md={3}>
            <h2>Studio</h2>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href={`mailto:${EMAIL}`}>Email us</a></li>
              <li><a href="privacy-policy.html">Privacy Policy</a></li>
            </ul>
          </Col>
        </Row>
        <div className="legal">
          <p>© 2026 VenomArcade Games. Google Play is a trademark of Google LLC.</p>
          <p>
            Capy Smash: the baby capybara is based on “Chibi Capybara” by{' '}
            <a href="https://sketchfab.com/oscarfontaine">Oscar Fontaine</a>,{' '}
            <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, modified.
          </p>
        </div>
      </Container>
    </footer>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" />
      <Header />
      <main>
        <Hero />
        <Band />
        <section id="games" className="games">
          <Container>
            <motion.h2 {...rise()}>Our games</motion.h2>
            <p className="lead">One to play now, two on the way.</p>
          </Container>
          {games.map((g, i) => <Game key={g.id} game={g} flip={i % 2 === 1} />)}
        </section>
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
