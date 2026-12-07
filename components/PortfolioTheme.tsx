'use client'

import { prepareAudio, playInterfaceSound } from './interfaceSound'
import { useId, useSyncExternalStore } from 'react'

const key = 'portfolio-theme'
function readDark() {
  const value = document.documentElement.dataset.theme
  return value === 'dark' || (value !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches)
}
function subscribe(notify: () => void) {
  const query = window.matchMedia('(prefers-color-scheme: dark)')
  const storage = (event: StorageEvent) => {
    if (event.key !== key && event.key !== null) return
    document.documentElement.dataset.theme = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : 'system'
    notify()
  }
  window.addEventListener('portfolio-theme-change', notify)
  window.addEventListener('storage', storage)
  query.addEventListener('change', notify)
  return () => {
    window.removeEventListener('portfolio-theme-change', notify)
    window.removeEventListener('storage', storage)
    query.removeEventListener('change', notify)
  }
}
export default function PortfolioTheme() {
  const dark = useSyncExternalStore(subscribe, readDark, () => false)
  const maskId = useId()
  return <button className="theme-toggle" type="button" aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`} aria-pressed={dark} onPointerDown={prepareAudio} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') prepareAudio() }} onClick={() => {
    playInterfaceSound(dark ? 'open' : 'close')
    const value = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = value
    try { localStorage.setItem(key, value) } catch { /* Keep the choice for this visit. */ }
    window.dispatchEvent(new Event('portfolio-theme-change'))
  }}>
    <svg aria-hidden="true" className="theme-glyph" viewBox="0 0 24 24" width="18" height="18">
      <defs><mask id={maskId}><rect width="24" height="24" fill="white"/><circle className="moon-cutout" cx="24" cy="0" r="6" fill="black"/></mask></defs>
      <g mask={`url(#${maskId})`}><circle className="sun-disc" cx="12" cy="12" r="4" fill="currentColor"/><g className="sun-rays" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g></g>
    </svg>
  </button>
}
