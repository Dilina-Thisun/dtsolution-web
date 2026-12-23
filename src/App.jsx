import { useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFab from './components/WhatsAppFab.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Projects from './pages/Projects.jsx'
import Pricing from './pages/Pricing.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname])

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <section className="page-hero" style={{ minHeight: '72vh', display: 'grid', alignItems: 'center' }}>
                <div className="container">
                  <div className="eyebrow">404</div>
                  <h1>Page not found</h1>
                  <p className="lead" style={{ marginBottom: '1.75rem' }}>
                    The page you were looking for doesn&apos;t exist or may have moved.
                  </p>
                  <Link className="btn btn--primary" to="/">
                    Back to Home
                  </Link>
                </div>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
