import { useEffect } from 'react'
import './App.css'
import { WeatherProvider, useWeather } from './components/WeatherContext'
import WeatherEffects from './components/WeatherEffects'
import WeatherToggle from './components/WeatherToggle'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FrogBuddy from './components/FrogBuddy'

function AppInner() {
  const { weather } = useWeather()

  useEffect(() => {
    document.documentElement.setAttribute('data-weather', weather)
  }, [weather])

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <FrogBuddy />
      <WeatherEffects />
      <WeatherToggle />
    </div>
  )
}

function App() {
  return (
    <WeatherProvider>
      <AppInner />
    </WeatherProvider>
  )
}

export default App
