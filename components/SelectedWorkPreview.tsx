'use client'

import SwordPreview from './SwordPreview'
import Link from 'next/link'
import { useLayoutEffect, useRef, useState } from 'react'
import { playInterfaceSound } from './interfaceSound'
import { galleryNavigation } from './galleryNavigation'
import ProjectMotionPreview, { usePreviewPreferences } from './ProjectMotionPreview'
import DesignSystemMotion from './DesignSystemMotion'
import QuoteFlowMotion from './QuoteFlowMotion'
import type { MouseEvent } from 'react'
import '../app/work/zeller-make/case-study.css'

export default function SelectedWorkPreview() {
  const { reducedMotion } = usePreviewPreferences()
  const gallery = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const saved = galleryNavigation.position ?? history.state?.zellerGallery
    if (!saved) return
    function restore() {
      if (gallery.current) gallery.current.scrollLeft = saved.left
      window.scrollTo({ top: saved.top, behavior: 'instant' })
      if (saved.keyboard) document.getElementById(saved.cardId ?? 'quote-flow-work')?.focus({ preventScroll: true })
    }
    restore()
    const frame = requestAnimationFrame(restore)
    galleryNavigation.position = null
    return () => cancelAnimationFrame(frame)
  }, [])
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(true)
  useLayoutEffect(() => {
    const rail = gallery.current
    if (!rail) return
    function sync() {
      if (!rail) return
      setAtStart(rail.scrollLeft <= 1)
      setAtEnd(rail.scrollWidth - rail.clientWidth - rail.scrollLeft <= 1)
    }
    sync()
    const observer = new ResizeObserver(sync)
    observer.observe(rail)
    rail.addEventListener('scroll', sync, { passive: true })
    return () => {
      observer.disconnect()
      rail.removeEventListener('scroll', sync)
    }
  }, [])

  function stepGallery(forward: boolean) {
    const rail = gallery.current
    if (!rail) return
    const gutter = parseFloat(getComputedStyle(rail).paddingLeft)
    const origin = rail.getBoundingClientRect().left + gutter
    const cards = Array.from(rail.children)
    const ordered = forward ? cards : cards.reverse()
    const delta = ordered.map(card => card.getBoundingClientRect().left - origin)
      .find(distance => forward ? distance > 1 : distance < -1)
    const edge = forward ? rail.scrollWidth : 0
    rail.scrollTo({ left: delta === undefined ? edge : rail.scrollLeft + delta,
      behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  function rememberCard(event: MouseEvent<HTMLAnchorElement>) {
    playInterfaceSound('open')
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false
    galleryNavigation.position = {
      top: window.scrollY, left: gallery.current?.scrollLeft ?? 0,
      keyboard: event.detail === 0, cardId: event.currentTarget.id,
    }
    history.replaceState({ ...history.state, zellerGallery: galleryNavigation.position }, '')
    return true
  }

  return <>
    <h2 id="work-title" className="sr-only">Selected Work</h2>
    <div className="gallery-bleed">
      <div id="work-gallery" ref={gallery} className="work-gallery" tabIndex={0} role="region" aria-label="Selected work. Scroll horizontally to explore.">
        <Link data-click-sound="handled" id="quote-flow-work" className="work-preview work-card" href="/work/quote-flow" aria-label="MyCarrier Quote Flow · Comparing rates and booking freight" onClick={rememberCard}>
          <div className="project-preview-slot"><QuoteFlowMotion /></div>
        </Link>
        <Link data-click-sound="handled" id="design-system-work" className="work-preview work-card" href="/work/design-system" aria-label="MyCarrier Design System · Components and rules written for people and AI agents" onClick={rememberCard}>
          <div className="project-preview-slot"><DesignSystemMotion /></div>
        </Link>
        <Link data-click-sound="handled" id="zeller-work" className="work-preview zeller-card" href="/work/zeller-make" aria-label="Zeller Make · A browser-based shoe editor" onClick={event => {
          if (!rememberCard(event)) return
          const video = event.currentTarget.querySelector('video')
          if (video?.readyState) {
            try { sessionStorage.setItem('zeller-preview-position', String(video.currentTime)) } catch { /* Start the demo at its opening frame. */ }
          }
        }}>
          <div className="project-preview-slot"><ProjectMotionPreview paused={reducedMotion} /></div>
        </Link>
        <Link data-click-sound="handled" id="sword-work" className="work-preview sword-card" href="/work/the-sword" aria-label="The Sword · A Scripture reader for iPhone" onClick={rememberCard}>
          <div className="sword-gallery-slot"><SwordPreview /></div>
        </Link>
      </div>
    </div>
    <div className="gallery-controls" role="group" aria-label="Gallery navigation">
      {(['Previous', 'Next'] as const).map(direction => (
        <button key={direction} className="theme-toggle" type="button" aria-label={direction + ' project'}
          aria-controls="work-gallery" disabled={direction === 'Previous' ? atStart : atEnd}
          data-click-sound={direction === 'Next' ? 'open' : 'close'} onClick={() => stepGallery(direction === 'Next')}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d={direction === 'Previous' ? 'm12 19-7-7 7-7M5 12h14' : 'm12 5 7 7-7 7M19 12H5'} />
          </svg>
        </button>
      ))}
    </div>
  </>
}
