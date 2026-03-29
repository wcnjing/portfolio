import { useMemo } from 'react'
import './Fireflies.css'

export default function Fireflies({ count = 12 }) {
  const flies = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: 3 + Math.random() * 4,
      delay: Math.random() * 6,
      duration: 4 + Math.random() * 4,
      driftX: -20 + Math.random() * 40,
      driftY: -20 + Math.random() * 40,
    })),
    [count]
  )

  return (
    <div className="fireflies" aria-hidden="true">
      {flies.map(({ id, left, top, size, delay, duration, driftX, driftY }) => (
        <div
          key={id}
          className="firefly"
          style={{
            left,
            top,
            width: size,
            height: size,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
            '--dx': `${driftX}px`,
            '--dy': `${driftY}px`,
          }}
        />
      ))}
    </div>
  )
}
