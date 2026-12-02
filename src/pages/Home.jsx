import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { SITE, SERVICES } from '../data/site.js'
import { projects } from '../data/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Home() {
  const root = useRef()
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .from('.hero h1 span', { yPercent: 110, duration: 1.1, stagger: 0.12 })
        .from('.hero p, .hero .actions', { opacity: 0, y: 20, duration: 0.8, stagger: 0.1 }, '-=0.5')
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <div ref={root}>
      <section className="hero">
        <h1><div className="mask"><span>Innovative</span></div><div className="mask"><span>Digital Solutions.</span></div></h1>
        <p>Sri Lanka based professional delivery of websites, software systems, mobile apps and IoT for startups, enterprises and entrepreneurs.</p>
        <div className="actions">
          <a href={SITE.wa} target="_blank" rel="noreferrer" className="btn">Start Your Project</a>
          <Link to="/projects" className="btn ghost">View Our Work</Link>
        </div>
      </section>
      <section className="block">
        <h2>Our Services</h2><p className="lead">Premium digital solutions for your business</p>
        <div className="grid">{SERVICES.map(([t, d]) => <article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>
      <section className="block">
        <h2>Featured Projects</h2>
        <div className="grid">{projects.slice(0, 3).map((p) => <ProjectCard key={p.title} p={p} />)}</div>
        <p style={{ marginTop: '1.5rem' }}><Link to="/projects" className="btn ghost">All projects</Link></p>
      </section>
      <section className="block cta">
        <h2>Ready to bring your ideas to life?</h2>
        <div className="actions"><Link to="/contact" className="btn">Get in touch</Link><Link to="/pricing" className="btn ghost">See pricing</Link></div>
      </section>
    </div>
  )
}
