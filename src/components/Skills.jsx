import './Skills.css'
import ScrollReveal from './ScrollReveal'

const groups = [
  {
    category: 'Languages',
    skills: ['Python', 'Java', 'C++', 'C#', 'SQL', 'PHP', 'Assembly'],
  },
  {
    category: 'Frameworks & APIs',
    skills: ['React', 'Flutter', 'Firebase', 'REST APIs', 'Flask', 'LangChain'],
  },
  {
    category: 'Tools & Platforms',
    skills: ['AWS (CCP)', 'Git', 'Docker', 'Unity', 'Android Studio', 'Figma', 'Tosca'],
  },
  {
    category: 'Quantum Computing',
    skills: ["Qiskit", "Shor's Algorithm", "Grover's Algorithm", 'Bernstein–Vazirani'],
  },
]

export default function Skills() {
  return (
    <section id="skills">
      <div className="section">
        <ScrollReveal>
          <p className="section-label">What I Know</p>
          <h2 className="section-title">Skills &amp; Technologies</h2>
        </ScrollReveal>

        <div className="skills-grid">
          {groups.map(({ category, skills }, i) => (
            <ScrollReveal key={category} delay={i * 120}>
              <div className="skills-group">
                <h3 className="skills-category">{category}</h3>
                <div className="skills-tags">
                  {skills.map(skill => (
                    <span className="skill-tag" key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
