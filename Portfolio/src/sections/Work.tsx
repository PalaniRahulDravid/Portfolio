import { useEffect, useRef } from 'react'
import { projects, socials } from '../data/portfolio'
import { InfoVersePreview } from '../components/InfoVersePreview'
import { Artwork } from '../components/Artwork'
import { Arrow } from '../components/Arrow'

export function Work() {
  const work = useRef<HTMLElement>(null)
  useEffect(() => {
    const section = work.current!
    const strip = section.querySelector<HTMLElement>('.strip')!
    const frame = strip.parentElement!
    let travel = 0
    let lastX = 0
    function update() {
      const x = travel ? Math.min(travel, Math.max(0, -section.getBoundingClientRect().top)) : 0
      if (x === lastX) return
      lastX = x
      strip.style.transform = 'translate3d(' + -x + 'px,0,0)'
    }
    function measure() {
      travel =
        getComputedStyle(frame).position === 'sticky'
          ? Math.max(0, strip.scrollWidth - frame.clientWidth)
          : 0
      section.style.setProperty('--travel', travel + 'px')
      update()
    }
    function focus(e: FocusEvent) {
      const link = e.target as HTMLElement
      if (!travel || !link.matches(':focus-visible')) return
      if (link.closest('dialog')) return
      const column = link.closest('article')!
      const x = column.offsetLeft - (frame.clientWidth - column.clientWidth) / 2
      window.scrollTo({
        top: scrollY + section.getBoundingClientRect().top + Math.min(travel, Math.max(0, x)),
        behavior: 'instant',
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    observer.observe(strip)
    strip.addEventListener('focusin', focus)
    window.addEventListener('scroll', update)
    return () => {
      observer.disconnect()
      strip.removeEventListener('focusin', focus)
      window.removeEventListener('scroll', update)
    }
  }, [])
  return (
    <section id="work" ref={work}>
      <div className="gallery">
        <h2>My Work</h2>
        <div className="strip">
          {projects.map(({ name, title, summary, stack, demo, source, offline }, i) => (
            <article key={name}>
              <div className="project-copy">
                <h3>
                  <span>0{i + 1}</span>
                  {name}
                </h3>
                <strong>{title}</strong>
                <p>{summary}</p>
                <small>{stack}</small>
                <div className="links">
                  <a href={demo} target="_blank" rel="noreferrer">
                    Live demo{offline ? ' (offline)' : ''} <Arrow />
                  </a>
                  <a href={source} target="_blank" rel="noreferrer">
                    Source code <Arrow />
                  </a>
                  {offline && <InfoVersePreview />}
                </div>
              </div>
              <a
                href={demo}
                aria-label={'Open ' + name + ' live demo'}
                target="_blank"
                rel="noreferrer"
                className="art"
              >
                <Artwork index={i} />
                <Arrow />
              </a>
            </article>
          ))}
          <article className="more">
            <a href={socials[0].url} target="_blank" rel="noreferrer">
              More on
              <br /> GitHub <Arrow />
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
