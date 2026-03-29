import './Projects.css'
import TiltCard from './TiltCard'
import ScrollReveal from './ScrollReveal'

const projects = [
  {
    year: '2026',
    title: 'AI Clinic Kiosk Simulator',
    desc: 'Contactless vitals detection using rPPG, integrated with SEA-LION & Groq LLMs and MediaPipe for real-time health triage.',
    tags: ['Python', 'MediaPipe', 'SEA-LION', 'Groq', 'rPPG'],
    award: null,
    github: 'https://github.com/wcnjing/Synapxe-2026-AI-Innovation-Challenge',
  },
  {
    year: '2025',
    title: 'SBS Hackathon',
    desc: 'Designed an innovative tunnel wind energy harvesting system to power underground transit infrastructure.',
    tags: ['Energy', 'Innovation', 'Prototyping'],
    award: '1st Place · $3,000',
    github: null,
  },
  {
    year: '2025',
    title: 'SAP Hackathon',
    desc: 'Built a retrieval-augmented generation (RAG) chatbot for enterprise knowledge discovery using OpenAI & LangChain.',
    tags: ['OpenAI', 'LangChain', 'RAG', 'Flask', 'Python'],
    award: 'Semi-finals',
    github: null,
  },
  {
    year: '2025',
    title: "Shor's & Bernstein Implementation",
    desc: 'Implemented Shor\'s factoring algorithm and Bernstein–Vazirani quantum circuits using Qiskit.',
    tags: ['Qiskit', 'Python', "Shor's", 'Bernstein–Vazirani'],
    award: null,
    github: 'https://github.com/Creative-NH/QTC-ASG1',
  },
  {
    year: '2024',
    title: 'ByteHackz 2FA Attendance App',
    desc: 'Two-factor attendance system using Flutter frontend, Arduino Bluetooth beacons, and biometric verification.',
    tags: ['Flutter', 'Arduino', 'Bluetooth', '2FA'],
    award: '1st Runner Up',
    github: null,
  },
  {
    year: '2023',
    title: 'DELL InnovateFest VR Simulation',
    desc: 'Immersive VR safety training simulation built with Unity and containerised via Docker.',
    tags: ['Unity', 'Docker', 'C#', 'VR'],
    award: 'Top 4 · $1,000',
    github: null,
  },
]

export default function Projects() {
  return (
    <section className="section-alt" id="projects">
      <div className="section">
        <ScrollReveal>
          <p className="section-label">What I've Built</p>
          <h2 className="section-title">Projects</h2>
        </ScrollReveal>

        <div className="projects-grid">
          {projects.map(({ year, title, desc, tags, award, github }, i) => (
            <ScrollReveal key={title} delay={i * 100}>
              <TiltCard className="project-card">
                <div className="project-header">
                  <span className="project-year">{year}</span>
                  {award && <span className="project-award">{award}</span>}
                </div>
                <h3 className="project-title">{title}</h3>
                <p className="project-desc">{desc}</p>
                <div className="project-tags">
                  {tags.map(tag => (
                    <span className="project-tag" key={tag}>{tag}</span>
                  ))}
                </div>
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    View on GitHub →
                  </a>
                )}
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
