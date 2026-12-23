import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react'
import { SITE, PROCESS_STEPS, HIGHLIGHTS, asset, waLink } from '../data/site.js'
import { SERVICES } from '../data/services.js'
import { PROJECTS } from '../data/projects.js'
import ServiceIcon from '../components/ServiceIcon.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import ProjectModal from '../components/ProjectModal.jsx'
import PricingPanel from '../components/PricingPanel.jsx'
import FaqSection from '../components/FaqSection.jsx'
import ScrollReveal from '../components/ScrollReveal.jsx'

const STAGE_ITEMS = [PROJECTS[0], PROJECTS[1], PROJECTS[2]]
const HOME_FILTERS = ['All', 'Systems', 'Web', 'IoT']

export default function Home() {
  const [stageIdx, setStageIdx] = useState(0)
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const id = setInterval(() => {
      setStageIdx((prev) => (prev + 1) % STAGE_ITEMS.length)
    }, 5500)
    return () => clearInterval(id)
  }, [])

  const activeStage = STAGE_ITEMS[stageIdx]
  const visibleProjects = PROJECTS.filter((p) => {
    if (filter === 'All') return true
    if (filter === 'IoT') return p.category === 'IoT' || p.category === 'Mobile'
    return p.category === filter
  }).slice(0, 6)

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="hero__grid" aria-hidden="true" />

        <div className="container">
          <div className="hero__inner">
            <div>
              <div className="hero__badge">
                <span className="hero__dot" aria-hidden="true" />
                <span>{SITE.shortPlace} · Web, Software &amp; IoT</span>
              </div>

              <h1 className="hero__title">
                Smart Solutions for a{' '}
                <span className="accent">Better Tomorrow.</span>
              </h1>

              <p className="hero__desc">
                We build high-performance websites, POS &amp; billing software, custom management
                systems, mobile apps, and smart IoT dashboards engineered for Sri Lankan businesses
                ready to scale.
              </p>

              <div className="hero__actions">
                <a
                  className="btn btn--primary"
                  href={waLink('Hi DT SOLUTION, I would like to discuss a new website or software project.')}
                  target="_blank"
                  rel="noreferrer"
                >
                  Start Your Project
                  <ArrowUpRight />
                </a>
                <Link className="btn btn--glass" to="/projects">
                  Explore Our Work
                  <ArrowRight />
                </Link>
              </div>
            </div>

            <div className="hero-stage">
              <div className="stage-frame">
                <div className="stage-topbar">
                  <div className="stage-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="stage-label">dt-solution / {activeStage.id}</div>
                  <Maximize2 size={14} color="#8f9db5" aria-hidden="true" />
                </div>

                <div
                  className="stage-screen"
                  onClick={() => setSelected(activeStage)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelected(activeStage)
                    }
                  }}
                  aria-label={`Inspect ${activeStage.title}`}
                >
                  <img src={asset(activeStage.img)} alt={activeStage.title} />
                  <div className="stage-caption">
                    <div>
                      <small>{activeStage.category} · {activeStage.year}</small>
                      <h3>{activeStage.title}</h3>
                    </div>
                    <span className="btn btn--glass btn--sm">Preview</span>
                  </div>
                </div>

                <div className="stage-tabs" role="tablist" aria-label="Featured system previews">
                  {STAGE_ITEMS.map((item, idx) => (
                    <button
                      key={item.id}
                      role="tab"
                      type="button"
                      aria-selected={stageIdx === idx}
                      className={`stage-tab${stageIdx === idx ? ' active' : ''}`}
                      onClick={() => setStageIdx(idx)}
                    >
                      <span>0{idx + 1} · {item.category}</span>
                      <strong>{item.title.replace(' Management System', '').replace(' (VMS)', '')}</strong>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="hero-strip">
            {HIGHLIGHTS.map((item) => (
              <div className="hero-strip__item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head__main">
              <div className="eyebrow">Capabilities</div>
              <h2 className="h2">Digital engineering built around your business</h2>
              <p className="lead">
                From your first company website to multi-branch POS, rental, salon, and IoT systems—everything
                under one dependable engineering team.
              </p>
            </div>
            <Link to="/services" className="btn btn--outline">
              All Services
              <ArrowRight />
            </Link>
          </div>

          <ScrollReveal>
            <div className="grid-3">
              {SERVICES.map((svc) => (
                <article className="service-card" key={svc.id}>
                  <div className="service-card__top">
                    <div className="service-icon">
                      <ServiceIcon name={svc.icon} />
                    </div>
                    <span className="service-num">{svc.num}</span>
                  </div>
                  <h3>{svc.title}</h3>
                  <p>{svc.short}</p>
                  <div className="chip-row">
                    {svc.tags.map((tag) => (
                      <span className="chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="section section--dark">
        <div className="container">
          <div className="section-head">
            <div className="section-head__main">
              <div className="eyebrow">Selected Work</div>
              <h2 className="h2">Real systems designed for daily operations</h2>
              <p className="lead">
                Explore software platforms, websites, mobile apps, and smart hardware solutions built by {SITE.name}.
              </p>
            </div>
            <Link to="/projects" className="btn btn--glass">
              View All {PROJECTS.length} Projects
              <ArrowRight />
            </Link>
          </div>

          <div className="tabs" role="tablist" aria-label="Filter featured work">
            {HOME_FILTERS.map((cat) => (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={filter === cat}
                className={`tab-btn${filter === cat ? ' active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat === 'IoT' ? 'IoT & Mobile' : cat}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={setSelected} dark />
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head section-head--center">
            <div className="eyebrow">How We Work</div>
            <h2 className="h2">A clear path from idea to launch</h2>
            <p className="lead">
              No guesswork, no jargon—four structured phases designed to deliver software that fits your team from day one.
            </p>
          </div>

          <ScrollReveal>
            <div className="process-grid">
              {PROCESS_STEPS.map((step) => (
                <article className="process-card" key={step.num}>
                  <span className="process-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head__main">
              <div className="eyebrow">Transparent Pricing</div>
              <h2 className="h2">Honest LKR packages for every stage</h2>
              <p className="lead">
                Starting prices with zero hidden surprises. Switch categories to compare websites, POS software, custom systems, and IoT.
              </p>
            </div>
            <Link to="/pricing" className="btn btn--outline">
              Full Pricing &amp; Add-ons
              <ArrowRight />
            </Link>
          </div>

          <PricingPanel showAddons={false} />
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head section-head--center">
            <div className="eyebrow">FAQ</div>
            <h2 className="h2">Common questions before starting</h2>
            <p className="lead">Everything you should know about timelines, offline software, hosting, and ongoing support.</p>
          </div>
          <FaqSection />
        </div>
      </section>

      {/* CTA BAND */}
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Ready to upgrade your business with modern software?</h2>
              <p>
                Tell us what you are building and get a clear scope, timeline, and exact LKR quote directly from our engineering team.
              </p>
            </div>
            <div className="cta-band__actions">
              <a
                className="btn btn--amber"
                href={waLink('Hi DT SOLUTION, I would like a free consultation and quote.')}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Consultation
                <ArrowUpRight />
              </a>
              <Link className="btn btn--glass" to="/contact">
                Send Inquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  )
}
