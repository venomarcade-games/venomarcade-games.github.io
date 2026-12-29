export const EMAIL = 'venomacade.support@gmail.com'

export const mailText = ({ name, message }) => `${message.trim()}\n\n${name.trim()}`

// Line breaks in a mailto link must be CR LF (RFC 6068).
export const mailLink = (form) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(form.topic)}&body=${encodeURIComponent(mailText(form).replace(/\r?\n/g, '\r\n'))}`
