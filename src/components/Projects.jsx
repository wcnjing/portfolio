import SpotlightCard from './SpotlightCard'
import ScrollReveal from './ScrollReveal'
import './Projects.css'

/* Ordered by strength of signal, not by date: shipped things with real
   users or a top placement first, then technical depth, then older work.
   Keep new entries in that spirit rather than appending chronologically. */
const projects = [
  {
    year: '2025 — Present',
    title: 'EventSonar',
    desc: 'A curated hackathon and event feed grown to 1,000+ subscribers, aggregating ~125 events per sweep from REST APIs, HTML scraping, and an IMAP inbox with PDF/image parsing. A SQLite queue and drip scheduler let a 30-minute cron post one message per run — pacing without billing idle CI minutes. Covered by 66 offline tests.',
    tags: ['Python', 'SQLite', 'REST APIs', 'IMAP', 'Cron', 'Web scraping'],
    award: '1,000+ subscribers',
    live: 'https://t.me/EventSonar',
    liveLabel: 'Telegram channel',
    github: 'https://github.com/wcnjing/hackathon-radar',
  },
  {
    year: '2026',
    title: 'PSA Code Sprint 2026',
    desc: 'LATCH — Look-Ahead Transhipment Connection Handler. Most containers moving through Singapore connect between ships, and when a vessel slips those connections fail quietly, usually after the window to act has closed. LATCH detects connections losing slack and puts a real choice in front of the shipping line while options still exist. I owned the agent core: triage, deliberation, gates and locks, and an append-only decision trace, covered by 303 tests and 30 disruption scenarios replayed against real AIS data. The problem framing was validated with a serving PSA planner before any code was written.',
    tags: ['Python', 'TypeScript', 'LLM agents', 'AIS data', 'pytest'],
    award: 'Top 8 of 1,200+',
    github: 'https://github.com/wcnjing/latch',
  },
  {
    year: '2026',
    title: 'Huawei Tech4City 2026',
    desc: 'SafeSpace — Drill Mode. Consent-based scam drills for families: realistic call, SMS, and email scenarios followed by a clear reveal and debrief. Voice runs through Vapi, SMS through Twilio, and email through Google Apps Script, with every channel gated on verified ownership. Signed first-party links keep scoring exactly-once, scenarios use only fictional institutions, and a distress off-ramp ends any drill without costing progress.',
    tags: ['TypeScript', 'React', 'Express', 'Vapi', 'Twilio', 'Tailwind', 'Redis'],
    award: 'Finalist',
    live: 'https://huawei-2026.vercel.app',
    github: 'https://github.com/wcnjing/huawei-2026',
  },
  {
    year: 'Dec 2025 — Jan 2026',
    title: 'SBS Hackathon 2025',
    desc: 'Modeled a renewable energy system using wind turbines in MRT relief shafts, then 3D-modeled and printed a working turbine alongside a dashboard of researched figures.',
    tags: ['Energy', '3D Printing', 'CAD', 'Dashboard'],
    award: '1st Place · $3,000',
    github: null,
  },
  {
    year: 'Oct — Nov 2024',
    title: 'ByteHackz 2024',
    desc: 'Led a team of 5 to build a two-factor attendance app with Flutter, Arduino, and a Bluetooth module, written in C++ and Dart.',
    tags: ['Flutter', 'Arduino', 'Bluetooth', 'Dart', 'C++'],
    award: '1st Runner Up',
    github: null,
  },
  {
    year: 'Aug — Sep 2025',
    title: 'SAP Hackathon 2025',
    desc: 'Led a team of 4 to build a web app with an integrated chatbot using OpenAI, LangChain, RAG, and a Flask API.',
    tags: ['OpenAI', 'LangChain', 'RAG', 'Flask', 'Python'],
    award: 'Semi-finals',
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
    <section id="projects" className="section-divider">
      <div className="section">
        <ScrollReveal>
          <p className="section-label">Work</p>
          <h2 className="section-title">Things I've built</h2>
          <p className="section-intro">
            Hackathon wins, coursework taken further than it needed to go, and a
            few problems I just wanted to solve.
          </p>
        </ScrollReveal>

        <div className="projects-grid">
          {projects.map(({ year, title, desc, tags, award, live, liveLabel, github }, i) => (
            <ScrollReveal key={title} delay={(i % 2) * 70}>
              <SpotlightCard className="project">
                <div className="project-top">
                  <span className="project-year">{year}</span>
                  {award && <span className="project-award">{award}</span>}
                </div>

                <h3 className="project-title">{title}</h3>
                <p className="project-desc">{desc}</p>

                <ul className="project-tags">
                  {tags.map(tag => (
                    <li className="project-tag" key={tag}>{tag}</li>
                  ))}
                </ul>

                {(live || github) && (
                  <div className="project-links">
                    {live && (
                      <a
                        href={live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link is-primary"
                      >
                        {liveLabel ?? 'Live demo'}
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {github && (
                      <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        View on GitHub
                        <span aria-hidden="true">→</span>
                      </a>
                    )}
                  </div>
                )}
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
