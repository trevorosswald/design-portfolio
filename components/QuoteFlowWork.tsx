'use client'

import ScrollRail from './ScrollRail'

import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { LinkButton } from './Button'
import { prepareAudio, playInterfaceSound } from './interfaceSound'
import { usePreviewPreferences } from './ProjectMotionPreview'
import QuoteFlowMotion from './QuoteFlowMotion'
import QuoteFlowPreview from './QuoteFlowPreview'
import QuoteFlowStory from './QuoteFlowStory'

export default function QuoteFlowWork() {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const cardSlot = useRef<HTMLDivElement>(null)
  const caseRegion = useRef<HTMLDivElement>(null)
  const animations = useRef<Animation[]>([])
  const closing = useRef(false)
  const [open, setOpen] = useState(false)
  const { reducedMotion } = usePreviewPreferences()
  useEffect(() => () => { animations.current.forEach(animation => animation.cancel()) }, [])

  function openProject() {
    if (!dialog.current || open) return
    const from = cardSlot.current?.getBoundingClientRect()
    closing.current = false
    playInterfaceSound('open')
    flushSync(() => setOpen(true))
    dialog.current.showModal()
    dialog.current.querySelector<HTMLElement>('#quote-flow-title')?.focus({ preventScroll: true })
    caseRegion.current?.scrollTo(0, 0)
    delete dialog.current.dataset.closing
    const hero = dialog.current.querySelector<HTMLElement>('.case-hero-slot')
    const layout = dialog.current.querySelector<HTMLElement>('.project-detail-layout')
    if (!reducedMotion && from && hero && layout) {
      const to = hero.getBoundingClientRect()
      const transform = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`
      animations.current = [
        hero.animate([{ transform }, { transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.2,0,0,1)' }),
        layout.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' }),
      ]
    }
  }

  async function closeProject() {
    if (!dialog.current?.open || closing.current) return
    closing.current = true
    playInterfaceSound('close')
    const layout = dialog.current.querySelector<HTMLElement>('.project-detail-layout')
    const opacity = layout ? getComputedStyle(layout).opacity : '1'
    animations.current.forEach(animation => animation.cancel())
    if (!reducedMotion && layout) {
      dialog.current.dataset.closing = 'true'
      const fade = layout.animate([{ opacity }, { opacity: 0 }], { duration: 220, fill: 'forwards', easing: 'ease-out' })
      animations.current = [fade]
      await fade.finished.catch(() => {})
    }
    flushSync(() => { setOpen(false) })
    animations.current.forEach(animation => animation.cancel())
    dialog.current?.close()
    trigger.current?.focus({ preventScroll: true })
  }

  return <>
    <button id="quote-flow-work" ref={trigger} type="button" className="work-preview work-card" aria-label="Explore MyCarrier Quote Flow" aria-haspopup="dialog" aria-expanded={open} aria-controls="quote-flow-lightbox" onPointerDown={prepareAudio} onClick={openProject}>
      <div ref={cardSlot} className="project-preview-slot"><QuoteFlowMotion /></div>
    </button>
    <dialog ref={dialog} id="quote-flow-lightbox" className="project-lightbox" data-case-study="true" aria-labelledby="quote-flow-title" aria-describedby="quote-flow-description" onClose={() => { if (dialog.current?.open) return; setOpen(false); closing.current = false }} onCancel={event => { event.preventDefault(); void closeProject() }} onClick={event => { if (event.target === event.currentTarget) void closeProject() }}>
      <div className="project-atmosphere" aria-hidden="true"><QuoteFlowPreview variant="card" /></div>
      <div className="project-detail-layout">
        <aside className="project-detail-panel">
          <div className="project-detail-copy">
            <div className="project-detail-heading">
              <h2 id="quote-flow-title" tabIndex={-1}>MyCarrier Quote Flow</h2>
              <button type="button" className="project-detail-close" aria-label="Close project details" onClick={() => void closeProject()}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
              </button>
            </div>
            <p id="quote-flow-description">A redesign of how shippers quote, compare, and book LTL freight, built as a working prototype in the product&rsquo;s own shell and tokens, in light and dark.</p>
          </div>
          <div className="project-detail-content" tabIndex={0} role="region" aria-label="Project details">
            <dl className="project-facts">
              <div><dt>Company</dt><dd>MyCarrier</dd></div>
              <div><dt>Category</dt><dd>Freight Software</dd></div>
              <div><dt>Platform</dt><dd>Web</dd></div>
              <div><dt>Focus</dt><dd>Quote to Booking</dd></div>
              <div><dt>Scope</dt><dd>Quote Details<br />Compare Rates<br />Confirm &amp; Schedule<br />BOL &amp; Labels</dd></div>
              <div><dt>Role</dt><dd>Product Design<br />Design Engineering<br />Research Tooling</dd></div>
              <div><dt>Status</dt><dd>In Development</dd></div>
            </dl>
          </div>
          <nav className="project-actions" aria-label="Explore Quote Flow"><LinkButton variant="primary" className="project-action" href="https://mycarrier-quote-flow.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Try the Quote Flow prototype (opens in a new tab)">Try the Prototype</LinkButton></nav>
        </aside>
        {open && <div ref={caseRegion} id="quote-flow-case-content" className="project-case-content" role="region" aria-label="MyCarrier Quote Flow case study" tabIndex={0}><QuoteFlowStory showIntro={false} hero={<div className="project-preview-slot case-hero-slot"><QuoteFlowMotion sizes="(max-width: 639px) calc(100vw - 48px), 880px" /></div>} /></div>}
      </div>
      {open && <ScrollRail regionId="quote-flow-case-content" />}
    </dialog>
  </>
}
