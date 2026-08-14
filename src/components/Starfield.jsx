import { useMemo } from 'react'
import './Starfield.css'

/* Deterministic PRNG so the sky is identical between
   server/client and across re-renders. */
function mulberry32(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export default function Starfield({ count = 90, seed = 7 }) {
  const stars = useMemo(() => {
    const rand = mulberry32(seed)
    return Array.from({ length: count }, () => {
      const size = rand() < 0.86 ? 1 : 2
      return {
        left: rand() * 100,
        top: rand() * 100,
        size,
        opacity: 0.16 + rand() * 0.5,
        duration: 3.5 + rand() * 5,
        delay: rand() * 6,
      }
    })
  }, [count, seed])

  return (
    <div className="starfield" aria-hidden="true">
      <div className="starfield-nebula" />
      {stars.map((s, i) => (
        <span
          key={i}
          className="star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            '--star-opacity': s.opacity,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
