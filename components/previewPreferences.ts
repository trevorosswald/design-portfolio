'use client'

import { useSyncExternalStore } from 'react'

const queries = ['(prefers-color-scheme: dark)', '(prefers-reduced-motion: reduce)', '(max-width: 639px)']

function subscribe(notify: () => void) {
  const lists = queries.map(query => window.matchMedia(query))
  const observer = new MutationObserver(notify)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  lists.forEach(list => list.addEventListener('change', notify))
  return () => {
    observer.disconnect()
    lists.forEach(list => list.removeEventListener('change', notify))
  }
}

function snapshot() {
  const [systemDark, reducedMotion, mobile] = queries.map(query => window.matchMedia(query).matches)
  const theme = document.documentElement.dataset.theme
  const dark = theme === 'dark' || (theme !== 'light' && systemDark)
  return `${dark ? 'dark' : 'light'}:${reducedMotion}:${mobile}`
}

/** What a preview needs to pick its media: the page theme, reduced motion, and phone width. */
export function usePreviewPreferences() {
  const [theme, reducedMotion, mobile] = useSyncExternalStore(subscribe, snapshot, () => 'light:true:false').split(':')
  return { theme, reducedMotion: reducedMotion === 'true', mobile: mobile === 'true' }
}
