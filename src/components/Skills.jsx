import ScrollReveal from './ScrollReveal'
import './Skills.css'

const groups = [
  {
    category: 'Programming',
    note: 'Comfortable across paradigms, from low-level to scripting.',
    skills: ['Python', 'Java', 'C++', 'C#', 'C', 'SQL', 'PHP', 'Assembly (MIPS/x86)'],
  },
  {
    category: 'Frameworks & Libraries',
    note: 'Building interfaces and the services behind them.',
    skills: ['React (Vite)', 'Flutter', 'Firebase', 'RESTful APIs', 'Flask'],
  },
  {
    category: 'AI / ML',
    note: 'Where most of my recent work has been.',
    skills: ['LLMs', 'RAG pipelines', 'OpenAI API', 'Groq', 'MediaPipe', 'LangChain'],
  },
  {
    category: 'Tools & Platforms',
    note: 'Shipping, deploying, and keeping things running.',
    skills: [
      'AWS (Certified Cloud Practitioner)',
      'Git',
      'Docker',
      'Claude Code',
      'Codex',
      'Unity',
      'Android Studio',
    ],
  },
  {
    category: 'Quantum Computing',
    note: 'Circuit-level implementations of foundational algorithms.',
    skills: ['Qiskit (IBM)', "Shor's", "Grover's", 'Bernstein–Vazirani'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section-divider">
      <div className="section">
        <ScrollReveal>
          <p className="section-label">Toolkit</p>
          <h2 className="section-title">What I work with</h2>
          <p className="section-intro">
            The languages, frameworks, and platforms I reach for most.
          </p>
        </ScrollReveal>

        <div className="skills-grid">
          {groups.map(({ category, note, skills }, i) => (
            <ScrollReveal key={category} delay={i * 70}>
              <div className="skills-group">
                <h3 className="skills-category">{category}</h3>
                <p className="skills-note">{note}</p>
                <ul className="skills-tags">
                  {skills.map(skill => (
                    <li className="skill-tag" key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
