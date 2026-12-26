import { useEffect, useRef } from 'react'
import type { Project } from '../data/portfolio'
import { Arrow } from './Arrow'

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      <a href={project.demo} target="_blank" rel="noreferrer">
        Live demo <Arrow />
      </a>
      <a href={project.source} target="_blank" rel="noreferrer">
        Source code <Arrow />
      </a>
    </>
  )
}

export function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const modal = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = modal.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  const { name, role, image, alt, story } = project
  return (
    <dialog
      ref={modal}
      className="study case-study"
      aria-labelledby="study-title"
      onClose={onClose}
    >
      <div className="study-bar">
        <span>
          Case study <b>{name}</b>
        </span>
        <button autoFocus aria-label="Close case study" onClick={() => modal.current?.close()}>
          <svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="1.7">
            <path d="M5 5l14 14M19 5 5 19" />
          </svg>
        </button>
      </div>
      <article className="study-page">
        <h2 id="study-title">{story.headline}</h2>
        <p className="study-lead">{story.intro}</p>
        <p className="byline">{role}</p>
        <a
          className="full-shot"
          href={image}
          target="_blank"
          rel="noreferrer"
          aria-label={'Open full screenshot of ' + name}
        >
          <img src={image} alt={alt} />
          <span>
            <Arrow />
          </span>
        </a>
        <div className="study-body">
          <div className="study-meta">
            <h3>My role</h3>
            <p>{story.contribution}</p>
            <h3>Built with</h3>
            <p>{project.stack}</p>
          </div>
          <div className="study-story">
            {story.sections.map(({ heading, text }) => (
              <section key={heading}>
                <h3>{heading}</h3>
                <p>{text}</p>
              </section>
            ))}
          </div>
        </div>
        <div className="study-links study-actions">
          <ProjectLinks project={project} />
        </div>
      </article>
    </dialog>
  )
}
