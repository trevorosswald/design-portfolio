'use client'

import { useRef, useState } from 'react'
import Button from './Button'

export default function BookCall() {
  const trigger = useRef<HTMLButtonElement | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [source, setSource] = useState('')
  const [loaded, setLoaded] = useState(false)
  function openCalendar(event: React.MouseEvent<HTMLButtonElement>) {
    trigger.current = event.currentTarget
    const choice = document.documentElement.dataset.theme
    const dark = choice === 'dark' || (choice !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches)
    setLoaded(false)
    setSource(`https://app.cal.com/trevorosswald/intro-call?embed=true&layout=month_view&theme=${dark ? 'dark' : 'light'}`)
    dialog.current?.showModal()
  }
  return <>
    <Button type="button" variant="primary" onClick={openCalendar} aria-haspopup="dialog">Book a Call</Button>
    <dialog ref={dialog} className="booking-modal" aria-labelledby="booking-title" onClose={() => { setSource(''); trigger.current?.focus({ preventScroll: true }) }} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <header className="booking-header">
        <h2 id="booking-title">Book a Call</h2>
        <button type="button" className="booking-close" aria-label="Close booking calendar" onClick={() => dialog.current?.close()}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18" /></svg></button>
      </header>
      <div className="booking-body">
        {!loaded && <p role="status" className="booking-loading">Loading calendar…</p>}
        {source && <iframe key={source} src={source} title="Book a 15-minute intro call with Trevor Osswald" onLoad={() => setLoaded(true)} />}
      </div>
      <p className="booking-fallback">Having trouble? <a href="https://cal.com/trevorosswald/intro-call" target="_blank" rel="noopener noreferrer">Open calendar in a new tab</a></p>
    </dialog>
  </>
}
