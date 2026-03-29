import { useState, useEffect, useRef, useCallback } from 'react'
import { useWeather } from './WeatherContext'
import './FrogBuddy.css'

// Which wall the frog is sitting on
const WALLS = ['bottom', 'left', 'right', 'top']

function randomPos(wall) {
  const margin = 60
  const w = window.innerWidth
  const h = window.innerHeight
  switch (wall) {
    case 'bottom': return { x: margin + Math.random() * (w - margin * 2), y: h - 50 }
    case 'top':    return { x: margin + Math.random() * (w - margin * 2), y: 10 }
    case 'left':   return { x: 10, y: margin + Math.random() * (h - margin * 2) }
    case 'right':  return { x: w - 55, y: margin + Math.random() * (h - margin * 2) }
    default:       return { x: w / 2, y: h - 50 }
  }
}

function getRotation(wall) {
  switch (wall) {
    case 'bottom': return 0
    case 'top':    return 180
    case 'left':   return 90
    case 'right':  return -90
    default:       return 0
  }
}

function FrogAccessory({ weather }) {
  switch (weather) {
    case 'rainy':
      return (
        <div className="frog-accessory frog-umbrella" aria-hidden="true">
          {/* Umbrella handle */}
          <div className="umbrella-pole" />
          {/* Umbrella canopy */}
          <div className="umbrella-canopy" />
        </div>
      )
    case 'night':
      return (
        <div className="frog-accessory frog-zzz" aria-hidden="true">
          <span className="zzz zzz-1">z</span>
          <span className="zzz zzz-2">z</span>
          <span className="zzz zzz-3">z</span>
        </div>
      )
    case 'snowy':
      return (
        <div className="frog-accessory frog-scarf" aria-hidden="true">
          <div className="scarf-wrap" />
          <div className="scarf-tail" />
        </div>
      )
    case 'sunny':
      return (
        <div className="frog-accessory frog-sunglasses" aria-hidden="true">
          <div className="sunglass-lens sunglass-l" />
          <div className="sunglass-lens sunglass-r" />
          <div className="sunglass-bridge" />
        </div>
      )
    default:
      return null
  }
}

export default function FrogBuddy() {
  const { weather } = useWeather()
  const [wall, setWall] = useState('bottom')
  const [pos, setPos] = useState({ x: 120, y: window.innerHeight - 50 })
  const [targetPos, setTargetPos] = useState(null)
  const [jumping, setJumping] = useState(false)
  const [blinking, setBlinking] = useState(false)
  const [facingLeft, setFacingLeft] = useState(false)
  const lastScroll = useRef(0)
  const jumpTimeout = useRef(null)
  const isAnimating = useRef(false)

  const doJump = useCallback((force = false) => {
    if (isAnimating.current && !force) return
    isAnimating.current = true

    const newWall = WALLS[Math.floor(Math.random() * WALLS.length)]
    const newPos = randomPos(newWall)

    setFacingLeft(newPos.x < pos.x)
    setTargetPos(newPos)
    setJumping(true)

    setTimeout(() => {
      setWall(newWall)
      setPos(newPos)
      setTargetPos(null)
      setJumping(false)
      isAnimating.current = false
    }, 600)
  }, [pos])

  // Jump on scroll
  useEffect(() => {
    const onScroll = () => {
      const dir = window.scrollY - lastScroll.current
      lastScroll.current = window.scrollY
      if (Math.abs(dir) < 8) return
      clearTimeout(jumpTimeout.current)
      jumpTimeout.current = setTimeout(() => doJump(), 50)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [doJump])

  // Random idle hops (slower at night — frog is sleepy!)
  useEffect(() => {
    const baseDelay = weather === 'night' ? 6000 : 3000
    const idle = setInterval(() => {
      if (!isAnimating.current && Math.random() > 0.5) {
        doJump()
      }
    }, baseDelay + Math.random() * 3000)
    return () => clearInterval(idle)
  }, [doJump, weather])

  // Random blinking (more frequent when sleepy at night)
  useEffect(() => {
    const baseDelay = weather === 'night' ? 1500 : 2500
    const blink = () => {
      setBlinking(true)
      const dur = weather === 'night' ? 400 : 150
      setTimeout(() => setBlinking(false), dur)
    }
    const interval = setInterval(blink, baseDelay + Math.random() * 2000)
    return () => clearInterval(interval)
  }, [weather])

  const rotation = getRotation(wall)
  const currentX = targetPos ? targetPos.x : pos.x
  const currentY = targetPos ? targetPos.y : pos.y

  return (
    <div
      className={`frog-buddy${jumping ? ' hop' : ''}${blinking ? ' blink' : ''}`}
      data-weather={weather}
      style={{
        left: currentX,
        top: currentY,
        '--rotation': `${rotation}deg`,
        '--flip': facingLeft ? -1 : 1,
      }}
      title="ribbit!"
      onClick={() => doJump(true)}
    >
      <div className="frog-body">
        <div className="frog-eye frog-eye-l" />
        <div className="frog-eye frog-eye-r" />
        <div className="frog-cheek frog-cheek-l" />
        <div className="frog-cheek frog-cheek-r" />
        <div className="frog-mouth" />
        <div className="frog-foot frog-foot-l" />
        <div className="frog-foot frog-foot-r" />
        <FrogAccessory weather={weather} />
      </div>
    </div>
  )
}
