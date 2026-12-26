import { lazy, Suspense } from 'react'
import { availability, bio, name, roles, services } from '../data/portfolio'
import { reduced } from '../motion'
const Stage = lazy(() => import('../scene/Stage'))
const [firstName, ...otherNames] = name.split(' ')

export function Opening() {
  return (
    <div className="opening">
      <Suspense fallback={null}>
        <Stage reduced={reduced} />
      </Suspense>
      <section id="home">
        <div className="identity">
          <p>Hello! I’m</p>
          <h1>
            {firstName}
            <br />
            {otherNames.join(' ')}
          </h1>
          <a className="availability" href="#contact">
            {availability}
          </a>
        </div>
        <div className="profession">
          <p>A</p>
          <div className="role">
            {roles.map(([first, last], i) => (
              <span key={first} aria-hidden={i === 1}>
                {first}
                <br />
                {last}
              </span>
            ))}
          </div>
        </div>
        <a className="down" aria-label="Scroll to About" href="#about">
          <svg viewBox="0 0 24 32" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M12 1v28m-8-8 8 8 8-8" />
          </svg>
        </a>
      </section>
      <section id="about">
        <div>
          <h2>About me</h2>
          <p>{bio}</p>
        </div>
      </section>
      <section id="services">
        <h2>
          What
          <br /> I do
        </h2>
        <div className="services">
          {services.map(([title, copy]) => (
            <details key={title}>
              <summary>
                {title}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <p>{copy}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
