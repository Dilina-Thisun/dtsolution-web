import { useState } from 'react'
const steps = [['Assess', 'We learn your business, your users and your goals.'], ['Design', 'Wireframes and UI you approve before development starts.'], ['Build', 'Clean architecture with modern frameworks and regular demos.'], ['Support', 'Launch, training and ongoing maintenance.']]
export default function About() {
  const [bad, setBad] = useState(false)
  return (
    <section className="page wide">
      <h2>About DT Solution</h2>
      <div className="two">
        <div>
          <p className="lead">DTSOLUTION is a premium IT company specializing in Web Development, Mobile App Development, and Software Development. We blend cutting-edge technology with elegant design to deliver digital solutions that drive business growth.</p>
          <p className="lead">Our mission is to craft tailor-made, scalable, and user-centric products that empower startups, enterprises, and entrepreneurs. We handle every stage of the development lifecycle with precision and transparency.</p>
          <p className="lead">We don't just write code, we build lasting partnerships. Clean architecture, modern frameworks (React, Flutter, Node.js, Laravel, AI/ML) and rigorous quality assurance keep your digital presence ahead.</p>
        </div>
        {!bad && <figure className="me"><img src="/images/dt.jpeg" alt="Dilina Adikari" onError={() => setBad(true)} /><figcaption>Dilina Thisun Adikari, Founder</figcaption></figure>}
      </div>
      <ol className="timeline">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </section>
  )
}
