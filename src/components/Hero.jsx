import { useState, useEffect } from 'react'
import { useWeather } from './WeatherContext'
import Fireflies from './Fireflies'
import './Hero.css'

const FULL_NAME = 'Ng Wen Jing'

export default function Hero() {
  const { weather } = useWeather()
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const delay = setTimeout(() => {
      const interval = setInterval(() => {
        i++
        setDisplayed(FULL_NAME.slice(0, i))
        if (i === FULL_NAME.length) {
          clearInterval(interval)
          setDone(true)
        }
      }, 80)
      return () => clearInterval(interval)
    }, 400)
    return () => clearTimeout(delay)
  }, [])

  const showFireflies = weather === 'sunny' || weather === 'night'

  return (
    <section className="hero" id="hero">
      <img
        src="/frog-pond.png"
        alt=""
        className="hero-bg"
        aria-hidden="true"
      />
      <div className="hero-overlay" aria-hidden="true" />
      {showFireflies && <Fireflies count={weather === 'night' ? 20 : 15} />}

      {/* Pond effects */}
      <div className="hero-ripple" aria-hidden="true" />
      <div className="hero-ripple" aria-hidden="true" />
      <div className="hero-ripple" aria-hidden="true" />
      <div className="hero-pad hero-pad-1" aria-hidden="true" />
      <div className="hero-pad hero-pad-2" aria-hidden="true" />
      <div className="hero-pad hero-pad-3" aria-hidden="true" />

      <div className="hero-content fade-up">
        <p className="hero-greeting">Hi, I'm</p>
        <h1 className="hero-name">
          {displayed}
          <span className={`hero-cursor${done ? ' hide' : ''}`}>|</span>
        </h1>
        <p className="hero-subtitle">Computer Engineering Student & Full-Stack Developer</p>
        <p className="hero-tagline">I build things from quantum circuits to React apps.</p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-outline">Get In Touch</a>
        </div>
      </div>
    </section>
  )
}
