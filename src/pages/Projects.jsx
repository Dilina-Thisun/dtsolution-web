import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects.js'
import { waLink } from '../data/site.js'
import ProjectCard from '../components/ProjectCard.jsx'
import ProjectModal from '../components/ProjectModal.jsx'

export default function Projects() {
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = PROJECTS.filter(
    (item) => category === 'All' || item.category === category
  )

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Portfolio</div>
          <h1>Work built to solve real problems</h1>
          <p className="lead">
            Browse our management systems, business websites, mobile apps, and IoT prototypes.
            Select any project to inspect its key features and architecture.
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="tabs" role="tablist" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={category === cat}
                className={`tab-btn${category === cat ? ' active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={setSelected} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Need a custom system like these?</h2>
              <p>We tailor every module, report, and workflow directly to how your business operates.</p>
            </div>
            <div className="cta-band__actions">
              <a
                className="btn btn--amber"
                href={waLink('Hi DT SOLUTION, I saw your portfolio and want to discuss a custom project.')}
                target="_blank"
                rel="noreferrer"
              >
                Discuss Your Idea
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  )
}
