import { useState } from 'react'
import { Check, ArrowUpRight } from 'lucide-react'
import { PRICING } from '../data/pricing.js'
import { waLink } from '../data/site.js'

export default function PricingPanel({ showAddons = false }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const category = PRICING[activeIndex]

  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Pricing categories">
        {PRICING.map((item, idx) => (
          <button
            key={item.key}
            role="tab"
            type="button"
            aria-selected={activeIndex === idx}
            className={`tab-btn${activeIndex === idx ? ' active' : ''}`}
            onClick={() => setActiveIndex(idx)}
          >
            {item.key}
          </button>
        ))}
      </div>

      <p className="lead" style={{ marginTop: '-0.75rem', marginBottom: '2rem', maxWidth: '680px' }}>
        {category.intro}
      </p>

      <div className="grid-3">
        {category.plans.map((plan) => (
          <article key={plan.name} className={`plan-card${plan.popular ? ' plan-card--hot' : ''}`}>
            {plan.popular && <span className="plan-badge">Most Popular</span>}
            <h3>{plan.name}</h3>
            <p className="plan-audience">{plan.audience}</p>
            <div className="plan-price">{plan.price}</div>
            <p className="plan-note">{plan.note}</p>

            <ul className="plan-features">
              {plan.feats.map((feat) => (
                <li key={feat}>
                  <Check />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <a
              className={`btn btn--block ${plan.popular ? 'btn--primary' : 'btn--outline'}`}
              href={waLink(
                `Hi DT SOLUTION, I would like to inquire about the ${category.key} — ${plan.name} package (${plan.price}).`
              )}
              target="_blank"
              rel="noreferrer"
            >
              {plan.price.includes('+') ? 'Request a Quote' : 'Get Started'}
              <ArrowUpRight />
            </a>
          </article>
        ))}
      </div>

      {showAddons && (
        <div className="addons-wrap">
          <div className="addons-head">
            <h3>Optional Add-ons &amp; Support — {category.key}</h3>
          </div>
          <div className="addons-table-scroll">
            <table className="addons-table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Starting Price</th>
                </tr>
              </thead>
              <tbody>
                {category.extra.map(([service, price]) => (
                  <tr key={service}>
                    <td>{service}</td>
                    <td>{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
