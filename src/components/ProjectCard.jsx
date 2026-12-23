import { ArrowUpRight } from 'lucide-react'
import { asset } from '../data/site.js'

export default function ProjectCard({ project, onOpen, dark = false }) {
  return (
    <button
      type="button"
      className="project-card"
      onClick={() => onOpen(project)}
      aria-label={`View details for ${project.title}`}
    >
      <div className="project-card__media">
        <img src={asset(project.img)} alt={project.title} loading="lazy" />
        <span className="project-card__cat">{project.category}</span>
      </div>

      <div className="project-card__body">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="chip-row">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className={`chip${dark ? ' chip--dark' : ''}`}>
              {tag}
            </span>
          ))}
        </div>
        <div className="project-card__foot">
          <span>View case study</span>
          <ArrowUpRight size={17} />
        </div>
      </div>
    </button>
  )
}
