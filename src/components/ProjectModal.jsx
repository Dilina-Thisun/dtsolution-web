import { useEffect } from 'react'
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react'
import { asset, waLink } from '../data/site.js'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close project details">
          <X size={19} />
        </button>

        <div className="modal-media">
          <img src={asset(project.img)} alt={project.title} />
        </div>

        <div className="modal-content">
          <div className="modal-meta">
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>
          <h3>{project.title}</h3>
          <p>{project.desc}</p>

          <div className="modal-features">
            <h4>Key Capabilities</h4>
            <ul className="check-list">
              {project.features.map((feat) => (
                <li key={feat}>
                  <CheckCircle2 />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="chip-row">
            {project.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="modal-actions">
            <a
              className="btn btn--primary"
              href={waLink(`Hi DT SOLUTION, I am interested in a solution similar to "${project.title}".`)}
              target="_blank"
              rel="noreferrer"
            >
              Build Something Similar
              <ArrowUpRight />
            </a>
            <button type="button" className="btn btn--outline" onClick={onClose}>
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
