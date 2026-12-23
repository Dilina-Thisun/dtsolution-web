import { useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { CheckCircle2, ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../data/services.js'
import { waLink } from '../data/site.js'
import ServiceIcon from '../components/ServiceIcon.jsx'

export default function Services() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(hash.slice(1))
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [hash])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Our Services</div>
          <h1>End-to-end technology built for growth</h1>
          <p className="lead">
            Whether you need a fast company website, an offline POS system, a multi-branch management platform,
            or connected ESP32 hardware, we handle design, development, deployment, and support.
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          {SERVICES.map((svc) => (
            <article id={svc.id} key={svc.id} className="service-detail">
              <div>
                <div className="service-card__top" style={{ marginBottom: 0 }}>
                  <div className="service-icon">
                    <ServiceIcon name={svc.icon} />
                  </div>
                  <span className="service-num">{svc.num} / 06</span>
                </div>
                <h2>{svc.title}</h2>
                <p className="service-detail__desc">{svc.desc}</p>
                <div className="service-detail__ideal">
                  <strong>Best suited for:</strong> {svc.idealFor}
                </div>
                <div className="chip-row">
                  {svc.tags.map((tag) => (
                    <span className="chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="service-detail__right">
                <div>
                  <h3>What&apos;s Included</h3>
                  <ul className="check-list">
                    {svc.deliverables.map((item) => (
                      <li key={item}>
                        <CheckCircle2 />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                  <a
                    className="btn btn--primary btn--sm"
                    href={waLink(`Hi DT SOLUTION, I would like a quote for ${svc.title}.`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Request a Quote
                    <ArrowUpRight />
                  </a>
                  <Link className="btn btn--outline btn--sm" to="/pricing">
                    See Packages
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
