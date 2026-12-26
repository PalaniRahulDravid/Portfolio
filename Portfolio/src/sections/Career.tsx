import { useRef, useEffect } from 'react'
import { career } from '../data/portfolio'

export function Career() {
  const line = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = line.current!
    let lastProgress = -1
    function update() {
      const rect = el.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, (innerHeight * 0.55 - rect.top) / rect.height))
      if (progress === lastProgress) return
      lastProgress = progress
      el.style.setProperty('--progress', progress * 100 + '%')
    }
    update()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          e.target.classList.toggle('shown', e.isIntersecting || e.boundingClientRect.top < 0)
      },
      { rootMargin: '0px 0px -8%' },
    )
    el.querySelectorAll('article').forEach((node) => observer.observe(node))
    window.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return (
    <section id="career" className="career">
      <h2>My career &amp; experience</h2>
      <div className="line" ref={line}>
        {career.map(({ year, role, place, dates, text }, i) => (
          <article key={year} style={{ transitionDelay: i * 65 + 'ms' }}>
            <div>
              <b>{year}</b>
              <h3>{role}</h3>
            </div>
            <div>
              <strong>{place}</strong>
              <small>{dates}</small>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
