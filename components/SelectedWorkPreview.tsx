'use client'

import ScrollRail from './ScrollRail'

import { prepareAudio, playInterfaceSound } from './interfaceSound'
import { LinkButton } from './Button'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal, flushSync } from 'react-dom'
import ZellerMakePreview from './ZellerMakePreview'
import ZellerMakeStory from './ZellerMakeStory'
import '../app/work/zeller-make/case-study.css'
import ProjectMotionPreview, { usePreviewPreferences } from './ProjectMotionPreview'
import QuoteFlowWork from './QuoteFlowWork'

export default function SelectedWorkPreview() {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const caseRegion = useRef<HTMLDivElement>(null)
  const { reducedMotion } = usePreviewPreferences()
  const animations = useRef<Animation[]>([])
  const closing = useRef(false)
  const gallerySlot = useRef<HTMLDivElement>(null)
  const modalSlot = useRef<HTMLDivElement>(null)
  // A stable portal host keeps the decoded frame and playback position through expansion.
  const [playerHost, setPlayerHost] = useState<HTMLDivElement | null>(null)
  const mountGallery = useCallback((element: HTMLDivElement | null) => {
    gallerySlot.current = element
    if (element) setPlayerHost(current => {
      if (current) return current
      const host = document.createElement('div')
      host.className = 'project-player-host'
      return host
    })
  }, [])
  useLayoutEffect(() => {
    const target = open ? modalSlot.current : gallerySlot.current
    if (target && playerHost) {
      target.appendChild(playerHost)
      const video = playerHost.querySelector('video')
      if (video && !reducedMotion) void video.play().catch(() => {})
    }
  }, [open, playerHost, reducedMotion])
  useEffect(() => () => { animations.current.forEach(animation => animation.cancel()) }, [])

  function openProject() {
    if (!dialog.current || open) return
    const from = gallerySlot.current?.getBoundingClientRect()
    closing.current = false
    playInterfaceSound('open')
    flushSync(() => setOpen(true))
    dialog.current.showModal()
    dialog.current.querySelector<HTMLElement>('#zeller-title')?.focus({ preventScroll: true })
    dialog.current.scrollTop = 0
    caseRegion.current?.scrollTo(0, 0)
    delete dialog.current.dataset.closing
    const media = dialog.current.querySelector<HTMLElement>('.project-case-content .project-motion')
    const layout = dialog.current.querySelector<HTMLElement>('.project-detail-layout')
    if (!reducedMotion && from && media && layout) {
      const to = media.getBoundingClientRect()
      const transform = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`
      animations.current = [
        media.animate([{ transform }, { transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.2,0,0,1)' }),
        layout.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' })
      ]
    }
  }

  async function closeProject() {
    if (!dialog.current?.open || closing.current) return
    closing.current = true
    playInterfaceSound('close')
    const media = dialog.current.querySelector<HTMLElement>('.project-case-content .project-motion')
    const layout = dialog.current.querySelector<HTMLElement>('.project-detail-layout')
    const to = gallerySlot.current?.getBoundingClientRect()
    const currentTransform = media ? getComputedStyle(media).transform : 'none'
    const layoutOpacity = layout ? getComputedStyle(layout).opacity : '1'
    animations.current.forEach(animation => animation.cancel())
    const mediaBounds = media?.getBoundingClientRect()
    const regionBounds = caseRegion.current?.getBoundingClientRect()
    const heroVisible = mediaBounds && regionBounds && mediaBounds.bottom > regionBounds.top && mediaBounds.top < regionBounds.bottom
    if (!reducedMotion && layout) {
      dialog.current.dataset.closing = 'true'
      // Both surfaces share one opacity animation, including interrupted opens.
      const fade = layout.animate([{ opacity: layoutOpacity }, { opacity: 0 }], { duration: 220, fill: 'forwards', easing: 'ease-out' })
      animations.current = [fade]
      if (heroVisible && media && to) {
        const from = media.getBoundingClientRect()
        const transform = `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width}, ${to.height / from.height})`
        animations.current.push(media.animate([{ transform: currentTransform }, { transform }], { duration: 220, fill: 'forwards', easing: 'cubic-bezier(.4,0,.2,1)' }))
      }
      await fade.finished.catch(() => {})
    }
    // Return the decoded video before closing the top layer, in the same frame.
    flushSync(() => { setOpen(false) })
    animations.current.forEach(animation => animation.cancel())
    dialog.current?.close()
    trigger.current?.focus({ preventScroll: true })
  }
  return <>
    <div className="section-top"><h2 id="work-title">Selected Work</h2></div>
    <div className="gallery-bleed">
      <div className="work-gallery" tabIndex={0} role="region" aria-label="Selected work. Scroll horizontally to explore.">
        <button id="zeller-work" ref={trigger} type="button" className="work-preview zeller-card" aria-label="Explore Zeller Make" aria-haspopup="dialog" aria-expanded={open} aria-controls="zeller-lightbox" data-expanded={open} onPointerDown={prepareAudio} onClick={openProject}>
          <div ref={mountGallery} className="project-preview-slot"><ZellerMakePreview variant="demo" /></div>
        </button>
        <QuoteFlowWork />
        {['Experian', 'Bushel Powered'].map(name => <div className="work-preview blank-canvas" role="img" aria-label={`${name}: coming soon`} key={name}><span className="work-coming-soon">Coming Soon</span></div>)}
      </div>
    </div>
    <dialog ref={dialog} id="zeller-lightbox" className="project-lightbox" data-case-study="true" aria-labelledby="zeller-title" aria-describedby="zeller-description" onClose={() => { if (dialog.current?.open) return; setOpen(false); closing.current = false; trigger.current?.focus({ preventScroll: true }) }} onCancel={event => { event.preventDefault(); void closeProject() }} onClick={event => { if (event.target === event.currentTarget) void closeProject() }}>

      <div className="project-atmosphere" aria-hidden="true"><ZellerMakePreview variant="demo" /></div>
      <div className="project-detail-layout" onClick={event => { if (event.target === event.currentTarget) void closeProject() }}>
        <aside className="project-detail-panel">
          <div className="project-detail-copy">
            <div className="project-detail-heading">
              <h2 id="zeller-title" tabIndex={-1}>Zeller Make</h2>
              <button type="button" className="project-detail-close" aria-label="Close project details" onClick={() => void closeProject()}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
              </button>
            </div>
            <p id="zeller-description">A browser-based canvas for shaping shoes, built to help beginners explore an idea without first learning a full 3D modeling tool.</p>

          </div>
          <div className="project-detail-content" tabIndex={0} role="region" aria-label="Project details">
            <dl className="project-facts">
              <div><dt>Client</dt><dd>Zellerfeld</dd></div>
              <div><dt>Category</dt><dd>Design Tool</dd></div>
              <div><dt>Platform</dt><dd>Web</dd></div>
              <div><dt>Focus</dt><dd>Footwear Design</dd></div>
              <div><dt>Interaction</dt><dd>3D Shaping<br />Sliders<br />On-Model Handles</dd></div>
              <div><dt>Role</dt><dd>Product Design<br />Design Engineering</dd></div>
              <div><dt>Status</dt><dd>Delivered</dd></div>
            </dl>

          </div>

          <nav className="project-actions" aria-label="Explore Zeller Make"><LinkButton variant="primary" className="project-action" href="https://zeller-make.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Try Zeller Make (opens in a new tab)">Try Zeller Make</LinkButton></nav>
        </aside>
        {open && <div ref={caseRegion} id="zeller-case-content" className="project-case-content" role="region" aria-label="Zeller Make case study" tabIndex={0}><ZellerMakeStory showIntro={false} hero={<div ref={modalSlot} className="project-preview-slot case-hero-slot"><ZellerMakePreview variant="demo" /></div>} /></div>}
      </div>
      {open && <ScrollRail regionId="zeller-case-content" />}
    </dialog>
    {playerHost && createPortal(<ProjectMotionPreview paused={reducedMotion} />, playerHost)}
  </>
}
