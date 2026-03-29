import { useState } from 'react'
import { useWeather, WEATHERS, WEATHER_ICONS } from './WeatherContext'
import './WeatherToggle.css'

export default function WeatherToggle() {
  const { weather, setWeather } = useWeather()
  const [open, setOpen] = useState(false)

  return (
    <div className="weather-toggle">
      <button
        className="weather-btn"
        onClick={() => setOpen(o => !o)}
        aria-label="Change weather"
        title="Change weather"
      >
        <span className="weather-icon">{WEATHER_ICONS[weather]}</span>
      </button>

      {open && (
        <div className="weather-dropdown">
          {WEATHERS.map(w => (
            <button
              key={w}
              className={`weather-option ${w === weather ? 'active' : ''}`}
              onClick={() => { setWeather(w); setOpen(false) }}
            >
              <span>{WEATHER_ICONS[w]}</span>
              <span className="weather-name">{w}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
