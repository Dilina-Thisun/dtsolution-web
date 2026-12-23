import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react'
import Logo from './Logo.jsx'
import { NAV_LINKS, SITE } from '../data/site.js'
import { SERVICES } from '../data/services.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" aria-label="DT SOLUTION home">
              <Logo variant="light" showTagline />
            </Link>
            <p>
              {SITE.tagline}. We design and engineer reliable websites, billing &amp; POS software,
              custom management systems, mobile apps, and IoT solutions from Sri Lanka.
            </p>
            <div className="footer-socials">
              <a href={SITE.fb} target="_blank" rel="noreferrer" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href={SITE.ig} target="_blank" rel="noreferrer" aria-label="Instagram">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link to={`/services#${svc.id}`}>{svc.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li className="footer-contact-item">
                <Phone />
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </li>
              <li className="footer-contact-item">
                <Mail />
                <a href={SITE.emailHref}>{SITE.email}</a>
              </li>
              <li className="footer-contact-item">
                <MapPin />
                <span>{SITE.place}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 <strong>{SITE.name}</strong>. All rights reserved.</span>
          <span>Engineered by {SITE.founder}</span>
        </div>
      </div>
    </footer>
  )
}
