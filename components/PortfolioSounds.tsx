'use client'

import { useEffect } from 'react'
import { homeNavigation } from './homeNavigation'
import { usePathname } from 'next/navigation'
import { playInterfaceSound, prepareAudio } from './interfaceSound'

const controls = 'a[href], button, [role="button"], [role="scrollbar"]'

function controlFor(event: Event) {
  const control = event.target instanceof Element ? event.target.closest(controls) : null
  return control?.matches(':disabled, [aria-disabled="true"]') ? null : control
}

export default function PortfolioSounds() {
  const pathname = usePathname()
  useEffect(() => {
    function prepare(event: PointerEvent | KeyboardEvent) {
      if (event instanceof KeyboardEvent && event.key !== 'Enter' && event.key !== ' ') return
      if (controlFor(event)) prepareAudio()
    }

    function click(event: MouseEvent) {
      const control = controlFor(event)
      if (!control) return
      const cue = control.getAttribute('data-click-sound')
      if (cue === 'handled') return
      playInterfaceSound(cue === 'close' ? 'close' : 'open')
    }

    function traversal() {
      if (homeNavigation.returnSounded) {
        homeNavigation.returnSounded = false
        return
      }
      const next = window.location.pathname
      if (next === pathname) return
      if (next === '/' && pathname.startsWith('/work/')) playInterfaceSound('close')
      else if (next.startsWith('/work/')) playInterfaceSound('open')
    }

    document.addEventListener('pointerdown', prepare, true)
    document.addEventListener('keydown', prepare, true)
    document.addEventListener('click', click, true)
    window.addEventListener('popstate', traversal, true)
    return () => {
      document.removeEventListener('pointerdown', prepare, true)
      document.removeEventListener('keydown', prepare, true)
      document.removeEventListener('click', click, true)
      window.removeEventListener('popstate', traversal, true)
    }
  }, [pathname])

  return null
}
