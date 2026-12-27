import { useState } from 'react'
import { Button, Col, Container, Form, Row } from 'react-bootstrap'
import { games } from './games.js'
import { EMAIL, mailLink, mailText } from './mailto.js'

function CopyButton({ text, children }) {
  const [label, setLabel] = useState(children)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setLabel('Copied')
    } catch {
      setLabel('Could not copy')
    }
    setTimeout(() => setLabel(children), 2000)
  }
  return <button type="button" className="copy" onClick={copy} aria-live="polite">{label}</button>
}

// The site has no server and sends no visitor data anywhere: the form writes
// the email and hands it to the visitor's own email app.
export default function Contact() {
  const [form, setForm] = useState({ name: '', topic: games[0].name, message: '' })
  const [checked, setChecked] = useState(false)
  const [opened, setOpened] = useState(false)
  const set = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setOpened(false) }

  const submit = (e) => {
    e.preventDefault()
    setChecked(true)
    if (!form.name.trim() || !form.message.trim()) {
      e.currentTarget.elements[form.name.trim() ? 'message' : 'name'].focus()
      return
    }
    window.location.href = mailLink(form)
    setOpened(true)
  }

  return (
    <section id="contact" className="contact">
      <Container>
        <Row className="gy-5">
          <Col lg={5}>
            <h2>Say hello</h2>
            <p className="lead">Found a bug, have an idea, or just want to tell us which level got you stuck? We read every message.</p>
            <p className="mail">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <CopyButton text={EMAIL}>Copy</CopyButton>
            </p>
          </Col>
          <Col lg={{ span: 6, offset: 1 }}>
            <Form noValidate onSubmit={submit} className="card-form">
              <Row className="g-3">
                <Form.Group as={Col} sm={6} controlId="name">
                  <Form.Label>Your name</Form.Label>
                  <Form.Control name="name" autoComplete="name" value={form.name} onChange={set} isInvalid={checked && !form.name.trim()} />
                  <Form.Control.Feedback type="invalid">Tell us what to call you.</Form.Control.Feedback>
                </Form.Group>
                <Form.Group as={Col} sm={6} controlId="topic">
                  <Form.Label>About</Form.Label>
                  <Form.Select name="topic" value={form.topic} onChange={set}>
                    {games.map((g) => <option key={g.id}>{g.name}</option>)}
                    <option>Something else</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group as={Col} xs={12} controlId="message">
                  <Form.Label>Message</Form.Label>
                  <Form.Control as="textarea" rows={5} name="message" value={form.message} onChange={set} isInvalid={checked && !form.message.trim()} />
                  <Form.Control.Feedback type="invalid">Write a few words first.</Form.Control.Feedback>
                </Form.Group>
              </Row>
              <Button type="submit" className="mt-4">Write email</Button>
              <div className="note" role="status">
                {opened ? (
                  <>
                    Your email app should be open with the message ready to send. If nothing happened,{' '}
                    <CopyButton text={mailText(form)}>copy the message</CopyButton> and send it to {EMAIL}.
                  </>
                ) : 'Opens your email app with the message ready to send.'}
              </div>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
