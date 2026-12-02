import { useState } from 'react'
import gsap from 'gsap'
import { SERVICES } from '../data/site.js'

export default function Services() {
  const [open, setOpen] = useState(0)
  const toggle = (i, e) => {
    setOpen(i)
    const body = e.currentTarget.parentElement.querySelector('.body')
    gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: 0.5, ease: 'power3.out' })
  }
  return (
    <section className="page narrow-right">
      <h2>Our Services</h2>
      <p className="lead">Premium digital solutions for your business. Select a service to see how we work.</p>
      <ul className="acc">
        {SERVICES.map(([t, d, tags], i) => (
          <li key={t} className={open === i ? 'on' : ''}>
            <button onClick={(e) => toggle(i, e)} aria-expanded={open === i}>{t}</button>
            {open === i && <div className="body"><p>{d}</p><small>{tags}</small></div>}
          </li>
        ))}
      </ul>
    </section>
  )
}
