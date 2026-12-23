import { ArrowUpRight } from 'lucide-react'
import PricingPanel from '../components/PricingPanel.jsx'
import FaqSection from '../components/FaqSection.jsx'
import { waLink } from '../data/site.js'

export default function Pricing() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">Pricing &amp; Packages</div>
          <h1>Clear, honest pricing in Sri Lankan Rupees</h1>
          <p className="lead">
            Choose a starting package tailored to your goals. Every quote is finalized upfront based on
            modules, custom features, and deployment type—with zero hidden costs.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <PricingPanel showAddons />

          <p className="lead" style={{ marginTop: '2rem', fontSize: '0.94rem', maxWidth: '760px' }}>
            Prices shown are starting rates in LKR. Hardware components for IoT builds (sensors, ESP32 boards,
            GPS/GSM modules, enclosures) are billed transparently at cost. Contact us for a tailored proposal.
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-head section-head--center">
            <div className="eyebrow">FAQ</div>
            <h2 className="h2">Pricing &amp; delivery questions</h2>
          </div>
          <FaqSection />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Not sure which package fits?</h2>
              <p>Send us a short message describing your business and we will recommend the most cost-effective setup.</p>
            </div>
            <div className="cta-band__actions">
              <a
                className="btn btn--amber"
                href={waLink('Hi DT SOLUTION, please help me choose the right package for my business.')}
                target="_blank"
                rel="noreferrer"
              >
                Get a Free Recommendation
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
