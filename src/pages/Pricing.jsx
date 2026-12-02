import { useState } from 'react'
import { PRICING } from '../data/pricing.js'
import { SITE } from '../data/site.js'

export default function Pricing() {
  const [i, setI] = useState(0)
  const c = PRICING[i]
  return (
    <section className="page wide">
      <h2>Pricing & Packages</h2>
      <p className="lead">Affordable and professional websites and software systems for every business.</p>
      <div className="tabs">{PRICING.map((x, k) => <button key={x.key} className={i === k ? 'on' : ''} onClick={() => setI(k)}>{x.key}</button>)}</div>
      <p className="lead" style={{ marginTop: 0 }}>{c.intro}</p>
      <div className="grid">
        {c.plans.map((p) => (
          <article key={p.n} className={'card plan' + (p.pop ? ' hot' : '')}>
            {p.pop && <em className="badge">Most Popular</em>}
            <h3>{p.n}</h3><small>{p.f}</small>
            <div className="price">{p.p}</div><small>{p.note}</small>
            <ul>{p.feats.map((f) => <li key={f}>{f}</li>)}</ul>
            <a className="btn" href={SITE.wa} target="_blank" rel="noreferrer">{p.p.includes('+') ? 'Request a Quote' : 'Get Started'}</a>
          </article>
        ))}
      </div>
      <h3 style={{ marginTop: '2.5rem' }}>Additional services</h3>
      <div className="scroll"><table><thead><tr><th>Service</th><th>Price</th></tr></thead>
        <tbody>{c.extra.map(([s, p]) => <tr key={s}><td>{s}</td><td>{p}</td></tr>)}</tbody></table></div>
      <p className="lead">Prices shown are starting prices. Final cost depends on the number of modules, custom features and deployment type. Contact us for a free consultation and exact quote.</p>
    </section>
  )
}
