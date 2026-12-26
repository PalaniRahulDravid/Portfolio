import { useRef, type FormEvent } from 'react'
import { mail } from '../data/portfolio'
import { Arrow } from './Arrow'

export function MessageDraft() {
  const modal = useRef<HTMLDialogElement>(null)
  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = String(data.get('subject')).trim()
    const body = String(data.get('message')).trim() + '\n\n' + String(data.get('sender')).trim()
    window.location.href =
      mail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  }
  return (
    <>
      <button
        className="draft-trigger"
        aria-haspopup="dialog"
        onClick={() => modal.current?.showModal()}
      >
        Write a message <Arrow />
      </button>
      <dialog className="study draft" ref={modal} aria-labelledby="draft-title">
        <div className="study-bar">
          <span id="draft-title">Contact Rahul</span>
          <button aria-label="Close message" onClick={() => modal.current?.close()}>
            ×
          </button>
        </div>
        <form onSubmit={compose}>
          <label>
            Your name
            <input name="sender" autoComplete="name" maxLength={80} required pattern=".*\S.*" />
          </label>
          <label>
            Subject
            <input name="subject" maxLength={100} required pattern=".*\S.*" />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} maxLength={900} required />
          </label>
          <p>You’ll review and send this draft in your email app.</p>
          <button className="hire">
            Open email app <Arrow />
          </button>
        </form>
      </dialog>
    </>
  )
}
