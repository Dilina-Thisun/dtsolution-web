import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Scene from './Scene.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Projects from './pages/Projects.jsx'
import Pricing from './pages/Pricing.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import { SITE } from './data/site.js'

const links = [['/about', 'About'], ['/services', 'Services'], ['/projects', 'Projects'], ['/pricing', 'Pricing'], ['/contact', 'Contact']]

export default function App() {
  const { pathname } = useLocation()
  const [menu, setMenu] = useState(false)
  useEffect(() => { window.scrollTo(0, 0); setMenu(false) }, [pathname])
  return (
    <>
      <Scene />
      <header className="nav">
        <Link to="/" className="logo"><img src="/images/logo.png" alt="" onError={(e) => (e.target.style.display = 'none')} />DT<span>Solution</span></Link>
        <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>{menu ? '✕' : '☰'}</button>
        <nav className={menu ? 'open' : ''}>
          {links.map(([to, t]) => <NavLink key={to} to={to}>{t}</NavLink>)}
          <a className="pill" href={SITE.wa} target="_blank" rel="noreferrer">Start Your Project</a>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<section className="page"><h2>Page not found</h2><p className="lead"><Link to="/">Back to home</Link></p></section>} />
        </Routes>
      </main>
      <footer className="foot">
        <div><b>DT SOLUTION</b><p>Premium Web Development, Software Development, UI/UX Design & IoT Solutions Company in Sri Lanka.</p></div>
        <div><b>Pages</b>{links.map(([to, t]) => <Link key={to} to={to}>{t}</Link>)}</div>
        <div><b>Contact</b><a href={'tel:' + SITE.phone.replace(/\s/g, '')}>{SITE.phone}</a><a href={'mailto:' + SITE.email}>{SITE.email}</a><span>{SITE.place}</span>
          <span className="soc"><a href={SITE.fb} target="_blank" rel="noreferrer">Facebook</a><a href={SITE.ig} target="_blank" rel="noreferrer">Instagram</a></span></div>
        <small>© 2026 DT SOLUTION. All Rights Reserved. Designed & Developed by Dilina Thisun Adikari</small>
      </footer>
    </>
  )
}
