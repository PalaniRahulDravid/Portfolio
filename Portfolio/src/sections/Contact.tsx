import { name, email, locationName, mail, socials } from '../data/portfolio'
import { Arrow } from '../components/Arrow'

export function Contact() {
  return (
    <footer id="contact">
      <h2>{name}</h2>
      <div className="contact-grid">
        <div>
          <h3>Email</h3>
          <a href={mail}>{email}</a>
        </div>
        <div>
          <h3>Location</h3>
          {locationName}
        </div>
        <div>
          <h3>Socials</h3>
          {socials.map(({ label, url }) => (
            <a key={label} href={url} target="_blank" rel="noreferrer">
              {label}
              <Arrow />
            </a>
          ))}
        </div>
      </div>
      <small>
        Designed and built by {name} &copy; {new Date().getFullYear()}
      </small>
    </footer>
  )
}
