import { useState } from 'react'
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight, CheckCircle2, Facebook, Instagram } from 'lucide-react'
import { SITE, waLink } from '../data/site.js'

const SERVICES_LIST = [
  'Web Development',
  'Billing & POS Software',
  'Custom Management System',
  'Mobile App Development',
  'IoT & Embedded Solutions',
  'UI/UX & Brand Design',
  'Digital Marketing & SEO',
]

const BUDGET_LIST = [
  'Not sure yet',
  'Under Rs. 75,000',
  'Rs. 75,000 – 150,000',
  'Rs. 150,000 – 300,000',
  'Rs. 300,000+',
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [lastMailHref, setLastMailHref] = useState(SITE.emailHref)

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    const lines = [
      'Hi DT SOLUTION,',
      `Name: ${data.name}`,
      `Email / Phone: ${data.contact}`,
      `Service: ${data.service}`,
      `Estimated Budget: ${data.budget}`,
      '',
      `Project Details: ${data.message}`,
    ]
    const body = lines.join('\n')
    window.open(waLink(body), '_blank', 'noopener,noreferrer')
    setLastMailHref(
      `mailto:${SITE.email}?subject=${encodeURIComponent(`Project Inquiry: ${data.service} — ${data.name}`)}&body=${encodeURIComponent(body)}`
    )
    setSubmitted(true)
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Contact Us</div>
          <h1>Let&apos;s build something smart together</h1>
          <p className="lead">
            Have an idea, need a quote, or want to upgrade your existing system? Reach out on WhatsApp,
            call us directly, or send your requirements below.
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="contact-grid">
            <aside className="contact-info-card">
              <h2>Direct Contact</h2>
              <p>Fastest response is via WhatsApp or phone call.</p>

              <div className="contact-items">
                <a className="contact-item" href={SITE.phoneHref}>
                  <div className="contact-item__icon"><Phone /></div>
                  <div>
                    <small>Phone / WhatsApp</small>
                    <strong>{SITE.phone}</strong>
                  </div>
                </a>

                <a className="contact-item" href={SITE.emailHref}>
                  <div className="contact-item__icon"><Mail /></div>
                  <div>
                    <small>Email</small>
                    <strong>{SITE.email}</strong>
                  </div>
                </a>

                <div className="contact-item">
                  <div className="contact-item__icon"><MapPin /></div>
                  <div>
                    <small>Location</small>
                    <strong>{SITE.place}</strong>
                  </div>
                </div>
              </div>

              <a
                className="btn btn--primary btn--block"
                href={waLink('Hi DT SOLUTION, I would like to discuss my project.')}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle />
                Chat on WhatsApp
              </a>

              <div style={{ display: 'flex', gap: '0.65rem', marginTop: '1rem' }}>
                <a className="btn btn--glass btn--sm btn--block" href={SITE.fb} target="_blank" rel="noreferrer">
                  <Facebook size={16} />
                  Facebook
                </a>
                <a className="btn btn--glass btn--sm btn--block" href={SITE.ig} target="_blank" rel="noreferrer">
                  <Instagram size={16} />
                  Instagram
                </a>
              </div>
            </aside>

            <div className="contact-form-card">
              <h2>Start a Project Inquiry</h2>
              <p>Fill out the details below—your message opens directly in WhatsApp ready to send.</p>

              {submitted ? (
                <div className="form-success">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <CheckCircle2 color="#059669" />
                    <h3>WhatsApp opened with your inquiry!</h3>
                  </div>
                  <p>
                    Press send in WhatsApp and our team will reply shortly. Prefer email? You can also send the same
                    details straight to <strong>{SITE.email}</strong>.
                  </p>
                  <div style={{ marginTop: '1.25rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <a className="btn btn--dark btn--sm" href={lastMailHref}>
                      Send via Email
                      <ArrowUpRight />
                    </a>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="name">Your Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Kasun Perera"
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="contact">Email or Phone Number</label>
                      <input
                        id="contact"
                        name="contact"
                        type="text"
                        required
                        placeholder="e.g. 077 123 4567"
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="service">Service Needed</label>
                      <select id="service" name="service" defaultValue={SERVICES_LIST[0]}>
                        {SERVICES_LIST.map((svc) => (
                          <option key={svc} value={svc}>{svc}</option>
                        ))}
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="budget">Estimated Budget (Optional)</label>
                      <select id="budget" name="budget" defaultValue={BUDGET_LIST[0]}>
                        {BUDGET_LIST.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>

                    <div className="field field--full">
                      <label htmlFor="message">Tell us about your project</label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        placeholder="Briefly describe your business, required features, or target timeline..."
                      />
                    </div>

                    <div className="field field--full">
                      <button className="btn btn--primary btn--block" type="submit">
                        Send Inquiry via WhatsApp
                        <ArrowUpRight />
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="map-wrap">
            <iframe
              title="DT SOLUTION location — Weliweriya, Sri Lanka"
              src={SITE.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  )
}
