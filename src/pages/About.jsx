import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Instagram, ArrowUpRight, ShieldCheck, Zap, Headphones, Code2 } from 'lucide-react'
import { SITE, PROCESS_STEPS, TECH_STACK, asset, waLink } from '../data/site.js'

const VALUES = [
  {
    icon: Zap,
    title: 'Fast & Practical Delivery',
    desc: 'Focused engineering cycles with regular milestone demos so you see real progress every week.',
  },
  {
    icon: ShieldCheck,
    title: 'Built to Be Reliable',
    desc: 'Clean code, role-based access, backup options, and tested workflows ready for everyday business use.',
  },
  {
    icon: Code2,
    title: 'Modern Tech Stack',
    desc: 'We pick proven frameworks—React, Node.js, Laravel, Flutter, Firebase, and ESP32—for long-term maintainability.',
  },
  {
    icon: Headphones,
    title: 'Direct Local Support',
    desc: 'Talk directly with the engineer who built your system. On-site training and ongoing support across Sri Lanka.',
  },
]

export default function About() {
  const [photoMissing, setPhotoMissing] = useState(false)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">About DT SOLUTION</div>
          <h1>Engineering software that empowers real businesses</h1>
          <p className="lead">
            Founded in {SITE.shortPlace}, {SITE.name} partners with startups, shops, service centers,
            and growing enterprises to turn manual processes into reliable digital products.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-split">
            <div className="about-copy">
              <div className="eyebrow">Our Story</div>
              <h2 className="h2" style={{ marginBottom: '1.25rem' }}>
                {SITE.tagline}
              </h2>
              <p>
                {SITE.name} is an IT company specializing in web development, POS &amp; billing software,
                custom management systems, mobile app development, UI/UX design, and IoT solutions.
              </p>
              <p>
                Too many growing businesses struggle with slow legacy tools, scattered Excel sheets,
                or expensive software that does not match local workflows. Our mission is to close that gap
                with clean, tailor-made systems that feel effortless to use and remain affordable in LKR.
              </p>
              <p>
                We handle the full lifecycle—requirement discovery, UI design, clean architecture,
                deployment, staff training, and post-launch maintenance—so you gain a long-term technology
                partner, not just a one-off vendor.
              </p>
              <div style={{ marginTop: '1.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Link className="btn btn--primary" to="/projects">
                  Explore Our Work
                </Link>
                <a
                  className="btn btn--outline"
                  href={waLink('Hi DT SOLUTION, I would like to learn more about working with you.')}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp
                  <ArrowUpRight />
                </a>
              </div>
            </div>

            <aside className="founder-card">
              <div className="founder-avatar">
                {!photoMissing ? (
                  <img
                    src={asset('images/dilina.jpg')}
                    alt={SITE.founder}
                    onError={() => setPhotoMissing(true)}
                  />
                ) : (
                  <span aria-hidden="true">DT</span>
                )}
              </div>
              <h3>{SITE.founder}</h3>
              <p className="founder-role">{SITE.founderRole}</p>
              <p className="founder-quote">
                &ldquo;We don&apos;t just write code—we build dependable digital systems that save time,
                reduce mistakes, and help every client move forward with confidence.&rdquo;
              </p>
              <div className="founder-links">
                <a
                  href={SITE.fb}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--glass btn--sm"
                  aria-label="Facebook"
                >
                  <Facebook size={16} />
                  Facebook
                </a>
                <a
                  href={SITE.ig}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--glass btn--sm"
                  aria-label="Instagram"
                >
                  <Instagram size={16} />
                  Instagram
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head section-head--center">
            <div className="eyebrow">Why Choose Us</div>
            <h2 className="h2">Principles behind every build</h2>
          </div>

          <div className="grid-4">
            {VALUES.map((val) => {
              const Icon = val.icon
              return (
                <article className="process-card" key={val.title}>
                  <div className="service-icon" style={{ marginBottom: '1.1rem' }}>
                    <Icon />
                  </div>
                  <h3>{val.title}</h3>
                  <p>{val.desc}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <div className="eyebrow">Technology Stack</div>
            <h2 className="h2">Proven tools we engineer with</h2>
          </div>
          <div className="grid-4">
            {TECH_STACK.map((group) => (
              <div className="stack-card" key={group.group}>
                <h3>{group.group}</h3>
                <div className="chip-row" style={{ marginTop: 0 }}>
                  {group.items.map((item) => (
                    <span className="chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section-head section-head--center">
            <div className="eyebrow">Process</div>
            <h2 className="h2">How every project runs</h2>
          </div>
          <div className="process-grid">
            {PROCESS_STEPS.map((step) => (
              <article
                className="process-card"
                style={{ background: 'var(--navy-850)', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }}
                key={step.num}
              >
                <span className="process-num" style={{ background: 'rgba(56,189,248,0.14)' }}>
                  {step.num}
                </span>
                <h3>{step.title}</h3>
                <p style={{ color: 'var(--slate-300)' }}>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
