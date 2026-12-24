import { useRef, useState } from 'react'
import { preview } from '../data/portfolio'

export function InfoVersePreview() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [role, select] = useState(0)
  const [step, advance] = useState(0)
  return (
    <>
      <button
        className="preview-trigger"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
      >
        Preview
      </button>
      <dialog className="preview" ref={dialog} aria-labelledby="preview-title">
        <form method="dialog">
          <button aria-label="Close preview">×</button>
        </form>
        <h2 id="preview-title">InfoVerse</h2>
        <p>This local example uses sample data. The hosted demo is currently offline.</p>
        <div className="role-options">
          {preview.roles.map((label, i) => (
            <button key={label} aria-pressed={i === role} onClick={() => select(i)}>
              {label}
            </button>
          ))}
        </div>
        <h3>{preview.session}</h3>
        <p aria-live="polite">
          {preview.states[step]}
          {step < preview.roles.length && ' · Next role is ' + preview.roles[step]}
        </p>
        <button disabled={role !== step} onClick={() => advance(step + 1)}>
          {preview.actions[role]}
        </button>
        <button
          onClick={() => {
            advance(0)
            select(0)
          }}
        >
          Reset
        </button>
      </dialog>
    </>
  )
}
