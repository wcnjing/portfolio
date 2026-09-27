import { useState, useEffect, useRef } from 'react'
import ScrollReveal from './ScrollReveal'
import './About.css'

const stats = [
  { value: 4.12, decimals: 2, label: 'CGPA at NTU' },
  { value: 1000, suffix: '+', label: 'EventSonar subs' },
  { value: 6, suffix: '', label: 'Competitions' },
  { text: 'AWS', label: 'Cloud certified' },
]

/* Restrained count-up — no spin, just a settle. */
function useCountUp(target, started, decimals = 0, duration = 900) {
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!started || target == null) return
    let raf
    const start = performance.now()
    const tick = now => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setN(eased * target)
      if (t < 1) raf = requestAnimationFrame(tick)
      else setN(target)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, started, duration])

  return Number(n.toFixed(decimals)).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

function Stat({ value, suffix, text, label, decimals, started }) {
  const n = useCountUp(value, started, decimals)
  return (
    <div className="stat">
      <span className="stat-value">
        {text ?? n}{suffix}
      </span>
      <span className="stat-label">{label}</span>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="section-divider">
      <div className="section">
        <ScrollReveal>
          <p className="section-label">About</p>
          <h2 className="section-title">Learning by building</h2>
          <p className="section-intro">
            A short version of how I got here and what I'm drawn to.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="about-grid">
            <div className="about-bio">
              <p>
                I'm a Year 2 Computer Engineering student at NTU and an IMDA SG
                Digital Scholar. Before this I studied Information Technology at
                Ngee Ann Polytechnic, which gave me a strong foundation and a lot
                of hands-on time across different domains early on.
              </p>
              <p>
                Right now I'm a Technical Product Manager intern at GovTech, where
                I'm the primary PM for Dear Teacher — an AI-powered feedback
                platform for teachers. It's taught me that shipping a product is as
                much about the people using it as the code underneath.
              </p>
              <p>
                On the side I build things I want to exist. EventSonar started as a
                way to stop missing hackathon signups and now curates events for
                1,000+ subscribers. My interests sit where software engineering,
                product, and fintech meet — I'm driven by the idea that
                technology should solve real problems.
              </p>
            </div>

            <div className="about-photo">
              <img
                src="/profile.jpg"
                alt="Ng Wen Jing"
                width="1000"
                height="1250"
              />
            </div>
          </div>
        </ScrollReveal>

        <div className="about-stats" ref={ref}>
          {stats.map(s => (
            <Stat key={s.label} {...s} started={visible} />
          ))}
        </div>
      </div>
    </section>
  )
}
