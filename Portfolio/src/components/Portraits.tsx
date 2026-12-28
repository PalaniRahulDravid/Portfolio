import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { name } from '../data/portfolio'
import { reduced } from '../motion'

const [firstName, ...otherNames] = name.split(' ')
const portraits = [
  { src: '/rahul-portrait.jpg', alt: 'Rahul smiling in a navy blazer', focus: '50% 28%' },
  { src: '/rahul-profile.jpg', alt: 'Rahul in profile, wearing an olive green shirt', focus: '68% 4%' },
  { src: '/rahul-iiit.jpg', alt: 'Rahul at IIIT Hyderabad', focus: '50% 30%' },
  { src: '/rahul-illustration.jpg', alt: 'Illustrated portrait of Rahul in red', focus: '60% 32%' },
]

function tiltPhoto(event: PointerEvent<HTMLButtonElement>) {
  if (event.pointerType !== 'mouse' || reduced.matches) return
  const button = event.currentTarget
  const rect = button.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  button.style.setProperty('--turn', (x - 0.5) * 11 + 'deg')
  button.style.setProperty('--tip', (0.5 - y) * 9 + 'deg')
  button.style.setProperty('--shine', x * 100 + '% ' + y * 100 + '%')
}

export function Portraits() {
  const [mode, setMode] = useState<'closed' | 'preview' | 'open'>('closed')
  const [{ index, previous }, setPhoto] = useState({ index: 0, previous: -1 })
  const group = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const leaveTimer = useRef(0)
  const swipeStart = useRef<{ clientX: number; clientY: number } | null>(null)
  const visible = mode !== 'closed'

  function close() {
    if (group.current?.contains(document.activeElement)) {
      trigger.current?.focus({ preventScroll: true })
    }
    setMode('closed')
  }

  function show(target: number) {
    const next = (target + portraits.length) % portraits.length
    setPhoto((current) => next === current.index ? current : { index: next, previous: current.index })
  }

  useEffect(() => {
    if (!visible) return
    function outside(event: Event) {
      if (!group.current?.contains(event.target as Node)) setMode('closed')
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') close()
    }
    function onScroll() {
      setMode('closed')
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.clearTimeout(leaveTimer.current)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
      window.removeEventListener('scroll', onScroll)
    }
  }, [visible])

  return (
    <div
      className="portraits"
      ref={group}
      onPointerEnter={(event) => {
        window.clearTimeout(leaveTimer.current)
        if (event.pointerType === 'mouse' && !visible) setMode('preview')
      }}
      onPointerLeave={() => {
        // Allow time to cross the gap between the name and the photos.
        if (mode === 'preview') {
          leaveTimer.current = window.setTimeout(
            () => setMode((state) => (state === 'preview' ? 'closed' : state)),
            300,
          )
        }
      }}
      onKeyDown={(event) => {
        if (!visible || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
        event.preventDefault()
        show(index + (event.key === 'ArrowRight' ? 1 : -1))
      }}
    >
      <h1>
        <button
          ref={trigger}
          className="portrait-trigger"
          type="button"
          aria-label={name + ' · Photos'}
          aria-expanded={visible}
          aria-controls="portrait-gallery"
          onClick={() => setMode(mode === 'open' ? 'closed' : 'open')}
        >
          {firstName}
          <span className="portrait-mini" aria-hidden="true">
            <img src={portraits[1].src} alt="" />
            <img src={portraits[0].src} alt="" />
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 15 15 5M6 5h9v9" />
            </svg>
          </span>
          <br />
          {otherNames.join(' ')}
        </button>
      </h1>
      <div
        className="portrait-deck"
        id="portrait-gallery"
        data-photo={index}
        role="group"
        aria-label="Portraits"
        inert={!visible}
        onTouchStart={({ touches }) => {
          swipeStart.current = touches.length === 1 ? touches[0] : null
        }}
        onTouchEnd={({ changedTouches }) => {
          const start = swipeStart.current
          swipeStart.current = null
          if (!start) return
          const dx = changedTouches[0].clientX - start.clientX
          const dy = changedTouches[0].clientY - start.clientY
          if (Math.abs(dx) > Math.max(40, Math.abs(dy))) show(index + (dx < 0 ? 1 : -1))
        }}
      >
        <svg className="portrait-orbit" viewBox="0 0 400 480" aria-hidden="true">
          <ellipse cx="200" cy="234" rx="280" ry="79" transform="rotate(-29 200 234)" />
          <path d="M427 49Q427 78 449 79Q427 80 427 109Q426 80 404 79Q426 78 427 49Z" />
          <path d="M451 102Q451 116 462 116Q451 116 451 130Q450 116 440 116Q450 116 451 102Z" />
          <path d="M-40 333Q-39 354 -23 355Q-39 356 -40 377Q-41 356 -57 355Q-41 354 -40 333Z" />
        </svg>
        <button
          className="portrait-view"
          type="button"
          aria-label="Next photo"
          onPointerMove={tiltPhoto}
          onPointerLeave={({ currentTarget }) => {
            currentTarget.style.removeProperty('--turn')
            currentTarget.style.removeProperty('--tip')
            currentTarget.style.removeProperty('--shine')
          }}
          onClick={() => show(index + 1)}
        >
          <span className="portrait-frame">
            {portraits.map(({ src, focus }, i) => (
              <img
                src={src}
                key={src}
                alt=""
                draggable={false}
                decoding="async"
                style={{ objectPosition: focus }}
                className={i === index ? 'current' : i === previous ? 'previous' : undefined}
              />
            ))}
            <span className="portrait-caption" aria-hidden="true">
              <svg className="portrait-lettering" viewBox="0 0 124 50" fill="none"
                stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path pathLength="1" d="M5 20C13 10 41 0 43 10S20 27 12 26Q23 24 41 43M23 12L9 40" />
                <path pathLength="1" d="M52 21C47 14 32 33 38 34Q42 35 52 21Q45 40 59 28C76 12 73 -3 67 7Q62 15 56 34Q74 12 68 26C62 43 81 21 81 21C71 42 86 31 91 20C85 34 92 33 99 25C114 7 111 -1 106 6C97 21 88 43 118 23M30 46Q64 35 111 37" />
              </svg>
              <span>0{index + 1} / 0{portraits.length}</span>
              <svg className="portrait-next" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 12h16m-7-7 7 7-7 7" />
              </svg>
            </span>
          </span>
        </button>
        <button className="portrait-close" type="button" onClick={close} aria-label="Close photos">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        <div className="portrait-roll" role="group" aria-label="Choose a photo">
          {portraits.map(({ src, alt, focus }, i) => (
            <button
              key={src}
              type="button"
              aria-pressed={i === index}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') show(i)
              }}
              onClick={() => show(i)}
            >
              <img src={src} alt={alt} draggable={false} style={{ objectPosition: focus }} />
            </button>
          ))}
        </div>
        <span className="portrait-announcement" role="status">{portraits[index].alt}</span>
      </div>
    </div>
  )
}
