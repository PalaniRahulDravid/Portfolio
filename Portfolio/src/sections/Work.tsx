import { useEffect, useRef, useState } from 'react'
import { projects, socials, type Project } from '../data/portfolio'
import { CaseStudy, ProjectLinks } from '../components/CaseStudy'
import { Arrow } from '../components/Arrow'

export function Work() {
  const [study, setStudy] = useState<Project | null>(null)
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
          {projects.map((project, i) => (
            <article key={project.name}>
              <div className="project-copy">
                <h3>
                  <span>0{i + 1}</span>
                  {project.name}
                </h3>
                <strong>{project.title}</strong>
                <p>{project.summary}</p>
                <small>{project.stack}</small>
                <div className="links">
                  <button
                    className="open-study"
                    aria-label={project.name + ' case study'}
                    aria-haspopup="dialog"
                    onClick={() => setStudy(project)}
                  >
                    Case study <Arrow />
                  </button>
                  <ProjectLinks project={project} />
                </div>
              </div>
              <button
                className="art"
                aria-haspopup="dialog"
                aria-label={'View ' + project.name + ' case study'}
                onClick={() => setStudy(project)}
              >
                <img
                  className="illustration"
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  decoding="sync"
                />
                <Arrow />
              </button>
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
      {study && <CaseStudy project={study} onClose={() => setStudy(null)} />}
    </section>
  )
}
