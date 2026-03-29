import { useMemo } from 'react'
import { useWeather } from './WeatherContext'
import './WeatherEffects.css'

function Rain() {
  const drops = useMemo(() =>
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 2,
      duration: 0.4 + Math.random() * 0.4,
      height: 14 + Math.random() * 12,
    })), []
  )

  return (
    <div className="weather-layer rain" aria-hidden="true">
      {drops.map(({ id, left, delay, duration, height }) => (
        <div
          key={id}
          className="raindrop"
          style={{
            left,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
            height: `${height}px`,
          }}
        />
      ))}
    </div>
  )
}

function Snow() {
  const flakes = useMemo(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
      duration: 4 + Math.random() * 4,
      size: 3 + Math.random() * 5,
      drift: -30 + Math.random() * 60,
    })), []
  )

  return (
    <div className="weather-layer snow" aria-hidden="true">
      {flakes.map(({ id, left, delay, duration, size, drift }) => (
        <div
          key={id}
          className="snowflake"
          style={{
            left,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
            width: size,
            height: size,
            '--drift': `${drift}px`,
          }}
        />
      ))}
    </div>
  )
}

function Stars() {
  const stars = useMemo(() =>
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: 1.5 + Math.random() * 2.5,
      delay: Math.random() * 4,
      duration: 1.5 + Math.random() * 2,
    })), []
  )

  return (
    <div className="weather-layer stars" aria-hidden="true">
      {stars.map(({ id, left, top, size, delay, duration }) => (
        <div
          key={id}
          className="star"
          style={{
            left,
            top,
            width: size,
            height: size,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
          }}
        />
      ))}
    </div>
  )
}

export default function WeatherEffects() {
  const { weather } = useWeather()

  return (
    <>
      {weather === 'rainy' && <Rain />}
      {weather === 'snowy' && <Snow />}
      {weather === 'night' && <Stars />}
    </>
  )
}
