import { useState } from 'react'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'
import { motion } from 'motion/react'
import { games } from './games.js'
import { EMAIL } from './mailto.js'

/** Fades a block in once, when it scrolls into view. The only motion most of the site uses. */
export const Reveal = ({ delay = 0, ...rest }) => (
  <motion.div
    initial={{ y: 24, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    {...rest}
  />
)

export const StoreButton = ({ game, short, ...rest }) => game.store
  ? <Button href={game.store} {...rest}>Get it on Google Play</Button>
  : <span className="soon">{short ? 'Coming soon' : 'Coming soon to Google Play'}</span>

export function Header({ home }) {
  const [open, setOpen] = useState(false)
  const to = (id) => (home ? `#${id}` : `./#${id}`)
  return (
    <Navbar as="header" expand="md" sticky="top" expanded={open} onToggle={setOpen}>
      <Container>
        <Navbar.Brand href={home ? '#top' : './'}>
          <img src="images/logo-mark.webp" alt="" width="60" height="40" />
          VenomArcade <span>Games</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="menu" label="Menu" />
        <Navbar.Collapse id="menu">
          <Nav className="ms-auto" onClick={() => setOpen(false)}>
            <Nav.Link href={to('games')}>Games</Nav.Link>
            <Nav.Link href={to('about')}>About</Nav.Link>
            <Nav.Link href={to('contact')}>Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export function Footer({ home }) {
  const to = (id) => (home ? `#${id}` : `./#${id}`)
  return (
    <footer>
      <Container>
        <div className="foot-top">
          <a className="foot-brand" href={home ? '#top' : './'}>
            <img src="images/venomarcade-icon.png" alt="" width="44" height="44" />
            VenomArcade Games
          </a>
          <nav aria-label="Footer">
            {games.map((g) => <a key={g.id} href={`${g.page}.html`}>{g.name}</a>)}
            <a href={to('about')}>About</a>
            <a href={to('contact')}>Contact</a>
          </nav>
        </div>
        <div className="foot-end">
          <span>© 2026 VenomArcade Games</span>
          <span><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href="privacy-policy.html">Privacy Policy</a></span>
        </div>
        <p className="credits">
          Google Play is a trademark of Google LLC. The baby capybara in Capy Smash is based on “Chibi Capybara” by{' '}
          <a href="https://sketchfab.com/oscarfontaine">Oscar Fontaine</a>,{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, modified.
        </p>
      </Container>
    </footer>
  )
}
