import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Logo from './Logo.jsx'
import { NAV_LINKS, SITE, waLink } from '../data/site.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : 'site-header--top-dark'}`}>
        <div className="container nav-bar">
          <Link to="/" aria-label="DT SOLUTION home">
            <Logo variant={scrolled ? 'dark' : 'light'} showTagline />
          </Link>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              className="btn btn--primary btn--sm"
              href={waLink('Hi DT SOLUTION, I would like to start a project.')}
              target="_blank"
              rel="noreferrer"
            >
              Start a Project
              <ArrowUpRight />
            </a>
          </div>

          <button
            className="nav-burger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div className="mobile-drawer__top">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              <Logo variant="light" showTagline />
            </Link>
            <button
              className="nav-burger"
              style={{ display: 'inline-flex', color: '#fff' }}
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="mobile-drawer__links" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => (isActive ? 'active' : '')}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mobile-drawer__foot">
            <a
              className="btn btn--primary btn--block"
              href={waLink('Hi DT SOLUTION, I would like to discuss a project.')}
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
              <ArrowUpRight />
            </a>
            <a className="btn btn--glass btn--block" href={SITE.phoneHref}>
              Call {SITE.phone}
            </a>
          </div>
        </div>
      )}
    </>
  )
}
