import { useState } from 'react'
export default function ProjectCard({ p, onOpen }) {
  const [bad, setBad] = useState(false)
  return (
    <article className="card proj" onClick={onOpen} role={onOpen ? 'button' : undefined} tabIndex={onOpen ? 0 : undefined}
      onKeyDown={(e) => onOpen && e.key === 'Enter' && onOpen()}>
      <div className="shot">
        {bad ? <span>{p.title[0]}</span> : <img src={p.img} alt={p.title} loading="lazy" onError={() => setBad(true)} />}
      </div>
      <h3>{p.title}</h3>
      <small>{p.type}</small>
      <p>{p.desc}</p>
    </article>
  )
}
