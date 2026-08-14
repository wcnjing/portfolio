import Starfield from './Starfield'
import './Hero.css'

const focus = [
  { label: 'currently', value: 'Technical Product Manager Intern · GovTech' },
  { label: 'education', value: 'BEng Computer Engineering · NTU · CGPA 4.12' },
  { label: 'interests', value: 'AI · Quantum Computing · Cloud · DevOps' },
  { label: 'available', value: 'Internships from Jan 2027', accent: true },
]

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Starfield count={90} />
      <div className="hero-fade" aria-hidden="true" />

      <div className="hero-inner">
        <a className="hero-badge" href="#experience">
          <span className="hero-badge-dot" aria-hidden="true" />
          Now: Technical Product Manager Intern at GovTech
          <span className="hero-badge-arrow" aria-hidden="true">→</span>
        </a>

        <h1 className="hero-title">
          Building quietly,<br />from circuits to cloud
        </h1>

        <p className="hero-sub">
          I'm Ng Wen Jing — a Computer Engineering student at NTU and an IMDA SG
          Digital Scholar, currently a product manager intern at GovTech. I learn
          by building, across AI, quantum computing, and infrastructure.
        </p>

        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">View my work →</a>
          <a href="#contact" className="btn btn-ghost">Get in touch</a>
        </div>

        <div className="hero-panel card">
          <div className="hero-panel-bar">
            <span className="hero-panel-mark" aria-hidden="true" />
            <span className="hero-panel-path">
              ngwenjing <span className="hero-panel-sep">/</span> overview
            </span>
            <span className="hero-panel-live">
              <span className="hero-panel-pulse" aria-hidden="true" />
              available
            </span>
          </div>

          <dl className="hero-panel-body">
            {focus.map(({ label, value, accent }) => (
              <div className="hero-row" key={label}>
                <dt>{label}</dt>
                <dd className={accent ? 'is-accent' : undefined}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
