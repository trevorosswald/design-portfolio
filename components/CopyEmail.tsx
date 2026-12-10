'use client'

import { useEffect, useRef, useState } from 'react'

import { playInterfaceSound, prepareAudio } from './interfaceSound'

const address = 'trevorosswald@gmail.com'

export default function CopyEmail() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    clearTimeout(timer.current)
    prepareAudio()
    try {
      await navigator.clipboard.writeText(address)
      setStatus('copied')
      playInterfaceSound('copy')
      timer.current = setTimeout(() => setStatus('idle'), 2400)
    } catch {
      setStatus('manual')
    }
  }

  return <>
    <button type="button" className="copy-email" data-click-sound="handled" onClick={copy} onContextMenu={event => {
      event.preventDefault()
      void copy()
    }} aria-label={`Copy ${address} to clipboard`}>
      <span className="copy-email-label">{address}</span>
      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {status === 'copied' ? <path d="m3 8 3 3 7-7" /> : <><rect x="6" y="6" width="8" height="8" rx="1.5" /><path d="M10 4V3.5A1.5 1.5 0 0 0 8.5 2h-5A1.5 1.5 0 0 0 2 3.5v5A1.5 1.5 0 0 0 3.5 10H4" /></>}
        </svg>
    </button>
    <span role="status">{status === 'copied' ? <span className="sr-only">Email address copied.</span> : status === 'manual' ? <> (select to copy: {address})</> : null}</span>
  </>
}
