import { useRef } from 'react'
import './SpotlightCard.css'

/* A card whose surface picks up a faint glow that follows
   the cursor. Replaces the old tilt effect — same sense of
   response, far less motion. */
export default function SpotlightCard({ className = '', children, ...rest }) {
  const ref = useRef(null)

  const onMouseMove = e => {
    const el = ref.current
    if (!el) return
    const { left, top } = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - left}px`)
    el.style.setProperty('--my', `${e.clientY - top}px`)
  }

  return (
    <div
      ref={ref}
      className={`spotlight ${className}`.trim()}
      onMouseMove={onMouseMove}
      {...rest}
    >
      <span className="spotlight-glow" aria-hidden="true" />
      <span className="spotlight-content">{children}</span>
    </div>
  )
}
