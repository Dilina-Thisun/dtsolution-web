import { useState } from 'react'
import { SITE } from '../data/site.js'

export default function Contact() {
  const [sent, setSent] = useState(false)
  // No backend needed: opens WhatsApp with the message pre-filled (and mailto as a fallback link)
  const submit = (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    const text = `Hi DT Solution,%0AName: ${encodeURIComponent(d.name)}%0AEmail: ${encodeURIComponent(d.email)}%0AService: ${encodeURIComponent(d.service)}%0A${encodeURIComponent(d.msg)}`
    window.open(`${SITE.wa}?text=${text}`, '_blank')
    setSent(true)
  }
  return (
    <section className="page wide">
      <h2>Get In Touch</h2><p className="lead">Ready to bring your ideas to life?</p>
      <div className="two">
        <div className="card info">
          <h3>Contact Information</h3>
          <p><b>Phone</b><br /><a href={'tel:' + SITE.phone.replace(/\s/g, '')}>{SITE.phone}</a></p>
          <p><b>Email</b><br /><a href={'mailto:' + SITE.email}>{SITE.email}</a></p>
          <p><b>Location</b><br />{SITE.place}</p>
          <a className="btn" href={SITE.wa} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        </div>
        {sent ? <div className="card"><h3>Thank you!</h3><p>WhatsApp opened with your message. Press send there and we'll reply soon. You can also <a href={'mailto:' + SITE.email}>email us</a>.</p></div> : (
          <form onSubmit={submit}>
            <label>Name<input required name="name" autoComplete="name" /></label>
            <label>Email<input required type="email" name="email" autoComplete="email" /></label>
            <label>Service<select name="service"><option>Web Development</option><option>Software Systems</option><option>Mobile App</option><option>IoT Solutions</option><option>UI/UX Design</option><option>Digital Marketing</option></select></label>
            <label>Message<textarea required name="msg" rows="4" /></label>
            <button className="btn" type="submit">Send Message</button>
          </form>
        )}
      </div>
    </section>
  )
}
