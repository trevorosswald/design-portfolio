'use client'

import SwordPreview from './SwordPreview'
import Link from 'next/link'
import { useLayoutEffect, useRef } from 'react'
import { playInterfaceSound } from './interfaceSound'
import { galleryNavigation } from './galleryNavigation'
import ProjectMotionPreview, { usePreviewPreferences } from './ProjectMotionPreview'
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
      if (saved.keyboard) document.getElementById(saved.cardId ?? 'zeller-work')?.focus({ preventScroll: true })
    }
    restore()
    const frame = requestAnimationFrame(restore)
    galleryNavigation.position = null
    return () => cancelAnimationFrame(frame)
  }, [])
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
    <div className="section-top"><h2 id="work-title">Selected Work</h2></div>
    <div className="gallery-bleed">
      <div ref={gallery} className="work-gallery" tabIndex={0} role="region" aria-label="Selected work. Scroll horizontally to explore.">
        <Link data-click-sound="handled" id="zeller-work" className="work-preview zeller-card" href="/work/zeller-make" aria-label="Explore Zeller Make" onClick={event => {
          if (!rememberCard(event)) return
          const video = event.currentTarget.querySelector('video')
          if (video?.readyState) {
            try { sessionStorage.setItem('zeller-preview-position', String(video.currentTime)) } catch { /* Start the demo at its opening frame. */ }
          }
        }}>
          <div className="project-preview-slot"><ProjectMotionPreview paused={reducedMotion} /></div>
        </Link>
        <Link data-click-sound="handled" id="quote-flow-work" className="work-preview work-card" href="/work/quote-flow" aria-label="Explore MyCarrier Quote Flow" onClick={rememberCard}>
          <div className="project-preview-slot"><QuoteFlowMotion /></div>
        </Link>
        <Link data-click-sound="handled" id="sword-work" className="work-preview sword-card" href="/work/the-sword" aria-label="Explore The Sword" onClick={rememberCard}>
          <div className="sword-gallery-slot"><SwordPreview /></div>
        </Link>
        {['Experian', 'Bushel Powered'].map(name => <div className="work-preview blank-canvas" role="img" aria-label={`${name}: coming soon`} key={name}><span className="work-coming-soon">Coming Soon</span></div>)}
      </div>
    </div>
  </>
}
