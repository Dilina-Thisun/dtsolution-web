import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { projects } from '../data/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'

const types = ['All', ...new Set(projects.map((p) => p.type))]
export default function Projects() {
  const [f, setF] = useState('All')
  const [sel, setSel] = useState(null)
  const modal = useRef()
  useEffect(() => { if (sel && modal.current) gsap.from(modal.current, { scale: 0.92, opacity: 0, duration: 0.35, ease: 'power3.out' }) }, [sel])
  useEffect(() => { const k = (e) => e.key === 'Escape' && setSel(null); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])
  const list = projects.filter((p) => f === 'All' || p.type === f)
  return (
    <section className="page wide">
      <h2>Featured Projects</h2><p className="lead">A selection of work we have delivered. Select a project to see more.</p>
      <div className="tabs">{types.map((t) => <button key={t} className={f === t ? 'on' : ''} onClick={() => setF(t)}>{t}</button>)}</div>
      <div className="grid">{list.map((p) => <ProjectCard key={p.title} p={p} onOpen={() => setSel(p)} />)}</div>
      {sel && (
        <div className="modal" onClick={() => setSel(null)}>
          <div className="box" ref={modal} onClick={(e) => e.stopPropagation()} role="dialog" aria-label={sel.title}>
            <button className="x" onClick={() => setSel(null)} aria-label="Close">✕</button>
            <img src={sel.img} alt={sel.title} onError={(e) => (e.target.style.display = 'none')} />
            <h3>{sel.title}</h3><small>{sel.type}</small><p>{sel.desc}</p>
            <div className="tagrow">{sel.tags.map((t) => <span key={t}>{t}</span>)}</div>
            {sel.link && <a className="btn" href={sel.link} target="_blank" rel="noreferrer">Visit project</a>}
          </div>
        </div>
      )}
    </section>
  )
}
