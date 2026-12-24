import { useEffect, useState } from 'react'
import { name, roles } from '../data/portfolio'
import { reduced } from '../motion'

export function Intro() {
  const [progress, set] = useState(() => (reduced.matches || !!location.hash ? 101 : 0))
  useEffect(() => {
    if (progress === 101) return
    const start = performance.now()
    let frame = 0
    function step(now: number) {
      const time = now - start
      set(time >= 1470 ? 101 : Math.min(100, Math.floor(time / 9)))
      if (time < 1470) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    const timeout = setTimeout(() => set(101), 1800)
    function skip() {
      cancelAnimationFrame(frame)
      set(101)
    }
    window.addEventListener('keydown', skip)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timeout)
      window.removeEventListener('keydown', skip)
    }
  }, [])
  if (progress > 100) return null
  return (
    <div className="intro" aria-hidden="true">
      <strong>{name.replaceAll(' ', '')}</strong>
      <div className="bars">
        {[1, 2, 3, 4, 5].map((n) => (
          <i key={n} style={{ animationDelay: n * -0.13 + 's' }} />
        ))}
      </div>
      <div className="marquee">
        {[0, 1, 2].map((n) => (
          <span key={n}>{roles.map((role) => role.join(' ') + ' • ')}</span>
        ))}
      </div>
      <b>{progress < 100 ? 'Loading  ' + progress + '%' : 'Welcome'}</b>
    </div>
  )
}
