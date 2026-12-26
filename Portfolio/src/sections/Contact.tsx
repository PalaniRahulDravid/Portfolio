import { MessageDraft } from '../components/MessageDraft'
import { useEffect, useRef, useState } from 'react'
import { availability, name, email, locationName, mail, socials } from '../data/portfolio'
import { Arrow } from '../components/Arrow'

export function Contact() {
  const [status, setStatus] = useState('')
  const timer = useRef<number>(0)
  const address = useRef<HTMLAnchorElement>(null)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Email copied')
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current)
      setStatus('Select the address and copy it')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus(''), 3500)
  }

  return (
    <footer id="contact" aria-labelledby="contact-title">
      <div className="contact-main">
        <div className="invite">
          <p className="contact-status">{availability}</p>
          <h2 id="contact-title">
            Let’s work
            <br />
            <span>together.</span>
          </h2>
          <div className="contact-actions">
            <a className="hire" href={mail + '?subject=Work%20opportunity'}>
              Hire me <Arrow />
            </a>
            <MessageDraft />
          </div>
        </div>
        <div className="contact-details">
          <div>
            <h3>Email</h3>
            <div className="address">
              <a ref={address} href={mail}>
                {email}
              </a>
              <button
                className="copy-email"
                onClick={copyEmail}
                aria-label="Copy email"
                title="Copy email"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  {status === 'Email copied' ? (
                    <path d="m4 12 5 5L20 6" />
                  ) : (
                    <>
                      <rect x="8" y="8" width="13" height="13" rx="2" />
                      <path d="M5 16H3V3h13v2" />
                    </>
                  )}
                </svg>
              </button>
              <span role="status">{status}</span>
            </div>
          </div>
          <div>
            <h3>Location</h3>
            <p>{locationName}</p>
          </div>
          <div className="social-list">
            <h3>Socials</h3>
            {socials.map(({ label, url, path }) => (
              <a key={label} href={url} target="_blank" rel="noreferrer">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  fill="currentColor"
                  fillRule={label === 'LinkedIn' ? 'evenodd' : 'nonzero'}
                >
                  <path d={path} />
                </svg>
                {label}
                <Arrow />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="credit">
        <small>
          Designed and built by <strong>{name}</strong> &copy; {new Date().getFullYear()}
        </small>
        <a href="#home">
          Back to top <Arrow />
        </a>
      </div>
    </footer>
  )
}
