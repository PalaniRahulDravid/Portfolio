import { useState, type CSSProperties } from 'react'
import { skills, socials, mail } from '../data/portfolio'
import { Arrow } from '../components/Arrow'

export function Stack() {
  const [active, toggle] = useState('')
  return (
    <section className="stack">
      <h2>Tech stack</h2>
      {skills.map((row, i) => (
        <div key={i} className="skill-row">
          {row.map(({ title, path, hex }) => (
            <button
              key={title}
              style={{ '--accent': '#' + hex } as CSSProperties}
              aria-pressed={active === title}
              onClick={() => toggle(active === title ? '' : title)}
            >
              <span className="skill-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  fillRule={title === 'Amazon S3' ? 'evenodd' : 'nonzero'}
                >
                  <path d={path} />
                </svg>
              </span>
              {title}
            </button>
          ))}
        </div>
      ))}
      <div className="actions">
        <a href={socials[2].url} target="_blank" rel="noreferrer">
          LeetCode <Arrow />
        </a>
        <a href={mail}>
          Hire me <Arrow />
        </a>
      </div>
    </section>
  )
}
