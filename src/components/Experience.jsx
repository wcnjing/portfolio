import ScrollReveal from './ScrollReveal'
import './Experience.css'

const roles = [
  {
    role: 'Technical Product Manager Intern',
    org: 'GovTech',
    period: 'May 2026 — Present',
    current: true,
    points: [
      'Primary PM for Dear Teacher, an AI-powered feedback platform for teachers.',
      'Shipped production features including collaborative mentor-matching and a metrics dashboard for product analytics.',
      'Engineered internal automation tools for user onboarding and AI governance, streamlining operational workflows.',
      "Presented Dear Teacher as the sole intern speaker at STRING.sg's Lorong AI (EduTech).",
    ],
  },
  {
    role: 'Software Engineering Intern',
    org: 'Accenture',
    period: 'Mar 2024 — Jul 2024',
    current: false,
    points: [
      'Fixed defects across IRAS (Inland Revenue Authority of Singapore) modules during their migration to a cloud platform.',
      'Wrote unit tests in C# covering the migrated modules.',
    ],
  },
]

const education = [
  {
    school: 'Nanyang Technological University',
    qualification: 'BEng Computing in Computer Engineering',
    period: 'Aug 2025 — Present',
    detail: 'CGPA 4.12',
    award: 'IMDA SG Digital Scholarship 2026',
  },
  {
    school: 'Ngee Ann Polytechnic',
    qualification: 'Diploma in Information Technology',
    period: 'Apr 2022 — Apr 2025',
    detail: null,
    award: null,
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-divider">
      <div className="section">
        <ScrollReveal>
          <p className="section-label">Experience</p>
          <h2 className="section-title">Where I've worked</h2>
          <p className="section-intro">
            Currently interning at GovTech, where I own the roadmap for an AI
            product used by teachers.
          </p>
        </ScrollReveal>

        <div className="role-list">
          {roles.map(({ role, org, period, current, points }, i) => (
            <ScrollReveal key={role} delay={i * 80}>
              <article className="role">
                <div className={`role-head${points.length ? '' : ' is-solo'}`}>
                  <div>
                    <h3 className="role-title">{role}</h3>
                    <p className="role-org">{org}</p>
                  </div>
                  <span className={`role-period${current ? ' is-current' : ''}`}>
                    {current && <span className="role-dot" aria-hidden="true" />}
                    {period}
                  </span>
                </div>
                {points.length > 0 && (
                  <ul className="role-points">
                    {points.map(p => <li key={p}>{p}</li>)}
                  </ul>
                )}
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={80}>
          <h3 className="edu-heading">Education</h3>
          <div className="edu-list">
            {education.map(({ school, qualification, period, detail, award }) => (
              <div className="edu" key={school}>
                <div className="edu-main">
                  <p className="edu-school">{school}</p>
                  <p className="edu-qual">{qualification}</p>
                  {award && <span className="edu-award">{award}</span>}
                </div>
                <div className="edu-meta">
                  {detail && <span className="edu-detail">{detail}</span>}
                  <span className="edu-period">{period}</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
