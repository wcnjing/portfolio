import { createContext, useContext, useState } from 'react'

const WeatherContext = createContext()

export const WEATHERS = ['sunny', 'rainy', 'night', 'snowy']
export const WEATHER_ICONS = { sunny: '☀️', rainy: '🌧️', night: '🌙', snowy: '❄️' }

export function WeatherProvider({ children }) {
  const [weather, setWeather] = useState('sunny')
  return (
    <WeatherContext.Provider value={{ weather, setWeather }}>
      {children}
    </WeatherContext.Provider>
  )
}

export function useWeather() {
  return useContext(WeatherContext)
}
