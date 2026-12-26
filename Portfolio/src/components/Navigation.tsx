import { useEffect, useRef } from 'react'
import { email, mail, resume, socials } from '../data/portfolio'
import { reduced } from '../motion'

const envelope = (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
    <rect x="2" y="4" width="20" height="16" rx="3" />
    <path d="m3 6 9 7 9-7" />
  </svg>
)

export function Navigation() {
  const pointer = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = pointer.current!
    function move(e: PointerEvent) {
      if (reduced.matches || e.pointerType !== 'mouse') return
      el.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)'
      el.style.opacity = '1'
      el.classList.toggle('over', !!(e.target as Element).closest('a, button, summary'))
    }
    function hide() {
      el.style.opacity = '0'
    }
    document.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', hide)
    return () => {
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', hide)
    }
  }, [])
  return (
    <>
      <header>
        <a className="monogram" href="#home" aria-label="PRD home">
          PRD
        </a>
        <a className="email" href={mail}>
          {email}
        </a>
        <nav aria-label="Main">
          {['About', 'Work', 'Contact'].map((label) => (
            <a key={label} href={'#' + label.toLowerCase()}>
              <span>{label}</span>
              <span aria-hidden="true">{label}</span>
            </a>
          ))}
        </nav>
      </header>
      <aside>
        {socials.map(({ label, url, path }) => (
          <a key={label} aria-label={label} href={url} target="_blank" rel="noreferrer">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="currentColor"
              fillRule={label === 'LinkedIn' ? 'evenodd' : 'nonzero'}
            >
              <path d={path} />
            </svg>
          </a>
        ))}
        <a href={mail} aria-label="Email">
          {envelope}
        </a>
      </aside>
      <a className="resume" href={resume} download>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M4 2h10l6 6v14H4zM14 2v6h6M8 12h8M8 16h6" />
        </svg>
        Resume
      </a>
      <div className="pointer" ref={pointer} aria-hidden="true" />
    </>
  )
}
