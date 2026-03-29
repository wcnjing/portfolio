import { useState, useEffect, useRef } from 'react'
import './About.css'

const stats = [
  { value: 2, suffix: '', label: 'Internships' },
  { value: 4, suffix: '+', label: 'Hackathons' },
  { value: 6, suffix: '+', label: 'Projects' },
  { value: null, text: 'AWS', label: 'Certified' },
]

/* ── Slot-machine counter hook ──────────────────── */
function useSlotCounter(target, started, duration = 1200) {
  const [display, setDisplay] = useState('0')

  useEffect(() => {
    if (!started || target === null) return

    const totalFrames = 30
    const interval = duration / totalFrames
    let frame = 0
    const spinFrames = Math.floor(totalFrames * 0.6)
    const countFrames = totalFrames - spinFrames

    const timer = setInterval(() => {
      frame++
      if (frame <= spinFrames) {
        setDisplay(String(Math.floor(Math.random() * 10)))
      } else {
        const progress = (frame - spinFrames) / countFrames
        const current = Math.round(progress * target)
        setDisplay(String(Math.min(current, target)))
      }

      if (frame >= totalFrames) {
        clearInterval(timer)
        setDisplay(String(target))
      }
    }, interval)

    return () => clearInterval(timer)
  }, [target, started, duration])

  return display
}

function SlotStat({ value, suffix, text, label, started, delay }) {
  const [active, setActive] = useState(false)
  const display = useSlotCounter(value, active)

  useEffect(() => {
    if (!started) return
    const timer = setTimeout(() => setActive(true), delay)
    return () => clearTimeout(timer)
  }, [started, delay])

  if (text) {
    return (
      <div className="stat">
        <span className={`stat-value stat-text ${active ? 'revealed' : ''}`}>
          {text}
        </span>
        <span className="stat-label">{label}</span>
      </div>
    )
  }

  return (
    <div className="stat">
      <span className="stat-value">
        <span className={`stat-digit ${active ? 'rolling' : ''}`}>{active ? display : '0'}</span>
        {suffix && <span className={`stat-suffix ${active && display === String(value) ? 'show' : ''}`}>{suffix}</span>}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  )
}

export default function About() {
  const statsRef = useRef(null)
  const [statsVisible, setStatsVisible] = useState(false)

  useEffect(() => {
    const el = statsRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section-alt" id="about">
      <div className="section about-inner fade-up">
        <p className="section-label">About Me</p>
        <h2 className="section-title">Who I Am</h2>

        {/* Bio + Photo row */}
        <div className="about-bento">
          <div className="bento-bio">
            <p className="about-bio">
              I'm a Year 1 Computer Engineering student at NTU. Before that, I
              studied Information Technology at Ngee Ann Polytechnic, where I built
              a strong foundation in tech and got hands-on experience across
              different domains early on.
            </p>
            <p className="about-bio">
              I learn best by building. Hackathons, internships, and personal
              projects have been my way of exploring different areas of tech and
              picking up skills along the way.
            </p>
            <p className="about-bio">
              My interests span AI, Quantum Computing, Cloud, and DevOps.
              I'm driven by the idea that technology should solve real problems,
              and I'm always looking for the next opportunity to build, learn,
              and grow.
            </p>
          </div>

          <div className="bento-photo">
            <img src="/profile.jpg" alt="Ng Wen Jing" className="about-photo" />
          </div>
        </div>

        {/* Stats — full width below */}
        <div className="about-stats" ref={statsRef}>
          {stats.map(({ value, suffix, text, label }, i) => (
            <SlotStat
              key={label}
              value={value}
              suffix={suffix}
              text={text}
              label={label}
              started={statsVisible}
              delay={i * 200}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
